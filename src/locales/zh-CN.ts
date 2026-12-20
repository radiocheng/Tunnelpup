import type { Strings } from "./en";

// 简体中文。类型标注为 Strings，漏一条 key 或参数对不上会直接编译报错。
export const zhCN: Strings = {
  general: {
    loading: "加载中…",
  },
  common: {
    close: "关闭",
    copy: "复制",
    copied: "已复制",
    copyLink: "复制链接",
    copyFailed: "复制失败",
    checkNow: "立即检查",
    checking: "检查中…",
    start: "启动",
    stop: "停止",
    save: "保存",
    add: "添加",
    adding: "添加中…",
    remove: "移除",
    dismiss: "关闭",
  },
  setup: {
    description: "把本机的 localhost:3000，通过 Cloudflare 发布到 app.yourdomain.com。",
    readGuide: "先看一下使用说明",
    connectAccount: "连接你的 Cloudflare 账号",
    createToken: {
      title: "创建 Token",
      button: "创建 Token ↗",
      descriptionBeforePermission: "打开的页面上权限已经填好：",
      permission: "账户 · Cloudflare Tunnel · 读取 + 编辑",
      descriptionAfterPermission:
        "点 _Continue to summary_（继续以显示摘要）→ _Create Token_（创建令牌），复制后粘贴到下面。",
    },
    pasteToken: {
      title: "粘贴 Token",
      placeholder: "Cloudflare API Token",
      checking: "校验中…",
      connect: "连接",
    },
    permissions: {
      title: "为什么需要这些权限？",
      note: "如果某一行没填上，手动补一条即可，名称要完全一致。",
      tunnel: {
        name: "账户 · Cloudflare Tunnel · 读取 + 编辑",
        description:
          "为本机创建隧道、发布路由，并取回连接器使用的凭证。",
      },
      account: {
        name: "账户 · 账户设置 · 读取",
        description: "列出这个 Token 可以使用的账户，供你选择。",
      },
      dns: {
        name: "区域 · DNS · 编辑",
        description: "创建和删除把域名指向这里的 CNAME 记录。",
      },
      zone: {
        name: "区域 · 区域 · 编辑",
        description: "列出你的域名，并添加新域名。",
      },
    },
    tokenStorage: "Token 保存在系统钥匙串里，不会写成文件。",
    guideTitle: "这是什么？",
  },
  dashboard: {
    domains: "域名",
    logs: "日志",
    guide: "说明",
    settings: "设置",
    tunnelStopped: (routes: number) =>
      routes === 0
        ? "隧道已停止。"
        : routes === 1
          ? "隧道已停止，你的路由现在离线。"
          : `隧道已停止，你的 ${routes} 条路由现在离线。`,
    tunnelDropped: (reason: string, secs: number) =>
      `隧道连接已断开（${reason}）。TunnelPup 将在 ${secs} 秒后重试。`,
    viewLogs: "查看日志",
    help: "帮助",
  },
  status: {
    live: "在线",
    connecting: "连接中…",
    retrying: (secs: number) => `${secs} 秒后重试`,
    stopped: "已停止",
    edgeConnections: (count: number) => `${count} 条边缘连接`,
  },
  getStarted: {
    title: "开始使用",
    connect: "连接 Cloudflare",
    signedIn: (account: string) => `已登录 ${account}。`,
    startTunnel: "启动这台电脑的隧道",
    settingUp: "正在为本机创建隧道…",
    setupFailed: (why: string) => `创建失败：${why}`,
    running: "运行中。路由器上没有开放任何端口。",
    tunnelStopped: "隧道已停止。",
    connecting: "正在连接 Cloudflare…",
    tryAgain: "重试",
    addDomain: "添加一个域名",
    openDomains: "打开「域名」",
    getFreeDomain: "领一个免费域名",
    haveDomain: "我已有域名",
    domainsReady: (names: string, count: number) =>
      `${names} ${count === 1 ? "已就绪" : "均已就绪"}。`,
    awaitingCert: (name: string) =>
      `${name} 已添加。Cloudflare 正在签发它的 HTTPS 证书，通常需要 15 分钟到几小时。`,
    awaitingNs: (name: string) =>
      `${name} 正在等待名称服务器生效。请在「域名」里把后续步骤做完。`,
    noDomain: "用你自己的域名，或者几分钟内领一个免费的。",
    addFirstRoute: "添加第一条路由",
    firstRouteHint: "用下面的表单：选一个名字、一个域名，再填上应用监听的端口。",
    firstRouteLater: "完成上面几步后就可以添加。",
  },
  routes: {
    title: "路由",
    appNotRunning: "应用未运行",
    appNotRunningTitle: (port: number) =>
      `localhost:${port} 上没有程序在监听，访客会看到错误页。把应用启动起来，这个提示会自动消失。`,
    hostLocalhostTitle:
      "这个应用只响应发往 localhost 的请求，所以 TunnelPup 让隧道把 Host 改成 localhost 再转发。",
    removeConfirm: (hostname: string) => `确认移除 ${hostname}？`,
  },
  addRoute: {
    title: "添加路由",
    namePlaceholder: "app",
    portPlaceholder: "3000",
    addDomainOption: "+ 添加域名…",
    noDomains: "还没有域名",
    noDomainsReady: "还没有可用的域名",
    certPendingOption: (name: string) => `${name}：HTTPS 证书签发中`,
    listeningNow: "正在监听：",
    warning:
      "凡是映射出去的地址，互联网上任何人都能访问。管理后台和开发服务器请先加防护。",
    isLive: "已可访问。",
    progress: {
      checkingLocalhost: (port: number) => `检查 localhost:${port}…`,
      rewritingHost: (port: number, hostname: string) =>
        `localhost:${port} 只响应 localhost，所以 ${hostname} 会以 Host: localhost 转发…`,
      routing: (hostname: string) => `正在把 ${hostname} 接入隧道…`,
      creatingDns: (hostname: string) => `正在为 ${hostname} 创建 DNS 记录…`,
      checkingUrl: (hostname: string) => `正在检查 https://${hostname} 能否打开…`,
    },
  },
  logs: {
    title: "连接器日志",
    filterPlaceholder: "筛选日志行…",
    show: "显示",
    all: "全部",
    warnings: "警告",
    errors: "错误",
    emptyFiltered: "没有符合筛选条件的日志行。",
    emptyNone: "还没有输出。启动隧道后，就能看到连接器在做什么。",
    latest: "↓ 最新",
    counter: (shown: number, total: number) =>
      shown === total ? `${total} 行` : `${shown} / ${total} 行`,
    keepsLast: (total: number) => `· TunnelPup 只保留最近 ${total}`,
    repeated: (count: number) => `重复 ${count} 次`,
  },
  domains: {
    title: "域名",
    addLabel: "添加域名",
    tabOwn: "我已有域名",
    tabFree: "领一个免费域名",
    addOwn: "添加你自己的域名",
    placeholder: "example.com",
    addDomain: "添加域名",
    addedToAccount: (account: string) =>
      `已添加到 ${account}。Cloudflare 会给你两个名称服务器，填在你买域名的地方。`,
    addedToYourAccount:
      "已添加到你的 Cloudflare 账号。Cloudflare 会给你两个名称服务器，填在你买域名的地方。",
    empty: "这个账号里还没有域名。",
    status: {
      active: "已生效",
      pending: "等待名称服务器生效",
      moved: "名称服务器已转走",
      deactivated: "已停用",
    },
    certPending: "等待 HTTPS 证书",
    certBody: (name: string) =>
      `名称服务器已生效。Cloudflare 正在为 **${name}** 及其子域名签发免费 HTTPS 证书，签发完成前上面的路由打不开。`,
    certTiming: "通常需要 15 分钟到几小时。TunnelPup 每 30 秒检查一次。",
    freeIntro: (name: string) =>
      `在 [DigitalPlat 控制台](https://dash.domain.digitalplat.org/) → 域名列表 → **${name}**，把名称服务器设为：`,
    ownIntro: (name: string) =>
      `到你的域名注册商那里，把 **${name}** 的名称服务器换成：`,
    dnsWarning: (recordsUrl: string) =>
      `切换之前，请确认网站和邮箱用到的 DNS 记录都已经在 Cloudflare 里（[查看 DNS 记录](${recordsUrl})）。切换后凡是没搬过去的记录都会失效。`,
    rechecks:
      "TunnelPup 每 30 秒重新检查一次。名称服务器变更可能要几小时才生效。",
  },
  freeDomain: {
    pickName: "选一个名字",
    namePlaceholder: "myapp",
    step1: (name: string) => `在 DigitalPlat 注册 **${name}**`,
    copyOpen: "复制名字并打开 DigitalPlat ↗",
    copiedName: (label: string) => `已复制“${label}”。`,
    step1Body: (suffix: string) =>
      `粘贴名字并选择 .${suffix}。你需要一个免费的 DigitalPlat 账号。如果 DigitalPlat 现在就问名称服务器，先做第 2 步，把 Cloudflare 给的那两个填进去。`,
    step2: "添加到 Cloudflare",
    assigned: "Cloudflare 分配的名称服务器：",
    willAssign: "Cloudflare 会给你两个名称服务器，填到 DigitalPlat。",
    step3Done: "名称服务器已生效",
    step3: "在 DigitalPlat 填写名称服务器",
    answersFor: (name: string) => `Cloudflare 现在为 ${name} 提供解析。`,
    step3Body: (name: string) =>
      `在 [DigitalPlat 控制台](https://dash.domain.digitalplat.org/) → 域名列表 → ${name}，填入第 2 步得到的那两个名称服务器。TunnelPup 每 30 秒检查一次，通常几分钟就能生效。`,
    step4Done: (name: string) => `${name} 已就绪`,
    step4: "Cloudflare 签发 HTTPS 证书",
    pickWhenRouting: "添加路由时就可以选它了。",
    certTiming:
      "名称服务器生效后通常还需要 15 分钟到几小时。TunnelPup 每 30 秒检查一次。",
    certStarts: "名称服务器生效后开始签发。",
    footer:
      "DigitalPlat 是一家发放免费域名的非营利组织。到期前记得在那边续期（免费）。",
    invalid: "只能用字母、数字和连字符，且不能以连字符开头或结尾。",
    readyInAccount: (name: string) =>
      `${name} 在 Cloudflare 账号里已就绪，添加路由时选它就行。`,
    alreadyInAccount: (name: string) =>
      `${name} 已经在 Cloudflare 账号里，请在下面把后续步骤做完。`,
    checkingName: (name: string) => `正在查询 ${name}…`,
    available: (name: string) =>
      `● ${name} 看起来可以注册。这只是提示：没填名称服务器的域名也会显示为可注册。`,
    takenBefore: (name: string) =>
      `● ${name} 已被注册。换个名字，或者如果它是你的，`,
    takenLink: "把它添加为自有域名",
    takenAfter: "。",
    unknown: (name: string) => `查询 ${name} 失败，你仍然可以试试。`,
  },
  settings: {
    title: "设置",
    language: "语言",
    system: "跟随系统",
    languageNote: "跟随系统会使用你电脑的语言设置。",
    theme: "主题",
    themeSystem: "跟随系统",
    themeLight: "浅色",
    themeDark: "深色",
    themeNote: "跟随系统会随电脑的浅色 / 深色设置切换。",
    autostart: "登录时自动启动 TunnelPup",
    checkUpdates: "检查更新",
    updateChecking: "检查中…",
    updateLatest: "已经是最新版本。",
    updateInstalling: (version: string) => `正在安装 ${version}…`,
    updateFailed: (why: string) => `检查更新失败：${why}`,
    bundled: (version: string) => `内置 cloudflared ${version}`,
    licenses: "开源许可",
    licensesLoading: "加载中…",
    licensesMissing: "完整声明只包含在正式发布版里。",
    signOut: "退出登录",
    signOutConfirm:
      "停止隧道并删除本机保存的 Token？Cloudflare 那边不会有任何删除。",
  },
  guide: {
    title: "说明",
    how: {
      title: "工作原理",
      flowLabel:
        "访客通过 HTTPS 访问 Cloudflare，Cloudflare 把请求经由隧道送到这台电脑上的 TunnelPup，再由 TunnelPup 转给本地应用。",
      visitor: "访客",
      cloudflare: "Cloudflare",
      cloudflareNote: "HTTPS · 你的域名",
      tunnel: "隧道",
      pup: "TunnelPup",
      pupNote: "这台电脑",
      app: "localhost:3000",
      appNote: "你的应用",
      body: [
        "TunnelPup 在这台电脑上运行 Cloudflare 的连接器。它向 Cloudflare 发起并保持一条**出站**连接，所以路由器上不用做端口转发，家里的 IP 也不会暴露。别人打开 `app.yourdomain.com` 时，Cloudflare 会顺着这条连接把请求送到你电脑上的应用。",
        "你的电脑必须开着、TunnelPup 必须在运行，链接才能打开。",
      ],
    },
    start: {
      title: "快速上手",
      steps: [
        "**连接 Cloudflare。** 创建一个 Token（_创建 Token_ 会把需要的权限预先填好），粘贴进来。TunnelPup 随后为本机创建隧道。",
        "**添加域名。** 用你自己的域名，或者在 _域名 → 领一个免费域名_ 里领一个。",
        "**等它生效。** 先等名称服务器生效（几分钟到几小时），再等 Cloudflare 签发 HTTPS 证书（通常 15 分钟到几小时）。「域名」面板会把两步都显示出来。",
        "**添加路由。** 选一个名字、一个域名，填上应用监听的端口。TunnelPup 会配置路由和 DNS，并实际检查链接能不能打开，确认后才列出来。",
        "**把链接发出去。** 用路由后面的 _复制链接_。",
      ],
    },
    domains: {
      title: "域名",
      body: [
        "**你自己的域名：** 在「域名」里添加它，然后到买域名的地方，把名称服务器换成 Cloudflare 给你的那两个。切换之前，先确认网站和邮箱用到的 DNS 记录都已经在 Cloudflare 里，否则会失效。",
        "**免费域名：** 打开 _域名 → 领一个免费域名_，选一个名字和结尾（`.dpdns.org`、`.us.kg`、`.qzz.io` 或 `.xx.kg`），按步骤走。先在 DigitalPlat 注册（免费账号），再添加到 Cloudflare，最后把 Cloudflare 的名称服务器填进 DigitalPlat 控制台。免费域名要在到期前到 DigitalPlat 免费续期。",
        "当「域名」里显示为 _已生效_，说明名称服务器已经指向 Cloudflare、HTTPS 证书也签好了，这时添加路由才能选中它。",
      ],
    },
    routes: {
      title: "路由",
      body: [
        "一条路由把一个 `名字.你的域名` 送到这台电脑上的 `localhost:<端口>`。应用必须开着：应用停了，路由会显示 _应用未运行_，访客看到错误页。",
        "改端口就直接改那个数字再按回车。删除路由会同时删掉它的 DNS 记录。",
        "有些应用（比如 Ollama、Vite、Django、Rails）只响应发往 `localhost` 的请求。添加路由时 TunnelPup 会自动识别，并把 `Host: localhost` 转发过去，之后路由上会显示 _Host: localhost_ 标签。",
      ],
    },
    troubleshooting: {
      title: "故障排查",
      items: [
        {
          q: "添加路由后立刻提示“无法访问此网站”",
          a: "你的网络在域名还不存在时就查过它，并把“不存在”缓存了最多 30 分钟。等一会儿，或在 Chrome 里开启安全 DNS（设置 → 隐私和安全 → 安全 → 使用安全 DNS）、重启路由器，或执行 `ipconfig /flushdns`。想避免这个问题，就别在路由添加成功前先打开链接。",
        },
        {
          q: "HTTP 403 “拒绝访问”",
          a: "应用拒绝了这次请求。如果它只接受 localhost，删掉这条路由再加一次，让 TunnelPup 重新识别。否则是应用本身要求登录，或只允许特定来源（在网页里用 Ollama 时，看它的 `OLLAMA_ORIGINS` 设置）。",
        },
        {
          q: "502 网关错误",
          a: "路由对应的端口上没有程序应答。把应用启动起来，_应用未运行_ 标签会自己消失。",
        },
        {
          q: "Cloudflare 错误 1033 或 HTTP 530",
          a: "隧道没连上。看 TunnelPup 顶部的状态，点「启动」，再到「日志」里看原因。",
        },
        {
          q: "“握手失败”或证书错误",
          a: "Cloudflare 还没签发这个域名的 HTTPS 证书。签发之前，「域名」里会显示 _等待 HTTPS 证书_。",
        },
        {
          q: "添加路由停在“正在检查 https://… 能否打开”，然后说打不开",
          a: "最后这一步是在本机做的检查：它先通过加密 DNS 解析新名字，再经 Cloudflare 打开 `https://你的名字.你的域名/`，期待收到响应。网络只要卡住其中一环，隧道本身健康也照样失败 —— 中国大陆会重置到 Cloudflare 边缘的 HTTPS 连接，并阻断 Cloudflare 和 Google 的 DNS 解析器。开上代理或 VPN（TUN 模式，或系统代理 —— TunnelPup 每次请求都会读 Windows 的代理设置），再添加一次路由，不用重启。如果它提示的是证书还没签发，那就只能等。",
        },
        {
          q: "Token 或权限报错",
          a: "TunnelPup 需要 Cloudflare Tunnel 的读取和编辑、账户设置的读取、DNS 编辑、区域编辑，且对所有区域生效。_创建 Token_ 会把这些都填好；如果 Token 是别的方式创建的，去 Cloudflare 控制台编辑它（不用新建），再重新粘贴一次。",
        },
      ],
    },
    security: {
      title: "安全",
      items: [
        "你映射出去的地址，互联网上任何人都能访问。管理后台、数据库、开发工具除非自带登录，否则不要映射。想更稳妥，可以在 Cloudflare 控制台把路由放到 [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/) 后面。",
        "不需要这些链接时，把隧道停掉。",
        "API Token 保存在系统钥匙串里，不会写成文件。退出登录会把它从这台电脑删除；要彻底吊销，请到 Cloudflare 里删除。",
      ],
    },
    background: {
      title: "后台运行",
      items: [
        "关掉窗口后 TunnelPup 仍在系统托盘里运行，链接不会断。要彻底停掉，在托盘菜单里选 _退出 TunnelPup_。",
        "在设置里打开 _登录时自动启动 TunnelPup_，重启电脑后链接会自动恢复。",
        "连接断了 TunnelPup 会自己重连，顶部状态会显示正在重试。",
      ],
    },
  },
};
