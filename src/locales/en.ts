// English is the source of truth: every string the UI can show lives here.
// Other locales fall back to these keys, so a new key never blanks out the UI.
// Text may use light markup, rendered by `Rich` in ../rich.tsx:
//   `code`   **bold**   _italic_   [label](https://link)

export const en = {
  general: {
    loading: "Loading…",
  },
  common: {
    close: "Close",
    copy: "Copy",
    copied: "Copied",
    copyLink: "Copy link",
    copyFailed: "Couldn't copy",
    checkNow: "Check now",
    checking: "Checking…",
    start: "Start",
    stop: "Stop",
    save: "Save",
    add: "Add",
    adding: "Adding…",
    remove: "Remove",
    dismiss: "Dismiss",
  },
  setup: {
    description:
      "Put localhost:3000 on app.yourdomain.com, through Cloudflare.",
    readGuide: "Read the guide first",
    connectAccount: "Connect your Cloudflare account",
    createToken: {
      title: "Create a token",
      button: "Create token ↗",
      descriptionBeforePermission: "Cloudflare opens with the permissions filled in:",
      permission: "Account · Cloudflare Tunnel · Read + Edit",
      descriptionAfterPermission:
        "Click _Continue to summary_ → _Create Token_. Copy it, then paste it below.",
    },
    pasteToken: {
      title: "Paste the token",
      placeholder: "Cloudflare API token",
      checking: "Checking…",
      connect: "Connect",
    },
    permissions: {
      title: "Why these permissions?",
      note: "If a row is missing, add it by hand — the name must match exactly.",
      tunnel: {
        name: "Account · Cloudflare Tunnel · Read + Edit",
        description:
          "Creates the tunnel for this computer, publishes the routing, and fetches the token the connector runs with.",
      },
      account: {
        name: "Account · Account Settings · Read",
        description: "Lists the accounts the token may use, so you can pick one.",
      },
      dns: {
        name: "Zone · DNS · Edit",
        description: "Creates and removes the CNAME that points your domain here.",
      },
      zone: {
        name: "Zone · Zone · Edit",
        description: "Lists your domains and adds new ones.",
      },
    },
    tokenStorage: "The token is stored in your system keychain, not in a file.",
    guideTitle: "What is this?",
  },
  dashboard: {
    domains: "Domains",
    logs: "Logs",
    guide: "Guide",
    settings: "Settings",
    tunnelStopped: (routes: number) =>
      routes === 0
        ? "The tunnel is stopped."
        : routes === 1
          ? "The tunnel is stopped, so your route is offline."
          : `The tunnel is stopped, so your ${routes} routes are offline.`,
    tunnelDropped: (reason: string, secs: number) =>
      `The tunnel dropped (${reason}). TunnelPup retries in ${secs}s.`,
    viewLogs: "View logs",
    help: "Help",
  },
  status: {
    live: "Live",
    connecting: "Connecting…",
    retrying: (secs: number) => `Retrying in ${secs}s`,
    stopped: "Stopped",
    edgeConnections: (count: number) => `${count} edge connections`,
  },
  getStarted: {
    title: "Get started",
    connect: "Connect to Cloudflare",
    signedIn: (account: string) => `Signed in to ${account}.`,
    startTunnel: "Start this computer's tunnel",
    settingUp: "Setting up a tunnel for this computer…",
    setupFailed: (why: string) => `Couldn't set it up: ${why}`,
    running: "Running. No ports are opened on your router.",
    tunnelStopped: "The tunnel is stopped.",
    connecting: "Connecting to Cloudflare…",
    tryAgain: "Try again",
    addDomain: "Add a domain",
    openDomains: "Open Domains",
    getFreeDomain: "Get a free domain",
    haveDomain: "I have a domain",
    domainsReady: (names: string, count: number) =>
      `${names} ${count === 1 ? "is" : "are"} ready.`,
    awaitingCert: (name: string) =>
      `${name} is set up. Cloudflare is issuing its HTTPS certificate, which usually takes 15 minutes to a few hours.`,
    awaitingNs: (name: string) =>
      `${name} is waiting for its nameservers. Finish the steps in Domains.`,
    noDomain: "Use a domain you own, or get a free one in a few minutes.",
    addFirstRoute: "Add your first route",
    firstRouteHint:
      "Use the form below: pick a name, a domain and the port your app runs on.",
    firstRouteLater: "Comes after the steps above.",
  },
  routes: {
    title: "Routes",
    appNotRunning: "App not running",
    appNotRunningTitle: (port: number) =>
      `Nothing is listening on localhost:${port}, so visitors get an error page. Start the app and this clears by itself.`,
    hostLocalhostTitle:
      "This app only answers requests addressed to localhost, so TunnelPup has the tunnel send it Host: localhost.",
    removeConfirm: (hostname: string) => `Remove ${hostname}?`,
  },
  addRoute: {
    title: "Add a route",
    namePlaceholder: "app",
    portPlaceholder: "3000",
    addDomainOption: "+ Add a domain…",
    noDomains: "No domains yet",
    noDomainsReady: "No domains ready yet",
    certPendingOption: (name: string) => `${name}: HTTPS certificate pending`,
    listeningNow: "Listening now:",
    warning:
      "Anything you map is public on the internet. Protect admin panels and dev servers.",
    isLive: "is live.",
    progress: {
      checkingLocalhost: (port: number) => `Checking localhost:${port}…`,
      rewritingHost: (port: number, hostname: string) =>
        `localhost:${port} only answers to localhost, so ${hostname} will send it Host: localhost…`,
      routing: (hostname: string) => `Routing ${hostname} through the tunnel…`,
      creatingDns: (hostname: string) =>
        `Creating the DNS record for ${hostname}…`,
      checkingUrl: (hostname: string) => `Checking https://${hostname} loads…`,
    },
  },
  logs: {
    title: "Connector logs",
    filterPlaceholder: "Filter lines…",
    show: "Show",
    all: "All",
    warnings: "Warnings",
    errors: "Errors",
    emptyFiltered: "No lines match this filter.",
    emptyNone:
      "No output yet. Start the tunnel to see what the connector is doing.",
    latest: "↓ Latest",
    counter: (shown: number, total: number) =>
      shown === total ? `${total} lines` : `${shown} of ${total} lines`,
    keepsLast: (total: number) => `· TunnelPup keeps the last ${total}`,
    repeated: (count: number) => `Repeated ${count} times`,
  },
  domains: {
    title: "Domains",
    addLabel: "Add a domain",
    tabOwn: "I have a domain",
    tabFree: "Get a free domain",
    addOwn: "Add a domain you own",
    placeholder: "example.com",
    addDomain: "Add domain",
    addedToAccount: (account: string) =>
      `It's added to ${account}. Cloudflare then gives you two nameservers to set where you bought the domain.`,
    addedToYourAccount:
      "It's added to your Cloudflare account. Cloudflare then gives you two nameservers to set where you bought the domain.",
    empty: "No domains in this account yet.",
    status: {
      active: "Active",
      pending: "Waiting for nameservers",
      moved: "Nameservers moved away",
      deactivated: "Deactivated",
    },
    certPending: "Waiting for HTTPS certificate",
    certBody: (name: string) =>
      `The nameservers are set. Cloudflare is now issuing the free HTTPS certificate for **${name}** and its subdomains. Routes on it can't load until then.`,
    certTiming:
      "Usually 15 minutes to a few hours. TunnelPup checks every 30 seconds.",
    freeIntro: (name: string) =>
      `In the [DigitalPlat dashboard](https://dash.domain.digitalplat.org/) → Domain List → **${name}**, set these nameservers:`,
    ownIntro: (name: string) =>
      `At your domain registrar, replace the nameservers for **${name}** with:`,
    dnsWarning: (recordsUrl: string) =>
      `Before you switch, make sure the DNS records your website and email use are in Cloudflare ([review DNS records](${recordsUrl})). Anything missing stops working once the nameservers change.`,
    rechecks:
      "TunnelPup re-checks every 30 seconds. Nameserver changes can take a few hours.",
  },
  freeDomain: {
    pickName: "Pick a name",
    namePlaceholder: "myapp",
    step1: (name: string) => `Register **${name}** on DigitalPlat`,
    copyOpen: "Copy name & open DigitalPlat ↗",
    copiedName: (label: string) => `Copied “${label}”. `,
    step1Body: (suffix: string) =>
      `Paste the name and choose .${suffix}. You need a free DigitalPlat account. If DigitalPlat asks for nameservers now, do step 2 first and use the two it gives you.`,
    step2: "Add it to Cloudflare",
    assigned: "Cloudflare assigned these nameservers:",
    willAssign: "Cloudflare gives you two nameservers to set on DigitalPlat.",
    step3Done: "Nameservers are set",
    step3: "Set the nameservers on DigitalPlat",
    answersFor: (name: string) => `Cloudflare now answers for ${name}.`,
    step3Body: (name: string) =>
      `In the [DigitalPlat dashboard](https://dash.domain.digitalplat.org/) → Domain List → ${name}, enter the two nameservers from step 2. TunnelPup checks every 30 seconds; it usually takes a few minutes.`,
    step4Done: (name: string) => `${name} is ready`,
    step4: "Cloudflare issues the HTTPS certificate",
    pickWhenRouting: "Pick it when you add a route.",
    certTiming:
      "Usually 15 minutes to a few hours after the nameservers are set. TunnelPup checks every 30 seconds.",
    certStarts: "Starts once the nameservers are set.",
    footer:
      "DigitalPlat is a nonprofit that gives out free domains. Renew yours there (it's free) before it expires.",
    invalid:
      "Use letters, numbers and hyphens, not starting or ending with a hyphen.",
    readyInAccount: (name: string) =>
      `${name} is ready in your Cloudflare account. Pick it when you add a route.`,
    alreadyInAccount: (name: string) =>
      `${name} is already in your Cloudflare account. Finish setting it up below.`,
    checkingName: (name: string) => `Checking ${name}…`,
    available: (name: string) =>
      `● ${name} looks available. This is a hint: a name registered without nameservers also looks free.`,
    takenBefore: (name: string) =>
      `● ${name} is already registered. Try another name, or if it's yours, `,
    takenLink: "add it as a domain you own",
    takenAfter: ".",
    unknown: (name: string) => `Couldn't check ${name}. You can still try.`,
  },
  settings: {
    title: "Settings",
    language: "Language",
    system: "System",
    languageNote: "System follows your computer's language.",
    theme: "Theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    themeNote: "System follows your computer's light or dark setting.",
    autostart: "Start TunnelPup when I log in",
    checkUpdates: "Check for updates",
    updateChecking: "Checking…",
    updateLatest: "You're on the latest version.",
    updateInstalling: (version: string) => `Installing ${version}…`,
    updateFailed: (why: string) => `Update check failed: ${why}`,
    bundled: (version: string) => `Bundled cloudflared ${version}`,
    licenses: "Open-source licenses",
    licensesLoading: "Loading…",
    licensesMissing:
      "Full notices for TunnelPup's other components are included in release builds.",
    signOut: "Sign out",
    signOutConfirm:
      "Stop the tunnel and remove the saved token from this computer? Nothing is deleted in Cloudflare.",
  },
  guide: {
    title: "Guide",
    how: {
      title: "How TunnelPup works",
      flowLabel:
        "A visitor reaches Cloudflare over HTTPS, Cloudflare sends the request through the tunnel to TunnelPup on this computer, and TunnelPup passes it to your app.",
      visitor: "Visitor",
      cloudflare: "Cloudflare",
      cloudflareNote: "HTTPS · your domain",
      tunnel: "Tunnel",
      pup: "TunnelPup",
      pupNote: "this computer",
      app: "localhost:3000",
      appNote: "your app",
      body: [
        "TunnelPup runs Cloudflare's connector on this computer. It keeps an outgoing connection open to Cloudflare, so no ports are opened on your router and your home IP address stays private. When someone opens `app.yourdomain.com`, Cloudflare sends the request down that connection to the app running on your computer.",
        "Your computer has to be on, with TunnelPup running, for your links to work.",
      ],
    },
    start: {
      title: "Getting started",
      steps: [
        "**Connect Cloudflare.** Create a token (_Create token_ pre-fills the permissions it needs) and paste it in. TunnelPup then creates a tunnel for this computer.",
        "**Add a domain.** Use one you own, or get a free one in _Domains → Get a free domain_.",
        "**Wait for it to go live.** First the nameservers (minutes to a few hours), then Cloudflare's HTTPS certificate (usually 15 minutes to a few hours). Domains shows both.",
        "**Add a route.** Pick a name, a domain and the port your app runs on. TunnelPup sets up the routing and DNS, checks the link loads, and only then lists it.",
        "**Share the link.** Use _Copy link_ next to the route.",
      ],
    },
    domains: {
      title: "Domains",
      body: [
        "**A domain you own:** add it in Domains, then at the company you bought it from, replace its nameservers with the two Cloudflare gives you. Before switching, make sure the DNS records your website and email use are in Cloudflare, or they stop working.",
        "**A free domain:** open _Domains → Get a free domain_, pick a name and an ending (`.dpdns.org`, `.us.kg`, `.qzz.io` or `.xx.kg`) and follow the steps. You register it on DigitalPlat (a free account), add it to Cloudflare, then enter Cloudflare's nameservers in DigitalPlat's dashboard. Free domains must be renewed on DigitalPlat, for free, before they expire.",
        "A domain is ready when Domains shows it as _Active_: its nameservers point at Cloudflare and its HTTPS certificate is issued. Until then it's greyed out when you add a route.",
      ],
    },
    routes: {
      title: "Routes",
      body: [
        "A route sends `name.yourdomain.com` to `localhost:<port>` on this computer. The app has to be running: if it stops, the route shows _App not running_ and visitors get an error page.",
        "To change a route's port, edit the number and press Enter. Removing a route also deletes its DNS record.",
        "Some apps, such as Ollama, Vite, Django and Rails, only answer requests addressed to `localhost`. TunnelPup spots this when you add the route and sends them `Host: localhost`; the route then shows a _Host: localhost_ tag.",
      ],
    },
    troubleshooting: {
      title: "Troubleshooting",
      items: [
        {
          q: "“This site can't be reached” right after adding a route",
          a: "Your network looked the name up before it existed and remembers “doesn't exist” for up to 30 minutes. Wait, or turn on secure DNS in Chrome (Settings → Privacy and security → Security → Use secure DNS), restart your router, or run `ipconfig /flushdns`. To avoid it, don't open a link before its route is added.",
        },
        {
          q: "HTTP 403 “Access denied”",
          a: "The app refused the request. If it only answers to localhost, remove the route and add it again so TunnelPup can detect that. Otherwise the app itself wants a login or only allows certain sites (for Ollama used from a web page, see its `OLLAMA_ORIGINS` setting).",
        },
        {
          q: "502 Bad gateway",
          a: "Nothing answered on the route's port. Start the app; the _App not running_ tag clears by itself.",
        },
        {
          q: "Cloudflare error 1033 or HTTP 530",
          a: "The tunnel isn't connected. Check the status at the top of TunnelPup, press Start, and look in Logs for the reason.",
        },
        {
          q: "“Handshake failure” or a certificate error",
          a: "Cloudflare hasn't issued the domain's HTTPS certificate yet. Domains shows _Waiting for HTTPS certificate_ until it has.",
        },
        {
          q: "Adding a route stops at “Checking https://… loads” and says it didn't load",
          a: "That last step is a check made from this computer: it looks the new name up over an encrypted DNS service, then opens `https://your-name.your-domain/` through Cloudflare and expects an answer. A network that blocks either half fails the check even when the tunnel itself is healthy — mainland China resets HTTPS to Cloudflare's edge and blocks Cloudflare's and Google's DNS resolvers. Turn on your proxy or VPN (TUN mode, or a system proxy — TunnelPup reads the Windows proxy settings on every request), then add the route again: no restart needed. If it instead says the certificate isn't issued yet, waiting is the fix.",
        },
        {
          q: "A token or permission error",
          a: "TunnelPup needs Cloudflare Tunnel: Read and Edit, Account Settings: Read, DNS: Edit and Zone: Edit, for all zones. _Create token_ fills in all of them; if the token was made another way, edit it in Cloudflare's dashboard (you don't need a new one) and paste it again.",
        },
      ],
    },
    security: {
      title: "Security",
      items: [
        "Everything you route is public on the internet. Don't route admin panels, databases or dev tools unless they have their own login. For extra protection, put a route behind [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/) in the Cloudflare dashboard.",
        "Stop the tunnel when you don't need your links.",
        "Your API token is kept in the system keychain, never in a file. Signing out removes it from this computer; delete it in Cloudflare to revoke it.",
      ],
    },
    background: {
      title: "Running in the background",
      items: [
        "Closing the window keeps TunnelPup running in the system tray, so your links stay up. Choose _Quit TunnelPup_ in the tray menu to stop it completely.",
        "Turn on _Start TunnelPup when I log in_ in Settings to bring your links back after a restart.",
        "If the connection drops, TunnelPup reconnects by itself; the status at the top shows when it's retrying.",
      ],
    },
  },
}

export type Strings = typeof en
