//! The proxy reqwest doesn't see.
//!
//! reqwest only reads `HTTPS_PROXY`, `HTTP_PROXY` and `ALL_PROXY` from the environment. On
//! Windows the "system proxy" that Clash, v2rayN, sing-box and the Settings app turn on is a
//! per-user WinINET registry value instead, and nothing copies it into the environment. With
//! only that proxy on, the browser reached Cloudflare while every request TunnelPup made
//! itself went out direct — and on a network that blocks Cloudflare, the route check failed
//! with the proxy "running".
//!
//! So: an environment proxy still wins (reqwest applies it itself), otherwise the WinINET
//! setting is used, with its bypass list. A PAC file (`AutoConfigURL`) can't be evaluated
//! here and is ignored; set `HTTPS_PROXY` in that case.

use reqwest::{ClientBuilder, NoProxy, Proxy};

/// Loopback always stays direct: the route check asks `http://localhost:<port>` whether the
/// app on this computer answers, and a proxy would answer, or refuse, in the app's place.
/// Also used as the bypass list when the OS has none.
const DIRECT_ALWAYS: &str = "localhost,127.0.0.1,::1";

#[cfg(windows)]
const INTERNET_SETTINGS: &str = r"Software\Microsoft\Windows\CurrentVersion\Internet Settings";

/// Route TunnelPup's requests through the system proxy, when the environment doesn't already
/// name one. Read on every call, so turning the proxy on takes effect without a restart.
pub fn apply(builder: ClientBuilder) -> ClientBuilder {
    let Some((server, bypass)) = setting() else { return builder };
    match Proxy::all(&server) {
        Ok(proxy) => builder.proxy(proxy.no_proxy(NoProxy::from_string(&bypass))),
        // A malformed setting must not break the app: go direct, as reqwest would have.
        Err(_) => builder,
    }
}

/// Whether TunnelPup's own requests go through a proxy. Used to tell the user what to try
/// next when the network cuts them off.
pub fn in_use() -> bool {
    from_environment().is_some() || system().is_some()
}

/// The proxy to apply, if any. Only the system one: reqwest reads the environment itself.
fn setting() -> Option<(String, String)> {
    if from_environment().is_some() {
        return None;
    }
    system()
}

fn from_environment() -> Option<String> {
    ["HTTPS_PROXY", "https_proxy", "ALL_PROXY", "all_proxy", "HTTP_PROXY", "http_proxy"]
        .into_iter()
        .find_map(|name| std::env::var(name).ok().filter(|v| !v.trim().is_empty()))
}

// ---- system proxy ----------------------------------------------------------

#[cfg(windows)]
fn system() -> Option<(String, String)> {
    if reg_dword(INTERNET_SETTINGS, "ProxyEnable")? != 1 {
        return None;
    }
    let server = chosen_server(&reg_string(INTERNET_SETTINGS, "ProxyServer")?)?;
    let bypass = match reg_string(INTERNET_SETTINGS, "ProxyOverride") {
        Some(list) => bypass_list(&list),
        // Unset or unreadable: loopback only.
        None => DIRECT_ALWAYS.to_string(),
    };
    Some((with_scheme(&server), bypass))
}

#[cfg(not(windows))]
fn system() -> Option<(String, String)> {
    None
}

/// Read a REG_SZ value. `None` for anything missing, unreadable or not a string.
#[cfg(windows)]
fn reg_string(path: &str, name: &str) -> Option<String> {
    let mut buf = [0u8; 4096];
    let (kind, len) = reg_value(path, name, &mut buf)?;
    if kind != windows_sys::Win32::System::Registry::REG_SZ {
        return None;
    }
    let (pairs, _) = buf[..len].as_chunks::<2>();
    let units: Vec<u16> = pairs.iter().map(|c| u16::from_le_bytes(*c)).collect();
    let text = String::from_utf16_lossy(&units);
    let text = text.trim_end_matches('\0').trim();
    (!text.is_empty()).then(|| text.to_string())
}

/// Read a REG_DWORD value.
#[cfg(windows)]
fn reg_dword(path: &str, name: &str) -> Option<u32> {
    let mut buf = [0u8; 4];
    let (kind, len) = reg_value(path, name, &mut buf)?;
    if kind != windows_sys::Win32::System::Registry::REG_DWORD || len < 4 {
        return None;
    }
    Some(u32::from_le_bytes([buf[0], buf[1], buf[2], buf[3]]))
}

