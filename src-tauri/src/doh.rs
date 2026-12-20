//! Minimal DNS-over-HTTPS client (JSON API), for lookups that must bypass the
//! system resolver, where the router may hold a stale "not found".
//! Only look up names that should exist: public resolvers cache "not found" too,
//! for as long as the parent zone says (24 hours on some suffixes).

use std::net::IpAddr;
use std::time::Duration;

use serde::Deserialize;

use crate::proxy;

/// Resolvers, in the order they're tried. Cloudflare's and Google's are the ones we'd
/// rather talk to, but some networks (mainland China) block both outright, which used to
/// make every lookup here fail. Tencent's and Alibaba's speak the same JSON API and stay
/// reachable from there, so they come next.
const DOH: &[&str] = &[
    "https://cloudflare-dns.com/dns-query",
    "https://dns.google/resolve",
    "https://doh.pub/dns-query",
    "https://dns.alidns.com/resolve",
];

#[derive(Clone, Copy)]
pub enum RecordType {
    A,
    Ns,
}

impl RecordType {
    fn name(self) -> &'static str {
        match self {
            Self::A => "A",
            Self::Ns => "NS",
        }
    }
    fn code(self) -> u16 {
        match self {
            Self::A => 1,
            Self::Ns => 2,
        }
    }
}

/// Why a lookup produced no answer.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Failure {
    /// No resolver answered at all. Nothing is wrong with the name: this network blocks
    /// every resolver tried, and only a proxy gets past that.
    Unreachable,
    /// A resolver answered and has no such record.
    NoRecord,
}

#[derive(Deserialize)]
struct Answer {
    #[serde(rename = "type")]
    kind: u16,
    data: String,
}

#[derive(Deserialize)]
struct Reply {
    #[serde(rename = "Answer", default)]
    answer: Vec<Answer>,
}

/// Data of the `kind` records for `name`, from the first resolver that has any.
pub async fn records(name: &str, kind: RecordType) -> Result<Vec<String>, Failure> {
    let http = proxy::apply(reqwest::Client::builder())
        .timeout(Duration::from_secs(5))
        .build()
        .map_err(|_| Failure::Unreachable)?;
    let mut answered = false;
    for url in DOH {
        let req =
            http.get(*url).query(&[("name", name), ("type", kind.name())]).header("accept", "application/dns-json");
        let Ok(res) = req.send().await else { continue };
        // Whatever came back, one resolver has spoken: a name it doesn't know is a "not yet",
        // not a blocked network.
        answered = true;
        let Ok(reply) = res.json::<Reply>().await else { continue };
        let found: Vec<String> = reply.answer.into_iter().filter(|a| a.kind == kind.code()).map(|a| a.data).collect();
        if !found.is_empty() {
            return Ok(found);
        }
    }
    Err(if answered { Failure::NoRecord } else { Failure::Unreachable })
}

/// First IPv4 address for `name`.
pub async fn first_ipv4(name: &str) -> Result<IpAddr, Failure> {
    records(name, RecordType::A).await?.iter().find_map(|d| d.parse().ok()).ok_or(Failure::NoRecord)
}

#[cfg(test)]
mod tests {
    use super::*;

    /// Talks to the resolvers. Run with `cargo test -- --ignored`.
    #[test]
    #[ignore]
    fn live_lookup() {
        tauri::async_runtime::block_on(async {
            assert!(first_ipv4("cloudflare.com").await.is_ok(), "a name that certainly exists");
            // Nobody registered this one: every resolver says so, which is a "not yet", not a
            // blocked network — the route check leans on telling those two apart.
            assert_eq!(first_ipv4("tunnelpup-not-a-zone-7q.dpdns.org").await, Err(Failure::NoRecord));
        });
    }
}
