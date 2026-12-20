<p align="center">
  <img src="src-tauri/icons/128x128@2x.png" width="112" alt="TunnelPup logo: a pup peeking out of a tunnel" />
</p>

<h1 align="center">TunnelPup</h1>

<p align="center">
  <strong>Put apps running on your computer on your own domain, in one hop.</strong><br />
  <code>localhost:3000</code> → <code>https://app.yourdomain.com</code> through a Cloudflare Tunnel. No router ports, HTTPS included.
</p>

<p align="center">
  <a href="https://tunnelpup.vercel.app"><img src="https://img.shields.io/badge/website-tunnelpup.vercel.app-F06A12" alt="Website: tunnelpup.vercel.app" /></a>
  <a href="https://github.com/mayankjonwal02/Tunnelpup/releases/latest"><img src="https://img.shields.io/github/v/release/mayankjonwal02/Tunnelpup?include_prereleases&label=download" alt="Latest release" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-informational" alt="Windows, macOS and Linux" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="MIT licence" /></a>
  <img src="https://img.shields.io/badge/built%20with-Tauri%202-24C8DB" alt="Built with Tauri 2" />
</p>

<p align="center">
  <img src="docs/demo.gif" width="760" alt="TunnelPup in 15 seconds: paste a Cloudflare token, the tunnel goes live, add the route chat.example.com to localhost:5173, and the app opens at https://chat.example.com" />
</p>

TunnelPup is a free, open-source desktop app for Cloudflare Tunnel that gives the apps on your computer real public addresses on a domain you own. Pick a subdomain, pick a port, and TunnelPup sets up the Cloudflare Tunnel routing and DNS for you, then checks the link actually loads before it shows it to you. It runs quietly in the system tray, reconnects on its own, and tells you plainly when something needs your attention.