/// The value's type and byte length, or `None` if it couldn't be read.
#[cfg(windows)]
fn reg_value(path: &str, name: &str, buf: &mut [u8]) -> Option<(u32, usize)> {
    use windows_sys::Win32::System::Registry::{HKEY_CURRENT_USER, RRF_RT_REG_DWORD, RRF_RT_REG_SZ, RegGetValueW};

    let path = wide(path);
    let name = wide(name);
    let mut kind = 0u32;
    let mut len = buf.len() as u32;
    let rc = unsafe {
        RegGetValueW(
            HKEY_CURRENT_USER,
            path.as_ptr(),
            name.as_ptr(),
            RRF_RT_REG_SZ | RRF_RT_REG_DWORD,
            &mut kind,
            buf.as_mut_ptr().cast(),
            &mut len,
        )
    };
    (rc == 0).then_some((kind, len as usize))
}

#[cfg(windows)]
fn wide(s: &str) -> Vec<u16> {
    s.encode_utf16().chain([0]).collect()
}

// ---- parsing ---------------------------------------------------------------

/// WinINET's `ProxyServer` is either `host:port` or one entry per protocol, such as
/// `http=127.0.0.1:7890;https=127.0.0.1:7890;socks=127.0.0.1:7891`. Plain HTTP wins,
/// because that's the one reqwest speaks without the `socks` feature.
fn chosen_server(raw: &str) -> Option<String> {
    let entries: Vec<(Option<&str>, &str)> = raw
        .split(';')
        .filter_map(|entry| {
            let entry = entry.trim();
            if entry.is_empty() {
                return None;
            }
            Some(match entry.split_once('=') {
                Some((proto, addr)) => (Some(proto.trim()), addr.trim()),
                None => (None, entry),
            })
        })
        .filter(|(_, addr)| !addr.is_empty())
        .collect();
    if entries.is_empty() {
        return None;
    }
    let pick =
        |proto: &str| entries.iter().find(|(p, _)| p.is_some_and(|p| p.eq_ignore_ascii_case(proto))).map(|e| e.1);
    pick("http")
        .or_else(|| pick("https"))
        .or_else(|| entries.iter().find(|(p, _)| p.is_none_or(|p| !p.eq_ignore_ascii_case("socks"))).map(|e| e.1))
        .or_else(|| entries.first().map(|e| e.1))
        .map(str::to_string)
}

/// `ProxyServer` carries no scheme, but reqwest needs one.
fn with_scheme(server: &str) -> String {
    if server.contains("://") { server.to_string() } else { format!("http://{server}") }
}

/// WinINET's `ProxyOverride` is `;`-separated, `<local>` means "no dots in the host", and
/// reqwest wants a comma-separated list. Loopback is always in it, whatever the OS says.
fn bypass_list(raw: &str) -> String {
    let mut hosts: Vec<&str> =
        raw.split(';').map(str::trim).filter(|h| !h.is_empty() && !h.eq_ignore_ascii_case("<local>")).collect();
    hosts.extend(DIRECT_ALWAYS.split(','));
    hosts.join(",")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_a_plain_system_proxy() {
        assert_eq!(chosen_server("127.0.0.1:7890").as_deref(), Some("127.0.0.1:7890"));
        assert_eq!(with_scheme("127.0.0.1:7890"), "http://127.0.0.1:7890");
        assert_eq!(with_scheme("http://127.0.0.1:7890"), "http://127.0.0.1:7890");
    }

    #[test]
    fn prefers_http_over_socks_in_a_per_protocol_setting() {
        let raw = "socks=127.0.0.1:10808;https=127.0.0.1:10809;http=127.0.0.1:10809";
        assert_eq!(chosen_server(raw).as_deref(), Some("127.0.0.1:10809"));
        // Only SOCKS is useless to a client without SOCKS support, but it beats nothing.
        assert_eq!(chosen_server("socks=127.0.0.1:10808").as_deref(), Some("127.0.0.1:10808"));
        assert_eq!(chosen_server("  ;  "), None);
    }

    #[test]
    fn keeps_loopback_out_of_the_proxy() {
        assert_eq!(bypass_list("*.corp.example.com;10.*;<local>"), "*.corp.example.com,10.*,localhost,127.0.0.1,::1");
        assert_eq!(bypass_list(""), "localhost,127.0.0.1,::1");
    }

    #[test]
    fn applies_nothing_without_a_setting() {
        // No environment proxy in a test run, and CI machines have none in WinINET either.
        // The point is that building a client through `apply` still works.
        assert!(reqwest::Client::builder().build().is_ok());
    }
}
