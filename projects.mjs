// Reviewed public descriptions for dayai.vip & bxfzzti.github.io.
// Never include private repository names, private URLs, internal tunnels, credentials, or personal data.

export const siteMeta = {
  brand: "dayai.vip",
  tagline: "实用工具与 AI 产品",
  canonicalOrigin: "https://dayai.vip",
  githubProfile: "https://github.com/bxfzzti",
  author: "bxfzzti",
};

export const projects = [
  {
    id: "landesk",
    name: "LanDesk",
    subtitle: "Mac 局域网原生远程桌面",
    group: "flagship",
    featured: true,
    tags: ["flagship", "tool"],
    domain: "desk.dayai.vip",
    url: "https://desk.dayai.vip",
    repo: "LanDesk",
    ctaLabel: "打开 desk.dayai.vip",
    status: "开源免费",
    statusTone: "green",
    scene: "远程控 Mac",
    chips: ["macOS 11+", "Windows 1.1 MB", "60fps 硬解", "TLS 1.2"],
    pain: "局域网控另一台 Mac 总卡顿、要登录、还收会员费？",
    symbol: "⌘",
    tone: "indigo",
    headline: "把局域网内的另一台 Mac，\n变得像本机一样丝滑。",
    summary:
      "开源免费的 Mac 局域网原生远程桌面。支持 Mac 与 Windows（1.1 MB 绿色单文件）直连控制 Mac，TLS 1.2 端到端加密、60fps 硬编硬解、自适应 Retina 虚拟屏与系统声音同步，零登录零中转。",
    features: [
      [
        "VideoToolbox 60fps 零缓冲硬解",
        "被控端 ScreenCaptureKit + 硬件编码，主控端 IOSurface 零拷贝直出，局域网延迟低至 5 ms 内，老款 Intel Mac 与普通 Windows 本也能满帧清凉运行。",
      ],
      [
        "Mac & Windows 双端主控直连",
        "Mac 主控支持原生触摸板手势与快捷键穿透；Windows 仅 1.1 MB 绿色单文件免装运行库，默认 Ctrl ↔ ⌘ 互换、Direct3D 11 硬解、声音同步与拖拽传文件。",
      ],
      [
        "TLS 1.2 加密 + AirDrop 式审批",
        "无需第三方服务器中转，画面、键鼠、剪贴板与文件全程局域网 TLS 加密直传；新设备连接支持弹窗「允许一次 / 始终信任 / 拒绝」或 6 位配对码。",
      ],
    ],
    steps: [
      "访问 desk.dayai.vip，按你的设备下载 macOS 双端合一 DMG 镜像，或 Windows 绿色单文件客户端。",
      "在被控 Mac 打开 LanDeskHost，按首次引导勾选「屏幕录制」与「辅助功能」两项系统权限。",
      "在另一台 Mac 或 Windows 打开主控端，局域网自动发现主机，弹窗同意或输入 6 位配对码即可秒连。",
    ],
    boundary:
      "专为局域网低延迟直连打造（跨网段可搭配 Tailscale IP 直连）。首次打开未公证开源应用时，可直接运行镜像内置的「首次打开修复.command」。",
    privacy:
      "零账号登录、零广告、零云端中转；所有画面、声音、剪贴板与拖拽文件均在你的局域网内端到端加密传输。",
    visual: `
      <div class="mock-desk">
        <div class="desk-top">
          <span class="desk-pill ok"><i></i>TLS 1.2 已加密直连</span>
          <span class="desk-metric">3.8 ms · 60 fps</span>
        </div>
        <div class="desk-stage">
          <div class="desk-screen">
            <div class="desk-mini-bar"><span>Mac Studio · Retina 1:1</span><b>清凉模式</b></div>
            <div class="desk-cards">
              <div><small>硬编硬解</small><strong>VideoToolbox</strong></div>
              <div><small>声音同步</small><strong>48 kHz 立体声</strong></div>
            </div>
          </div>
        </div>
        <div class="desk-foot">
          <span>Mac ⇄ Mac</span>
          <span>Windows 1.1 MB 绿色直连</span>
          <span>拖拽传文件</span>
        </div>
      </div>
    `,
  },
  {
    id: "home-ledger",
    name: "房贷现金流计算器",
    subtitle: "房贷试算与 36 个月压力测试",
    group: "flagship",
    tags: ["flagship", "tool", "skill"],
    domain: "home.dayai.vip",
    url: "https://home.dayai.vip",
    repo: "home",
    ctaLabel: "打开 home.dayai.vip",
    status: "网页 + 小程序",
    statusTone: "blue",
    scene: "买房算账",
    chips: ["反向算预算", "36 月压力曲线", "微信小程序", "AI 深度问诊"],
    pain: "首付怎么掏、买完手里还剩多少钱、降薪能撑多久？",
    symbol: "⌂",
    tone: "blue",
    headline: "算清每月还多少，\n更算清买房后的生活。",
    summary:
      "免费开源的房贷计算器与家庭现金流压力测试工具（网页版 + 微信小程序双端同源同步）。支持反向算预算、商贷/公积金/组合贷对比、应急底线联动首付，以及降薪/养娃/大额支出/利率上浮 36 个月压力曲线。",
    features: [
      [
        "反向算预算 + 房贷一笔算清",
        "还没定房可按月供能力反推安全总价，已看中房可多套同屏对比；商业贷、公积金、组合贷与等额本息/等额本金实时联动。",
      ],
      [
        "买后余钱与应急底线联动首付",
        "一次扣清首付、交易税费与装修预算，给出「买完还剩多少现金」和「无收入能撑几个月」，拖动应急底线实时反推最高安全首付。",
      ],
      [
        "36 个月风险曲线 + AI 深度问诊",
        "按需点亮降薪、孩子教育、大额支出、利率上浮四类场景，自动标出触底月份与风险扎堆提醒；支持一键打包数据发给配套 AI Skill 深挖。",
      ],
    ],
    steps: [
      "打开 home.dayai.vip，按当前阶段选择「还没定房 · 算预算」或「已看中房子 · 测压力」。",
      "把示例数字换成你的真实房价、首付、贷款利率、家庭收入与税费装修预算。",
      "开启风险压力场景查看 36 个月现金曲线，结果可带参数分享给家人，或复制给配套 AI Skill 做多年规划。",
    ],
    prompt:
      "请安装或加载「房贷现金流计算器」配套的 family-freedom-planner Skill：https://github.com/bxfzzti/home（技能路径：skills/family-freedom-planner）。请完整读取 SKILL.md，说明是否持久安装、是否可以执行脚本；复用我提供的已知信息，每轮最多补充三个关键项，帮我比较首付、买后现金、收入变化与生活目标，不直接套统一比例。",
    boundary:
      "结果基于你输入的确定性条件测算，仅供家庭决策参考，不构成银行审批承诺或购房买卖建议；具体利率与税费以当地最新政策为准。",
    privacy:
      "无账号、无广告、无数据上传；所有家庭收入、存款与房贷数字仅在你当前浏览器或微信小程序本地计算。",
    visual: `
      <div class="mock-home">
        <div class="mini-label">首月还款 · 组合贷示例</div>
        <strong class="mini-number">8,327<small>元/月</small></strong>
        <div class="mini-stats">
          <span>买后余钱 <b>24.6 万</b></span>
          <span>应急可撑 <b>14 个月</b></span>
        </div>
        <div class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
    `,
  },
  {
    id: "home-network",
    name: "WiFidoctor",
    subtitle: "在线测速与家庭网络调优闭环",
    group: "flagship",
    tags: ["flagship", "tool", "skill"],
    domain: "speedtest.dayai.vip",
    url: "https://speedtest.dayai.vip",
    repo: "WiFidoctor",
    ctaLabel: "打开 speedtest.dayai.vip",
    status: "测速 + AI 排障",
    statusTone: "teal",
    scene: "测网速调路由",
    chips: ["国内多线测速", "30s 只读脚本", "6 大品牌路由", "AI Skill"],
    pain: "千兆宽带跑不满、隔墙断流、NAS 和远程桌面总卡？",
    symbol: "◈",
    tone: "teal",
    headline: "3 秒测出链路真相，\n再一步步把路由器调快。",
    summary:
      "多线国内 CDN 实时测速工作台 + 家庭网络「定界 → 调优 → 复测」开源闭环工具。结合纯只读端侧体检脚本、手机内网探针与 6 大品牌路由器调优矩阵，精准定位百兆网线、DFS 信道、双频 Mesh 互抢与 Bufferbloat。",
    features: [
      [
        "多线国内 CDN 实时测速与白话定位",
        "打开 speedtest.dayai.vip 测上下行吞吐与负载延迟，测速流量由浏览器直连公共边缘节点不经中转，自动输出白话链路结论。",
      ],
      [
        "30 秒纯只读端侧脚本 & 手机内网探针",
        "提供 macOS / Windows 纯只读诊断脚本与零依赖手机局域网探针，分段测出本机、子路由、主路由与公网延迟，一眼锁定卡在哪一段。",
      ],
      [
        "6 大品牌路由器参数精准优化",
        "覆盖小米/Redmi、华硕、TP-Link、华为/荣耀、中兴与 OpenWrt；每次只改 1 项、记录原值、同条件复测，绝不索要路由密码或盲改光猫。",
      ],
    ],
    steps: [
      "打开 speedtest.dayai.vip 跑一次上下行与延迟测速，或按页面提示运行 30 秒只读本机诊断脚本。",
      "把测速结果/终端输出与路由器型号发给 AI 助手（也可点击下方一键复制 WiFidoctor AI Skill）。",
      "按精准菜单指路逐项微调路由器参数并同位置复测，变快保留、变慢立即回退。",
    ],
    prompt:
      "请安装或读取 https://github.com/bxfzzti/WiFidoctor 的家庭网络排障与路由调优 Skill（入口为 skills/home-network-troubleshooter/SKILL.md）。请严格按照「只读证据定界 → 路由器参数单步调优 → 同条件复测验收」闭环，先定位瓶颈是在本机、网线、Wi-Fi 信道/Mesh 还是宽带与代理，再给对应品牌路由器的精确调整建议；绝不索要路由器密码，也不要在未确认光猫桥接和宽带账密前让我改 PPPoE。",
    boundary:
      "不绑定任何特定测速站，也兼容 test.ustc.edu.cn / speedtest.net；所有诊断脚本只读不改系统设置，改路由前先记原值防断网。",
    privacy:
      "测速页无数据库、无 Cookie、无第三方统计；/api/meta 仅边缘脱敏返回出口归属用于识别代理分流，脚本全部在你本地执行。",
    visual: `
      <div class="net-hops">
        <div><span>本机 → 书房路由</span><b>0.5 ms</b></div>
        <div><span>书房 → 客厅主路由</span><b>4.4 ms</b></div>
        <div class="ok"><span>调优复测 · 抖动 2 ms</span><b>488 Mbps</b></div>
      </div>
      <p class="mini-label">先分段定界，再单步调优</p>
    `,
  },
  {
    id: "resume",
    name: "一页纸简历",
    subtitle: "中高阶简历诊断与事实审计工作台",
    group: "flagship",
    tags: ["flagship", "tool", "skill"],
    domain: "resume.dayai.vip",
    url: "https://resume.dayai.vip",
    repo: "one-page-resume-editor-skill",
    ctaLabel: "打开 resume.dayai.vip",
    status: "在线工作台 + AI",
    statusTone: "sand",
    scene: "一页纸简历",
    chips: ["8 维度解读", "来源事实审计", "矢量 PDF/Word", "AI Skill"],
    pain: "工作 5 年以上，简历又长又没重点、按 JD 改太费劲？",
    symbol: "▤",
    tone: "sand",
    headline: "把真正重要的经历，\n漂亮地装进一页里。",
    summary:
      "面向 5 年以上中文中高阶求职者的事实审计简历工作台。上传简历 → 8 维度诊断解读 → 逐句来源可审计改写 → 手机与电脑双端顺滑接力，实时排版导出 A4 矢量 PDF 与可编辑 Word，附开源 AI Skill。",
    features: [
      [
        "先 8 维度诊断，再动手改写",
        "不直接套花哨模板，而是先挑出你简历中定位模糊、时间线松散与成果证据不足的关键问题，改在刀刃上。",
      ],
      [
        "逐句来源审计，严守真实底线",
        "绝不篡改真实数字、公司名与职级，不把团队协作吹成个人主导，让你在深挖追问的面试里更有底气。",
      ],
      [
        "手机/电脑接力 + 矢量 PDF/Word 导出",
        "在线工作台支持导入导出跨端快照，所见即所得排版导出矢量 PDF 与 Word；也可直接复制开源 Skill 给本地 AI 按 JD 定制。",
      ],
    ],
    steps: [
      "打开 resume.dayai.vip 上传现有简历，先看 8 维度诊断与核心修改建议。",
      "结合目标岗位 JD 逐句审阅改写结果，确认每一处数字与个人贡献真实准确。",
      "在排版区微调密度并导出 A4 矢量 PDF / 可编辑 Word，或复制下方 Skill 交给你的 AI 助手处理。",
    ],
    prompt:
      "请安装或加载 https://github.com/bxfzzti/one-page-resume-editor-skill 的一页纸简历 Skill，入口是根目录 SKILL.md。先说明是否持久安装。请先诊断我的简历，列出最重要的三个问题和待补信息，暂时不要重写；不要编造经历、数字或个人贡献。",
    boundary:
      "如果工作经历极丰富、硬塞一页会丢失核心优势，会明确建议保留两页；未提供目标 JD 时侧重通版结构与叙事整理。",
    privacy:
      "上传前可自行隐去真实姓名、手机号等个人敏感信息；配套开源 Skill 仅在你自己的 AI 工具环境中运行。",
    visual: `
      <div class="resume-paper">
        <b>一页纸 · 事实审计</b>
        <span>8 维度诊断 · 导出矢量 PDF / Word</span>
        <hr>
        <h4>核心成果与个人贡献</h4>
        <p class="skeleton"></p>
        <p class="skeleton short"></p>
        <h4>目标岗位匹配亮点</h4>
        <p class="skeleton"></p>
        <p class="skeleton short"></p>
      </div>
    `,
  },
  {
    id: "ios-gps",
    name: "iOS GPS 定位工作台",
    subtitle: "轻量化本地驱动的 iPhone 位置调试台",
    group: "flagship",
    tags: ["flagship", "tool"],
    domain: "gps.dayai.vip",
    url: "https://gps.dayai.vip",
    ctaLabel: "打开 gps.dayai.vip",
    status: "0 后台常驻",
    statusTone: "rose",
    scene: "iPhone 定位调试",
    chips: ["Mac / Windows", "iOS 16–18+", "误差 < 0.1 m", "60s 自动退出"],
    pain: "iOS 地理围栏调试只能装流氓助手，后台狂偷跑？",
    symbol: "◎",
    tone: "rose",
    headline: "打开浏览器，一键调试\niPhone 全球定位。",
    summary:
      "专为替代臃肿流氓助手打造的轻量化 iPhone 虚拟定位工作台。网页端支持高德/卫星/OSM 地图选点与高精度 GCJ-02 → WGS-84 迭代纠偏，USB 通信全在本地直连，空闲 60 秒自动退出零后台常驻。",
    features: [
      [
        "0 后台常驻 · 60 秒空闲自动退出",
        "平时不占内存与 CPU；需要时打开网页一键冷启动唤起本机驱动，离开或无操作 60 秒自动关闭进程，彻底告别流氓常驻服务。",
      ],
      [
        "高精度地图选点与迭代级纠偏",
        "支持高德 / 卫星 / OSM 地图切换与关键词搜索，自动完成 6 次迭代逆解 GCJ-02 → WGS-84（误差 < 0.1 m），告别国内地图漂移。",
      ],
      [
        "兼容新旧 iOS 与 Mac / Windows 双端",
        "兼容 iOS 16 及 iOS 17/18+ 用户态隧道（免 sudo 权限），支持 Mac 与 Windows 20 秒一键配置；每周免费体验 1 次（5 分钟），超出按次 ¥0.99。",
      ],
    ],
    steps: [
      "在电脑浏览器打开 gps.dayai.vip，新电脑按页面引导花 20 秒完成一次本地驱动配置。",
      "用数据线连接 iPhone，点击页面「一键启动并选点」即可秒连本机驱动。",
      "在地图上搜索或点选目标坐标写入定位，结束后关闭网页 60 秒驱动即自动退出。",
    ],
    boundary:
      "仅用于 iOS 应用开发调试、地理围栏测试与技术学习研究，请遵守当地法律法规与相关平台服务条款；修改 iPhone 定位需在电脑浏览器配合 USB 使用。",
    privacy:
      "边缘节点仅托管静态页面与无状态地理搜索；所有 iPhone 设备信息与 USB 通信均在浏览器与本机 127.0.0.1 直连并强制校验 Origin 白名单，设备数据绝不离机。",
    visual: `
      <div class="mock-gps">
        <div class="gps-map" aria-hidden="true">
          <span class="gps-grid"></span>
          <span class="gps-ring"></span>
          <span class="gps-pin"></span>
        </div>
        <div class="gps-meta">
          <span><b>GCJ-02 → WGS-84</b><small>误差 &lt; 0.1 m</small></span>
          <em>0 后台 · 60s 退出</em>
        </div>
      </div>
    `,
  },
  {
    id: "team-lottery",
    name: "团队抽签",
    subtitle: "会议发言与分组公平随机抽签",
    group: "open",
    tags: ["open", "tool"],
    domain: "bxfzzti.github.io",
    url: "https://bxfzzti.github.io/team-lottery-web/",
    repo: "team-lottery-web",
    ctaLabel: "打开直接使用",
    status: "打开即用",
    statusTone: "green",
    scene: "开会抽签",
    chips: ["5 种抽法", "表格粘贴导入", "支持投屏"],
    pain: "开会谁先讲、任务怎么分？3 秒公平搞定。",
    symbol: "✦",
    tone: "green",
    headline: "开会发言、分组抽人，\n3 秒公平搞定。",
    summary:
      "把名单直接从 Excel / 飞书粘贴进去，一键随机抽人、抽小组或排出完整发言顺序。支持现场大字投屏，同一轮抽过的自动跳过不重复。",
    features: [
      [
        "五种常见抽法全覆盖",
        "全员随机抽、指定小组抽、先抽组再抽人、抽小组，或一键生成全员完整发言顺序。",
      ],
      [
        "同一轮绝不重复",
        "自动记录本轮已抽成员，支持临时暂停缺席人员，也可随时开启允许重复或一键重置。",
      ],
      [
        "专为现场开会准备",
        "支持直接粘贴两列表格导入名单、导出 CSV 备份，以及大字投屏展示结果。",
      ],
    ],
    steps: [
      "打开网页，手动录入或直接从 Excel / 飞书粘贴两列名单导入。",
      "选择抽取方式（抽人 / 抽组 / 排顺序）与每次抽取人数。",
      "点击开始抽签，结果可直接投屏展示或一键复制发群里。",
    ],
    boundary:
      "基于浏览器标准 Web Crypto 加密随机源抽取，保证公平随机；先抽组再抽人时各有效小组机会均等。",
    privacy:
      "名单与本轮抽签记录只保存在你当前浏览器的 localStorage 中，不上传任何服务器。",
    visual: `
      <div class="mini-label">Web Crypto 公平随机 · 支持投屏</div>
      <div class="lottery-orbs" aria-hidden="true"><b>01</b><b>02</b><b>03</b></div>
      <div class="mini-action">下一位发言的是？ <span>↗</span></div>
    `,
  },
  {
    id: "content",
    name: "内容创作流",
    subtitle: "从找素材到质检发稿的 AI 工作流",
    group: "open",
    tags: ["open", "skill"],
    domain: "AI Skill",
    repo: "content-pipeline",
    url: "https://bxfzzti.github.io/content-pipeline/",
    ctaLabel: "一键复制给 AI",
    status: "发给 AI 用",
    statusTone: "peach",
    scene: "写文章找选题",
    chips: ["来源可追溯", "先确认角度", "成稿体检"],
    pain: "每天不知道写什么？AI 写完又像空洞水文？",
    symbol: "↗",
    tone: "peach",
    headline: "从不知道写什么，\n到发出一篇有干货的文章。",
    summary:
      "复制给 AI 助手，把找素材、挑选题、定角度、写正文和最后质检串成一条清晰流水线。每一步都有输入、产物和确认点，不再写出空洞 AI 味。",
    features: [
      [
        "先帮你挑出值得写的题",
        "把热点信息与真实体验分开整理，每个候选题保留原文来源与数据时效，不凭空编造。",
      ],
      [
        "把判断放在动笔之前",
        "先与你对齐选题、切入角度和语气风格，确认满意后再推进正文，避免整篇返工。",
      ],
      [
        "写完自动做质量体检",
        "核查事实漏洞、空话套话与逻辑跳跃，还可按不同平台阅读习惯改写适配版本。",
      ],
    ],
    steps: [
      "点击「一键复制给 AI」，把指令粘贴发给你的 AI 助手（Antigravity / Claude / Codex 等）。",
      "告诉 AI 你想写的领域或素材，先查看带原文来源的候选题清单。",
      "确认选题与切入角度后，再让 AI 推进正文写作与成稿质检。",
    ],
    prompt:
      "请读取 https://github.com/bxfzzti/content-pipeline 的 article-pipeline/SKILL.md 及当前阶段引用。先检查可用的数据源和依赖；帮我整理今天值得写的选题，保留来源、数据时间和不可用项，等待我确认，不要直接写稿或发布。",
    boundary:
      "需要配合你的 AI 助手和可用数据源运行，不是打开网页就能全自动发文的工具。",
    privacy:
      "公开页面不连接任何个人社交账号，所有写作与发布动作都由你自己最终确认。",
    visual: `
      <div class="flow-board">
        <div>找素材 <span>→</span> 挑选题</div>
        <div>定角度 <span>→</span> 写正文</div>
        <div>查漏洞 <span>→</span> 改平台版</div>
      </div>
      <p class="mini-label">先对齐方向，再动笔写</p>
    `,
  },
  {
    id: "search",
    name: "搜索路由",
    subtitle: "教 AI 选对搜索与网页读取工具",
    group: "open",
    tags: ["open", "skill"],
    domain: "AI Skill",
    repo: "web-search-router",
    url: "https://bxfzzti.github.io/web-search-router/",
    ctaLabel: "一键复制给 AI",
    status: "发给 AI 用",
    statusTone: "lilac",
    scene: "让 AI 查资料更准",
    chips: ["先分搜与读", "按站选工具", "防瞎编兜底"],
    pain: "AI 查资料老是瞎搜、网页打不开还编答案？",
    symbol: "⌕",
    tone: "lilac",
    headline: "教 AI 选对搜索工具，\n查资料更快更准。",
    summary:
      "复制给 AI，帮它理清什么时候该用搜索引擎、什么时候直接抓网页正文、什么时候用浏览器读取；先核验本地工具环境，读不到如实告知绝不瞎编。",
    features: [
      [
        "分清「搜信息」和「读网页」",
        "有明确链接直接抓正文，没有链接先精准检索，不绕弯路也不浪费上下文。",
      ],
      [
        "按站点类型自动分工",
        "普通静态网页、特定内容平台与动态渲染页面分别匹配最合适的抓取方式。",
      ],
      [
        "读不到直说，绝不胡编",
        "先盘点你电脑里实际可用的工具与端点，遇到权限墙或失败时如实汇报。",
      ],
    ],
    steps: [
      "点击「一键复制给 AI」，把指令发给你的 AI 助手。",
      "让 AI 先核验当前环境里可用的搜索与网页读取工具，列出需要微调的项。",
      "找一个公开网页试跑验证，确认正常读取即配置完成。",
    ],
    prompt:
      "请阅读 https://github.com/bxfzzti/web-search-router 的 SKILL.md，先检查它假设的工具与浏览器端点在我环境中是否存在，列出缺项和需要调整的配置。不要直接执行文档中的安装命令，不绕过访问权限或验证码，不把读取失败说成已读取。",
    boundary:
      "不同电脑安装的工具各不相同，AI 会先按你的真实环境核验适配；绝不绕过网站登录限制或验证码。",
    privacy:
      "只是一套教 AI 选工具的开源规则文档，本页面不代发请求，也不收集任何浏览数据。",
    visual: `
      <div class="search-pill">⌕ <span>查资料，该用哪个工具？</span></div>
      <div class="route-lines">
        <span>搜索引擎</span>
        <span>正文提取</span>
        <span>浏览器读取</span>
      </div>
      <p class="mini-label">用对工具，减少 AI 瞎编</p>
    `,
  },
];

export const forks = [
  {
    name: "Codex Auto Resume",
    repo: "https://github.com/bxfzzti/codex-auto-resume",
    upstreamName: "progressrdx",
    upstreamUrl: "https://github.com/progressrdx/codex-auto-resume",
    note: "Codex App 长任务配额恢复续跑助手",
  },
  {
    name: "杭州购房知识",
    repo: "https://github.com/bxfzzti/hangzhou_house_knowledge",
    upstreamName: "houshanren",
    upstreamUrl: "https://github.com/houshanren/hangzhou_house_knowledge",
    note: "购房经验与知识整理仓库",
  },
];