**Website:** [tunnelpup.vercel.app](https://tunnelpup.vercel.app)

TunnelPup is an independent open-source project. It is not affiliated with or endorsed by Cloudflare.

## Contents

- [This fork](#this-fork)
- [Why TunnelPup](#why-tunnelpup)
- [Why not cloudflared or ngrok?](#why-not-cloudflared-or-ngrok)
- [Features](#features)
- [How it works](#how-it-works)
- [Download](#download)
- [Quick start](#quick-start)
- [Free domains](#free-domains)
- [Troubleshooting](#troubleshooting)
- [Security and privacy](#security-and-privacy)
- [FAQ](#faq)
- [Build from source](#build-from-source)
- [Contributing](#contributing)
- [Code signing policy](#code-signing-policy)
- [License and credits](#license-and-credits)

## This fork

A personal fork of [mayankjonwal02/Tunnelpup](https://github.com/mayankjonwal02/Tunnelpup): the same app, with the changes below. Windows builds of this fork are attached to [this fork's Releases](https://github.com/radiocheng/Tunnelpup/releases).

**汉化 / localization**

- 全部界面文案集中到 `src/locales/`。`en.ts` 是唯一事实来源，底部 `export type Strings = typeof en` 作为目录类型：`zh-CN.ts` 少一个 key、多一个 key 或参数列表对不上，`npm run build` 直接失败，不会漏翻。
- 设置里新增语言切换：**跟随系统 / English / Português (Brasil) / 简体中文**。首次启动按系统语言自动选，之后的选择记在 `localStorage`，切换即时生效，不用重启。
- 文案支持行内轻量标记（`code`、**粗体**、_斜体_、[链接](https://example.com)），由 `src/rich.tsx` 渲染，翻译时不必改动 JSX 结构。
- 引导页 `Guide.tsx` 改成数据驱动，正文全部来自语言目录。
- 后端进度也本地化了：`add_route` 不再拼好整句英文再发给前端，而是发结构化的 `RouteStep` 事件（`checkingLocalhost` / `rewritingHost` / `routing` / `creatingDns` / `checkingUrl`），由前端按当前语言组句。
- `pt-BR` 只保留原有的首屏翻译，其余键回退英文；加第四种语言只需新增一个 `xx.ts` 并在 `LANGS` 里登记。

**Create token 权限预填 / token prefill**

- `Connect your Cloudflare account` 里的 **Create token ↗** 原来只预填 DNS、Zone、Account Settings 三项，缺少账户级 **Cloudflare Tunnel**，建出来的 token 能读 DNS、不能建隧道，一直要等到加域名之后才报错。
- 现在用 `argotunnel` 这个权限组 key 补上 **Read + Edit**：Read 用于列出本机隧道，Edit 用于创建；两条都要，只给一条会分别卡在不同步骤。
- `save_token` 与 `ensure_tunnel` 的报错改成"打开 My Profile → API Tokens 编辑现有 token 并补上某条权限，不用新建"。

**"Checking https://… loads" 在受限网络下 / behind a blocked network**

- 这一步是本机向公网域名发起的一次真实请求，所以它走的是本机到 Cloudflare 边缘的路径，和隧道是否 Connected 无关 —— 这就是"隧道显示已连接、校验却全红"的原因。
- 新增 `src-tauri/src/proxy.rs`：读 Windows 的 `ProxyEnable`/`ProxyServer`/`ProxyOverride`（支持 `http=…;https=…` 写法、丢掉 `<local>`、回环永远直连），应用到 Cloudflare、DoH、校验三个 client，每次请求重新读取，开关系统代理不用重启。此前 `reqwest` 只认 `HTTPS_PROXY`/`HTTP_PROXY`，只勾 Clash"系统代理"时后端依然直连，被 RST。
- DoH 解析器从两家（`cloudflare-dns.com`、`dns.google`）扩到四家，增加 `doh.pub` 与 `dns.alidns.com`；并把"解析器全都不通"和"记录还没发布"区分开 —— 以前两者报同一句话，看着像 DNS 没生效。
- 失败原因分成四类（解析器不可达 / 记录未发布 / 边缘被切断 / 证书未签发），各自给出该做什么，而不是一句 "didn't load"。

**上游状态**：只有 token 权限修复提成了上游 PR [mayankjonwal02/Tunnelpup#45](https://github.com/mayankjonwal02/Tunnelpup/pull/45)；汉化与 `Checking` 的改动按个人需要只保留在本 fork。


## Why TunnelPup

- **Your own domain, not a random one.** Share `https://demo.yourname.dev`, not a throwaway address that changes every time.
- **Free to run.** Cloudflare Tunnel is included in Cloudflare's free plan. No domain yet? TunnelPup walks you through getting a free one.
- **Nothing to open on your router.** Your computer only makes outgoing connections to Cloudflare, and your home IP address stays private.
- **HTTPS out of the box.** Cloudflare's free certificate covers `yourdomain.com` and names like `app.yourdomain.com`; TunnelPup waits until it's issued before it lets you use a new domain.
- **It checks its own work.** A route only appears once TunnelPup has confirmed `https://…` loads through Cloudflare, and every route shows *App not running* if the app behind it stops.
- **A real app, not a config file.** A desktop GUI for Cloudflare Tunnel: no YAML, no `cloudflared` commands. Point, click, share.

## Why not cloudflared or ngrok?

Both are good tools, and TunnelPup is built on one of them. Here is when each one fits.

**`cloudflared` on its own** is what TunnelPup runs under the hood. Putting an app on your domain with it by hand means installing it, logging in, creating a named tunnel, writing a `config.yml` with ingress rules, adding a DNS route for every hostname and setting it up as a service. TunnelPup does all of that through Cloudflare's API from one window, checks that each link really loads, and handles apps that only answer to `localhost`. Use `cloudflared` directly on a server without a desktop, when you want the tunnel's config in version control, or when you need TCP, SSH or private networking, which TunnelPup doesn't do.

**ngrok and Cloudflare's quick tunnels** are the quickest way to share something once, without a domain of your own. A quick tunnel gives you a random `trycloudflare.com` address that changes every time you start it. TunnelPup is for links you keep: they live on your own domain, keep the same address every time, and come with HTTPS. The trade-off is that you need a Cloudflare account and a domain, and TunnelPup can walk you through getting a free one.

## Features

### Routes that are checked before they're listed

Type a name, choose a domain and the port your app runs on. TunnelPup checks the app is running, sets up the tunnel route and the DNS record, then loads the link through Cloudflare. Only if that works does the route appear, with **Copy link** ready. If any step fails, TunnelPup undoes the earlier ones and tells you why, right under the form.

<p align="center"><img src="docs/screenshots/route-added.png" width="680" alt="A new route, chat.example.com, has just been added and the form shows it is live with a Copy link button" /></p>

- **Apps already running on your computer** (on common dev-server ports) are suggested as one-click chips.
- **Apps that only answer to `localhost`** (Ollama, Vite, Django, Rails…) are detected automatically; TunnelPup has the tunnel send them `Host: localhost` and tags the route.
- **Change a port** by editing the number; **remove** a route and its DNS record goes with it.

### Your own domain, or a free one

Add a domain you own and TunnelPup shows the two Cloudflare nameservers to set at your registrar, then follows it until it's live. Or get a free `.dpdns.org`, `.us.kg`, `.qzz.io` or `.xx.kg` domain from [DigitalPlat](https://domain.digitalplat.org/), step by step. TunnelPup tracks both stages, the nameservers and then Cloudflare's HTTPS certificate, and only offers the domain for routes once both are done.

<p align="center"><img src="docs/screenshots/free-domain.png" width="680" alt="The Domains panel's free domain flow: myapp.dpdns.org looks available, with four steps from registering it on DigitalPlat to the HTTPS certificate" /></p>

### Status you can trust

- A **Live / Connecting / Stopped** indicator, with a banner when the tunnel is stopped ("your 4 routes are offline") or reconnecting (with the reason).
- **App not running** on any route whose local port has nothing listening.
- **Readable connector logs**: times, levels, errors highlighted, repeated lines collapsed, filters and search, one-click copy.

<p align="center"><img src="docs/screenshots/dashboard-dark.png" width="49%" alt="TunnelPup in dark mode, with one route tagged App not running" />&nbsp;<img src="docs/screenshots/logs.png" width="49%" alt="The connector logs panel with levels, highlighted errors and filters" /></p>

### Made to stay out of the way

- **Runs in the system tray.** Closing the window keeps your links up; quit from the tray menu.
- **Starts when you log in** if you want it to, and brings your tunnel back up.
- **Reconnects by itself** if the connection drops.
- **Light, dark or system theme.**
- **English, Português (Brasil) or 简体中文**, with more to come: the UI follows your computer's language until you pick one in _Settings → Language_. Every string lives in `src/locales/`, and a partial translation falls back to English.
- **A built-in guide** that explains how it works and how to fix the common problems.

<p align="center"><img src="docs/screenshots/guide.png" width="680" alt="The in-app guide, open at How TunnelPup works, with a diagram of the path from visitor to app" /></p>

## How it works

```mermaid
flowchart LR
    V["Visitor's browser"] -- "HTTPS" --> E["Cloudflare<br/>app.yourdomain.com"]
    E -- "Cloudflare Tunnel" --> C["TunnelPup's connector<br/>on your computer"]
    C -- "http" --> A["Your app<br/>localhost:3000"]
```

TunnelPup runs Cloudflare's connector ([cloudflared](https://github.com/cloudflare/cloudflared)) on your computer, bundled as `tunnelpup-cloudflared`. The connector keeps an **outgoing** connection open to Cloudflare. When someone opens one of your routes, Cloudflare terminates HTTPS at its edge and sends the request down that connection, and the connector hands it to `http://localhost:<port>`.

Everything else is done through Cloudflare's API with a token you create: one tunnel per computer (named after the computer), its routing rules, and a DNS record for each route.

### What "Checking https://… loads" does

A route is only listed once it works from the outside. When you add one, TunnelPup writes the tunnel's ingress rule and a proxied `CNAME` (`app.your-domain.com` → `<tunnel-id>.cfargotunnel.com`), then checks the result from your computer:

1. It resolves the new name over DNS-over-HTTPS — never the system resolver, which may have cached "not found" for 30 minutes — and tries Cloudflare's and Google's resolvers first, then Tencent's and Alibaba's.
2. It opens `https://app.your-domain.com/`, pinned to that address, and reads the answer: **530** means the connector is down, **502/504** that nothing answers on the port, and anything else — even a 404 or a login redirect — that the request reached your app.

So the check needs *your* network to reach Cloudflare's edge, independently of the tunnel's own connection. Where HTTPS to Cloudflare is reset or the DoH resolvers are blocked (mainland China), it can't pass without a proxy, and TunnelPup says so instead of blaming Cloudflare. If any step fails, the ingress rule and the DNS record are rolled back, so nothing half-configured is left behind.

## Download

Get the installer for your system from the **[latest release](https://github.com/mayankjonwal02/Tunnelpup/releases/latest)**:

> **This fork** only publishes Windows builds, attached to [its own Releases](https://github.com/radiocheng/Tunnelpup/releases) (setup `.exe` and `.msi`, with MD5 and SHA-256 in the release notes). macOS and Linux users should take the upstream installers below.

| System | File |
| --- | --- |
| Windows 10/11 | `TunnelPup_<version>_x64-setup.exe` (or the `.msi`) |
| macOS, Apple Silicon (M1 and later) | `TunnelPup_<version>_aarch64.dmg` |
| macOS, Intel | `TunnelPup_<version>_x64.dmg` |
| Linux, any distribution | `TunnelPup_<version>_amd64.AppImage` |
| Ubuntu / Debian | `TunnelPup_<version>_amd64.deb` |
| Fedora / openSUSE | `TunnelPup-<version>-1.x86_64.rpm` |

**First launch:**
- **macOS:** the app isn't notarized by Apple yet, so right-click TunnelPup in Applications → **Open** → **Open** (or System Settings → Privacy & Security → **Open Anyway**).
- **Windows:** if "Windows protected your PC" appears, choose **More info** → **Run anyway**.
- **Linux:** make the AppImage executable (`chmod +x TunnelPup_*.AppImage`) and run it. On GNOME, the tray icon needs AppIndicator support, which Ubuntu has turned on by default.

**Requirements:** macOS 11 or later; Ubuntu 22.04 or a similarly recent Linux; a free [Cloudflare account](https://dash.cloudflare.com/sign-up).

## Quick start

<p align="center"><img src="docs/screenshots/setup.png" width="49%" alt="The setup screen: create a token on Cloudflare, then paste it" />&nbsp;<img src="docs/screenshots/get-started.png" width="49%" alt="The Get started checklist: connect to Cloudflare, start the tunnel, add a domain, add your first route" /></p>

1. **Connect Cloudflare.** Click **Create token ↗**: Cloudflare's token form opens with every permission already filled in — **DNS: Edit**, **Zone: Edit**, **Account Settings: Read**, **Account → Cloudflare Tunnel: Read** and **Account → Cloudflare Tunnel: Edit** — so choose **Continue to summary** → **Create Token** and paste the token into TunnelPup. TunnelPup then creates this computer's tunnel by itself.
2. **Add a domain.** Choose **Get a free domain** or **I have a domain** and follow the steps until the domain shows as **Active**.
3. **Start your app** on your computer, for example on port 3000.
4. **Add a route:** type a name (`app`), pick the domain, enter the port, click **Add**.
5. **Share the link** with **Copy link**. That's it.

The **Get started** checklist on the main screen walks you through the same steps.

## Free domains

[DigitalPlat FreeDomain](https://domain.digitalplat.org/) is a nonprofit that gives out free domains. In **Domains → Get a free domain**, TunnelPup:

1. Checks whether the name you want looks available, by asking DigitalPlat's own nameservers. That's a hint: a name someone registered without nameservers also looks free.
2. Copies the name and opens DigitalPlat's dashboard so you can register it (you need a free DigitalPlat account).
3. Adds the domain to your Cloudflare account and shows the two nameservers to enter on DigitalPlat.
4. Waits until the nameservers and the HTTPS certificate are in place.

Free domains have to be renewed on DigitalPlat (for free) before they expire.

## Troubleshooting

| What you see | What it means and what to do |
| --- | --- |
| "This site can't be reached" right after adding a route | Your network looked the name up before it existed and remembers "doesn't exist" for up to 30 minutes. Wait, turn on secure DNS in your browser, restart your router, or run `ipconfig /flushdns`. Avoid opening a link before its route exists. |
| HTTP 403 "Access denied" | The app refused the request. If it only answers to `localhost`, remove the route and add it again so TunnelPup can detect that. Otherwise the app wants a login or only allows certain sites. |
| 502 Bad gateway | Nothing is answering on that port. Start the app; the *App not running* tag clears by itself. |
| Cloudflare error 1033 or HTTP 530 | The tunnel isn't connected. Check the status at the top, press **Start**, and look in **Logs** for the reason. |
| A domain stays "Waiting for HTTPS certificate" | Cloudflare issues it after the nameservers are set, usually within 15 minutes to a few hours. |
| Adding a route stops at *Checking https://… loads* and then says it didn't load | The check runs from your computer: it resolves the new name over DNS-over-HTTPS, then opens `https://your-name/` through Cloudflare. A network that blocks either half fails it even when the tunnel is fine (mainland China resets HTTPS to Cloudflare's edge and blocks Cloudflare's and Google's resolvers). Turn on your proxy or VPN — TUN mode, or the Windows system proxy — and add the route again. |
| A token or permission error | TunnelPup needs Cloudflare Tunnel: Read and Edit, Account Settings: Read, DNS: Edit and Zone: Edit, for all zones. **Create token** pre-fills all of them; for a token made another way, edit it in Cloudflare and paste it again. |
| "… already points to …" when adding a route | That name already has a DNS record TunnelPup didn't create, such as your website. TunnelPup won't take it over: pick another name, or delete the record in Cloudflare if you no longer need it. |

The in-app **Guide** has the same answers, plus more detail.

## Security and privacy

- **Everything you route is public on the internet.** Don't route admin panels, databases or development tools unless they have their own login. For extra protection, put a route behind [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/).
- **Your API token stays on your computer**, in the system keychain (Windows Credential Manager, macOS Keychain, or the Secret Service on Linux), and is only ever sent to Cloudflare. Signing out removes it.
- **No analytics or telemetry.** TunnelPup talks to Cloudflare (to manage and serve your routes), to public DNS resolvers — Cloudflare's and Google's first, then Tencent's and Alibaba's if those are blocked — to check your routes and domains work, and to DigitalPlat's nameservers (only when you check a free domain name). Requests follow the proxy set in `HTTPS_PROXY` or, on Windows, in the system settings. See the [privacy section of the code signing policy](CODE_SIGNING_POLICY.md#privacy-policy).
- **The connector ends with TunnelPup.** On Windows it ends the moment TunnelPup does, even after a crash or a force-close; on macOS and Linux a leftover connector is ended the next time TunnelPup starts. Either way your sites don't quietly stay online without TunnelPup.
- **Updates are signed.** **Settings → Check for updates** installs only releases signed with TunnelPup's update key.
- **Found a security problem?** Please report it privately; see [SECURITY.md](SECURITY.md).

## FAQ

**Is it free?** TunnelPup is free and open source (MIT). Cloudflare Tunnel is free on Cloudflare's free plan. You need a domain, either one you own or a free one from DigitalPlat.

**How is it different from ngrok or `cloudflared`?** See [Why not cloudflared or ngrok?](#why-not-cloudflared-or-ngrok).

**Does my computer need to stay on?** Yes. Your routes are served from your computer, so they're online while it's on and TunnelPup is running.

**Can I use several computers?** Yes. Each computer gets its own tunnel, named after the computer.

**I already use `cloudflared` myself. Will TunnelPup interfere?** No. TunnelPup runs its own copy, named `tunnelpup-cloudflared`, with its own tunnel, and never takes over a DNS record it didn't create, so your existing setup is left alone.

**Which apps can I share?** Anything that serves HTTP on your computer: dev servers, dashboards, self-hosted tools, local AI models. TunnelPup forwards to `http://localhost:<port>`.

## Build from source

You need [Node.js](https://nodejs.org/) 20+, [Rust](https://rustup.rs/) and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system.

```sh
npm install          # also downloads the connector for your platform
npm run tauri dev    # run the app in development
npm run tauri build  # build installers into src-tauri/target/release/bundle/
```

Checks: `npm run build` type-checks and builds the interface; in `src-tauri/`, run `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings` and `cargo test`. The tests that talk to Cloudflare and DigitalPlat need a DigitalPlat domain that's active on Cloudflare: `TUNNELPUP_TEST_DOMAIN=yourname.dpdns.org cargo test -- --include-ignored`.

<details>
<summary><strong>How the code is organised</strong></summary>

| Path | What it does |
| --- | --- |
| `src/App.tsx` | The interface: setup, routes, domains, logs, settings |
| `src/Guide.tsx` | The in-app guide |
| `src/theme.ts` | Light / dark / system theme |
| `src-tauri/src/commands.rs` | Everything the interface can ask the app to do |
| `src-tauri/src/cloudflare.rs` | Cloudflare API client: tunnels, routing rules, DNS, domains |
| `src-tauri/src/connector.rs` | Runs and supervises the bundled connector, parses its logs |
| `src-tauri/src/guard.rs` | Makes sure the connector never outlives TunnelPup |
| `src-tauri/src/verify.rs` | End-to-end route checks, HTTPS certificate checks, `localhost`-only app detection |
| `src-tauri/src/freedomain.rs` | Free-domain availability checks against DigitalPlat's nameservers |
| `src-tauri/src/doh.rs` | DNS-over-HTTPS lookups that bypass stale local caches |
| `src-tauri/src/ports.rs` | Suggests apps already running on this computer |
| `src-tauri/src/secrets.rs` | Stores the API token in the system keychain |
| `src-tauri/src/tray.rs` | Tray icon and menu |
| `scripts/fetch-cloudflared.mjs` | Downloads the connector for each platform and checks it against pinned SHA-256 values |
| `scripts/licenses.mjs` | Gathers the licence notices shown under Settings → Open-source licenses |

</details>

Installers for every system are built by GitHub Actions; see [docs/RELEASING.md](docs/RELEASING.md).

## Contributing

Issues and pull requests are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md) for setup, checks and what makes a pull request easy to merge. Issues labelled [`good first issue`](https://github.com/mayankjonwal02/Tunnelpup/labels/good%20first%20issue) are a good place to start, and questions and ideas go in [Discussions](https://github.com/mayankjonwal02/Tunnelpup/discussions).

## Code signing policy

Windows releases are being set up for free code signing through SignPath Foundation's program for open-source projects. See the [code signing policy](CODE_SIGNING_POLICY.md).

## License and credits

TunnelPup is released under the [MIT License](LICENSE).

- Bundles [cloudflared](https://github.com/cloudflare/cloudflared) by Cloudflare, Inc. (Apache License 2.0), renamed to `tunnelpup-cloudflared`. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Free domains by [DigitalPlat FreeDomain](https://domain.digitalplat.org/).
- Built with [Tauri](https://tauri.app/), [React](https://react.dev/) and [Rust](https://www.rust-lang.org/).

TunnelPup is not affiliated with or endorsed by Cloudflare. "Cloudflare" is a trademark of Cloudflare, Inc.
