// User-first public tool & AI guide catalog for dayai.vip & bxfzzti.github.io.
// Written strictly from a visitor's point of view (what problem it solves & how to use it right now).

export const siteMeta = {
  brand: "dayai.vip",
  tagline: "顺手小工具",
  canonicalOrigin: "https://dayai.vip",
  githubProfile: "https://github.com/bxfzzti",
};

export const projects = [
  {
    id: "home-ledger",
    name: "房贷现金流计算器",
    group: "web",
    tags: ["web", "skill"],
    scene: "买房算月供和余钱",
    windowTitle: "房贷与买后余钱",
    url: "https://home.dayai.vip",
    repo: "home",
    ctaLabel: "去算房贷和余钱",
    status: "网页 + 小程序",
    statusTone: "blue",
    chips: ["不用注册", "数据只留你本地", "附 AI 深度规划"],
    pain: "首付多掏还是手里留钱？万一降薪扛不扛得住？",
    symbol: "⌂",
    tone: "blue",
    headline: "先算清每月还多少，\n再看买完后手里还剩多少底气。",
    summary:
      "填上房价、首付和收入，马上算出每月还多少、买完房扣掉税费装修还剩多少活钱、完全没收入能撑几个月。还没选好房也能按月供反向推算安全预算。",
    features: [
      [
        "没定房算预算，看中房做对比",
        "商业贷、公积金、组合贷和等额本息/等额本金实时切换，还能把几套候选房子放一起对比月供和利息。",
      ],
      [
        "算清买完手里还剩多少应急钱",
        "一次扣清首付、交易税费和装修家具预算，拖动你想留的「应急底线」，自动帮你反推最高安全首付。",
      ],
      [
        "提前演练降薪、养娃、涨利率",
        "按需勾选降薪、孩子教育、大额支出或利率上涨，直接画出未来 3 年现金流走势，提前避开资金紧张的月份。",
      ],
    ],
    steps: [
      "点右侧按钮打开网页，选「还没定房 · 算预算」或「已看中房子 · 测压力」。",
      "把页面里的示例数字换成你的真实房价、首付、利率和家庭收支。",
      "勾上你担心的风险场景看 3 年曲线，满意后可以直接转发给家人商量。",
    ],
    prompt:
      "请安装或加载「房贷现金流计算器」配套的 family-freedom-planner Skill：https://github.com/bxfzzti/home（技能路径：skills/family-freedom-planner）。请完整读取 SKILL.md，说明是否持久安装、是否可以执行脚本；复用我提供的已知信息，每轮最多补充三个关键项，帮我比较首付、买后现金、收入变化与生活目标，不直接套统一比例。",
    promptNote: "如果你正在做换房、多孩学费或 3–10 年家庭大额规划，可以把算好的数字发给你的 AI 助手接着深挖。",
    boundary:
      "测算结果完全基于你输入的条件算出，方便家庭讨论和做方案对比；实际贷款额度、利率和税费请以银行和当地最新政策为准。",
    privacy:
      "不用登录账号，也没有广告。你填的所有存款、收入和房价数字只留在你当前的浏览器或微信小程序里，绝不上传服务器。",
    visual: `
      <div class="mock-home">
        <div class="mini-label">每月还款 · 示例方案</div>
        <strong class="mini-number">8,327<small>元/月</small></strong>
        <div class="mini-stats">
          <span>买完手里余钱 <b>24.6 万</b></span>
          <span>没收入可撑 <b>14 个月</b></span>
        </div>
        <div class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
    `,
  },
  {
    id: "home-network",
    name: "家里网速慢 · 测速与调优",
    group: "web",
    tags: ["web", "skill"],
    scene: "查家里网速为什么慢",
    windowTitle: "测速与网络排查",
    url: "https://speedtest.dayai.vip",
    repo: "WiFidoctor",
    ctaLabel: "立即测一次网速",
    status: "网页即用 · 附 AI 调路由",
    statusTone: "teal",
    chips: ["免广告测速", "支持 6 大品牌路由", "不索要路由密码"],
    pain: "办了千兆宽带却跑不满、隔堵墙就卡顿掉线？",
    symbol: "◈",
    tone: "teal",
    headline: "3 秒测出网慢怪谁，\n再一步步把路由器调快。",
    summary:
      "先免费测一次上下行网速和延迟，立刻分清卡顿是宽带运营商的问题、买错了百兆网线，还是路由器穿墙设置没调好。还能跟着配套指引，针对小米、华硕、华为、TP-Link 等路由器逐项调快。",
    features: [
      [
        "告别盲目重启光猫和花冤枉钱",
        "先看测速和分段延迟，几分钟揪出 4 芯百兆扁平线、手机粘在慢速 2.4G、双频组网互抢等隐形坑。",
      ],
      [
        "30 秒本机体检，只看不乱改",
        "提供 Mac / Windows 纯只读检查脚本和手机扫码内网测速，自动标出是哪一段在拖后腿，绝不乱动你的系统设置。",
      ],
      [
        "照着你的路由器品牌一步步调",
        "覆盖小米/Redmi、华硕、TP-Link、华为/荣耀、中兴和 OpenWrt；每次只调 1 项、同位置复测，变快保留、变慢马上改回。",
      ],
    ],
    steps: [
      "点右侧按钮打开测速页，花 10 秒跑一次网速和延迟，看看系统给出的白话判断。",
      "如果想彻底把路由器调快，按页面提示跑一遍 30 秒只读体检，再复制下方指令发给你的 AI 助手。",
      "告诉 AI 你的路由器型号，照着它指的菜单项每次改 1 个设置并复测验收。",
    ],
    prompt:
      "请安装或读取 https://github.com/bxfzzti/WiFidoctor 的家庭网络排障与路由调优 Skill（入口为 skills/home-network-troubleshooter/SKILL.md）。请严格按照「只读证据定界 → 路由器参数单步调优 → 同条件复测验收」闭环，先定位瓶颈是在本机、网线、Wi-Fi 信道/Mesh 还是宽带与代理，再给对应品牌路由器的精确调整建议；绝不索要路由器密码，也不要在未确认光猫桥接和宽带账密前让我改 PPPoE。",
    promptNote: "测完网速后，把这段指令和你的路由器型号一起发给 AI，就能拿到一对一的路由器设置步骤。",
    boundary:
      "不强制绑定这个测速页，用中科大测速或 Speedtest 的截图同样适用；全程不会索要你的路由器密码，改前会提醒记下原设置避免断网。",
    privacy:
      "无账号、无 Cookie、无第三方广告统计；测速流量由你的浏览器直连公共测速节点，体检脚本只在你自己的电脑里本地只读运行。",
    visual: `
      <div class="net-hops">
        <div><span>电脑 → 书房路由器</span><b>0.5 ms</b></div>
        <div><span>书房 → 客厅主路由</span><b>4.4 ms</b></div>
        <div class="ok"><span>调优后实测 · 延迟稳</span><b>488 Mbps</b></div>
      </div>
      <p class="mini-label">先找准卡在哪一段，再对症调整</p>
    `,
  },
  {
    id: "resume",
    name: "一页纸简历",
    group: "web",
    tags: ["web", "skill"],
    scene: "工作 5 年+ 改简历",
    windowTitle: "一页纸简历诊断",
    url: "https://resume.dayai.vip",
    repo: "one-page-resume-editor-skill",
    ctaLabel: "上传简历做诊断",
    status: "网页即用 · 导出 PDF/Word",
    statusTone: "sand",
    chips: ["先挑硬伤再改写", "绝不瞎编数字", "手机电脑接力"],
    pain: "工作 5 年以上，简历越写越长、看半天抓不到重点？",
    symbol: "▤",
    tone: "sand",
    headline: "先把最致命的硬伤挑出来，\n再把真本事装进一页里。",
    summary:
      "专门为工作 5 年以上的求职者准备。上传简历后先做全面诊断，再照着你想投的岗位逐句精简改写——绝不篡改你的真实数据和职级，面试经得起深挖，改完直接导出高清 PDF 或可编辑 Word。",
    features: [
      [
        "先找毛病，不急着瞎套模板",
        "上来先指出简历里定位模糊、时间线松散、个人贡献说不清的关键硬伤，让你知道到底该改哪儿。",
      ],
      [
        "守住真实底线，不怕面试被问穿",
        "每一句改写都能对照原话核查，绝不凭空编造业绩数字，也不把团队一起干的事吹成你一个人主导。",
      ],
      [
        "手机电脑接着改，直接导出成品",
        "支持保存快照在手机和电脑间无缝接力，实时看着一页纸排版微调密度，导出打印级 PDF 和可编辑 Word。",
      ],
    ],
    steps: [
      "点右侧按钮打开网页，上传你现在的简历（上传前可先隐去姓名和手机号）。",
      "先看系统找出的核心问题，贴上目标岗位说明（JD）逐句确认改写建议。",
      "确认内容没问题后，实时微调一页排版并导出 PDF 或 Word 即可投递。",
    ],
    prompt:
      "请安装或加载 https://github.com/bxfzzti/one-page-resume-editor-skill 的一页纸简历 Skill，入口是根目录 SKILL.md。先说明是否持久安装。请先诊断我的简历，列出最重要的三个问题和待补信息，暂时不要重写；不要编造经历、数字或个人贡献。",
    promptNote: "习惯在自己的 AI 助手里改简历？也可以直接复制这份开源指令发给它。",
    boundary:
      "如果你的核心项目特别丰富、硬压成一页会砍掉关键亮点，系统会坦诚建议保留两页，绝不为了凑一页牺牲竞争力。",
    privacy:
      "上传前可以放心先删掉手机号、身份证或真实姓名；使用配套 AI 指令时，简历内容完全在你自己的 AI 工具里处理。",
    visual: `
      <div class="resume-paper">
        <b>一页装下核心经历</b>
        <span>先诊断硬伤 · 导出 PDF / Word</span>
        <hr>
        <h4>真正拿得出手的成果</h4>
        <p class="skeleton"></p>
        <p class="skeleton short"></p>
        <h4>贴合目标岗位的亮点</h4>
        <p class="skeleton"></p>
        <p class="skeleton short"></p>
      </div>
    `,
  },
  {
    id: "team-lottery",
    name: "团队抽签",
    group: "web",
    tags: ["web"],
    scene: "开会随机抽人分组",
    windowTitle: "会议抽签 · 支持投屏",
    url: "https://bxfzzti.github.io/team-lottery-web/",
    repo: "team-lottery-web",
    ctaLabel: "打开开始抽签",
    status: "网页直接用",
    statusTone: "green",
    chips: ["表格直接粘贴名单", "同轮不重复", "大字投屏"],
    pain: "开会谁先发言、任务怎么分？3 秒公平搞定。",
    symbol: "✦",
    tone: "green",
    headline: "开会发言、小组抽人，\n粘贴名单 3 秒公平搞定。",
    summary:
      "直接从 Excel 或飞书把名单粘进去，就能随机抽单人、抽小组、先抽组再抽人，或者一口气排出全员发言顺序。同一轮抽过的人自动跳过不重复，现场还能直接切大字投屏。",
    features: [
      [
        "开会常见抽法全都有",
        "全员随机抽、指定某组抽、先抽小组再抽人，或者一键排出所有人的完整发言顺序。",
      ],
      [
        "同一轮绝不重复点到同一个人",
        "自动记住已经抽过谁，有人当天请假可以临时勾选跳过，随时也能一键重新开始。",
      ],
      [
        "直接从表格粘名单，现场就能投屏",
        "不用一个一个敲名字，复制两列表格直接导入，抽完支持大字全屏展示或一键复制发群里。",
      ],
    ],
    steps: [
      "点右侧按钮打开网页，手动输入或直接从 Excel / 飞书粘贴两列人员名单。",
      "选好这次要怎么抽（抽人 / 抽组 / 排顺序）和每次抽几个。",
      "点开始抽签，结果可以直接投屏给全员看，或者一键复制发工作群。",
    ],
    boundary:
      "使用浏览器原生加密随机算法抽取，保证每个人被抽到的概率公平一致；先抽组再抽人时，每个有效小组中签机会均等。",
    privacy:
      "名单和抽签记录只存在你当前浏览器的本地存储里，不会上传到任何服务器，清理浏览器数据即清空。",
    visual: `
      <div class="mini-label">公平随机 · 现场大字投屏</div>
      <div class="lottery-orbs" aria-hidden="true"><b>01</b><b>02</b><b>03</b></div>
      <div class="mini-action">下一位发言的是？ <span>↗</span></div>
    `,
  },
  {
    id: "landesk",
    name: "局域网远程控 Mac（LanDesk）",
    group: "desktop",
    tags: ["desktop"],
    scene: "用电脑远程控另一台 Mac",
    windowTitle: "Mac 局域网远程桌面",
    url: "https://desk.dayai.vip",
    repo: "LanDesk",
    ctaLabel: "免费下载使用",
    status: "Mac / Win 免费",
    statusTone: "indigo",
    chips: ["完全免费不登录", "60 帧不拖影", "Win 仅 1.1 MB 单文件"],
    pain: "在家用另一台 Mac 或 Windows 连 Mac，不想再忍卡顿和会员收费？",
    symbol: "⌘",
    tone: "indigo",
    headline: "在家里连另一台 Mac，\n丝滑得就像坐在它面前。",
    summary:
      "连着同一个 Wi-Fi 就能直接加密控制另一台 Mac，不用注册账号、没有广告、不收会员费。画面 60 帧流畅不发糊、系统声音实时传过来、文件拖进窗口就能互传；Windows 也能用 1.1 MB 绿色单文件直接连 Mac。",
    features: [
      [
        "流畅不卡顿，老电脑也扛得住",
        "局域网点对点直连不绕外网服务器，延迟低至 5 毫秒以内，10 年前的老款 Intel Mac 和普通 Windows 笔记本都能满帧流畅控制。",
      ],
      [
        "Mac 和 Windows 都能当遥控端",
        "用 Mac 连支持原生触摸板双指滑动与缩放；用 Windows 只需 1.1 MB 单文件免安装，默认帮把 Ctrl 对应好 Mac 的 Command 键，复制粘贴顺手不别扭。",
      ],
      [
        "像隔空投送一样弹窗同意，全程加密",
        "新设备连接时，被控 Mac 弹窗选「允许一次 / 始终信任 / 拒绝」，或者输 6 位配对码直连，画面、声音和拖拽文件全程在局域网内加密。",
      ],
    ],
    steps: [
      "点右侧按钮去官网，下载 Mac 双端安装包（或 Windows 1.1 MB 绿色单文件客户端）。",
      "在被控的 Mac 上打开 Host，按首次弹窗引导勾选「屏幕录制」和「辅助功能」两项权限。",
      "在另一台 Mac 或 Windows 打开主控端，自动扫出局域网里的 Mac，弹窗点同意即可秒连。",
    ],
    boundary:
      "主打同一个 Wi-Fi / 局域网里的超低延迟控制（如果跨外网使用，可配合 Tailscale 输入内网 IP 直连）。首次在 Mac 打开若系统提示未公证，双击镜像里的「首次打开修复」即可。",
    privacy:
      "零账号登录、零广告、不经过任何第三方云端中转；所有屏幕画面、键鼠操作、剪贴板和文件只在你家局域网内加密直传。",
    visual: `
      <div class="mock-desk">
        <div class="desk-top">
          <span class="desk-pill ok"><i></i>局域网加密直连中</span>
          <span class="desk-metric">延迟 3.8 ms</span>
        </div>
        <div class="desk-stage">
          <div class="desk-screen">
            <div class="desk-mini-bar"><span>书房的 Mac · 自适应高清屏</span><b>清凉省电</b></div>
            <div class="desk-cards">
              <div><small>画面帧率</small><strong>60 帧流畅不卡</strong></div>
              <div><small>声音与文件</small><strong>实时声音 · 拖拽互传</strong></div>
            </div>
          </div>
        </div>
        <div class="desk-foot">
          <span>Mac 控 Mac</span>
          <span>Windows 1.1 MB 直连</span>
          <span>免登录免费</span>
        </div>
      </div>
    `,
  },
  {
    id: "ios-gps",
    name: "iPhone 定位调试（iOS GPS）",
    group: "desktop",
    tags: ["desktop"],
    scene: "给 iPhone 调试定位",
    windowTitle: "iPhone 定位地图",
    url: "https://gps.dayai.vip",
    ctaLabel: "打开定位工作台",
    status: "0 后台 · 用完即退",
    statusTone: "rose",
    chips: ["60 秒空闲自动退出", "国内地图不偏移", "每周免费试 1 次"],
    pain: "需要给 iPhone 调试定位，又讨厌安装臃肿且后台偷跑的流氓助手？",
    symbol: "◎",
    tone: "rose",
    headline: "电脑浏览器地图点一下，\n就能调试 iPhone 定位。",
    summary:
      "打开网页搜地址或直接点选位置，自动做好国内地图精准纠偏，通过数据线把位置写进 iPhone。平时完全不占内存和电量，关掉网页 60 秒后本地驱动自动彻底退出，支持 Mac 和 Windows。",
    features: [
      [
        "绝不偷跑后台，用完 60 秒自动关",
        "告别关不掉的流氓驻留软件：需要时网页点一下立刻唤起，离开页面或 60 秒没操作就自动关闭进程，平时零占用。",
      ],
      [
        "高德 / 卫星图随手选点，位置不飘移",
        "支持中文搜地名和多种地图图层切换，系统自动完成高精度国内坐标纠偏（误差小于 0.1 米），点哪儿就是哪儿。",
      ],
      [
        "新旧 iPhone 和 Mac / Win 都兼容",
        "iOS 16 和 iOS 17 / 18+ 均可使用，新电脑首次花 20 秒配好驱动即可长期用；每周免费体验 1 次（5 分钟），超出按次 ¥0.99。",
      ],
    ],
    steps: [
      "在电脑浏览器点右侧按钮打开工作台，新电脑按页面提示花 20 秒完成首次驱动配置。",
      "用数据线把 iPhone 连上电脑，点击页面上的「立即启动并选点」。",
      "在地图上搜索或点选目标位置即可写入，用完直接关网页，60 秒后驱动自动退出。",
    ],
    boundary:
      "仅限 iOS 应用开发调试、地理围栏测试和技术学习使用，请遵守当地法律法规与相关平台规则；修改 iPhone 定位需要在电脑端连接数据线操作。",
    privacy:
      "网页只负责显示地图和搜地名；你的 iPhone 设备信息和定位写入完全在你自己电脑与手机的 USB 数据线之间本地完成，绝不上传云端。",
    visual: `
      <div class="mock-gps">
        <div class="gps-map" aria-hidden="true">
          <span class="gps-ring"></span>
          <span class="gps-pin"></span>
        </div>
        <div class="gps-meta">
          <span><b>自动纠偏不漂移</b><small>定位误差 &lt; 0.1 米</small></span>
          <em>60 秒自动关闭</em>
        </div>
      </div>
    `,
  },
  {
    id: "content",
    name: "写文章防 AI 水文（内容创作流）",
    group: "ai",
    tags: ["ai", "skill"],
    scene: "让 AI 帮你找选题写文章",
    windowTitle: "写作与选题流程",
    url: "https://bxfzzti.github.io/content-pipeline/",
    repo: "content-pipeline",
    ctaLabel: "一键复制给 AI",
    status: "发给 AI 直接用",
    statusTone: "peach",
    chips: ["先找带出处的题", "动笔前先对角度", "写完自动体检"],
    pain: "每天不知道写什么？或者让 AI 写完总是一股空洞水文味？",
    symbol: "↗",
    tone: "peach",
    headline: "从不知道写什么，\n到发出一篇有干货的文章。",
    summary:
      "点一下「一键复制给 AI」发给你的 AI 助手，它会把找素材、挑选题、定切入角度、写正文和最后查漏洞串成一条线——每一步都保留来源并先等你确认，不再写出空话套话。",
    features: [
      [
        "先帮你挑出真正值得写的题",
        "把热点新闻和个人真实体验分开整理，每个候选题都附上原文出处和时间，不凭空胡编热点。",
      ],
      [
        "动笔前先对齐角度，避免整篇返工",
        "写正文之前先跟你商量好写什么、从哪个视角切入、用什么语气，你点头满意了再动笔。",
      ],
      [
        "写完自动做质量体检",
        "成稿后自动查有没有事实漏洞、空洞套话和逻辑跳跃，还能按不同平台习惯改写成对应版本。",
      ],
    ],
    steps: [
      "点右侧「一键复制」，直接粘贴发给你的 AI 助手（Antigravity / Claude / Codex / Cursor）。",
      "告诉 AI 你想写的方向或手头素材，先让它给你列几个带原文出处的候选题。",
      "选定你满意的选题和角度后，再让 AI 一步步写出正文并做完体检。",
    ],
    prompt:
      "请读取 https://github.com/bxfzzti/content-pipeline 的 article-pipeline/SKILL.md 及当前阶段引用。先检查可用的数据源和依赖；帮我整理今天值得写的选题，保留来源、数据时间和不可用项，等待我确认，不要直接写稿或发布。",
    boundary:
      "需要配合你的 AI 助手和可用素材来源一起用，不是点开网页就全自动替你发文的工具。",
    privacy:
      "本页面不绑定任何社交平台账号，所有选题、成稿和最终发布都由你自己确认把关。",
    visual: `
      <div class="flow-board">
        <div>找素材 <span>→</span> 挑选题</div>
        <div>定角度 <span>→</span> 写正文</div>
        <div>查漏洞 <span>→</span> 改平台版</div>
      </div>
      <p class="mini-label">每一步先让你确认，再往下写</p>
    `,
  },
  {
    id: "search",
    name: "让 AI 查资料少瞎编（搜索路由）",
    group: "ai",
    tags: ["ai", "skill"],
    scene: "让 AI 查资料更准",
    windowTitle: "AI 查资料策略",
    url: "https://bxfzzti.github.io/web-search-router/",
    repo: "web-search-router",
    ctaLabel: "一键复制给 AI",
    status: "发给 AI 直接用",
    statusTone: "lilac",
    chips: ["先盘点本机工具", "分清搜与读", "读不到绝不瞎编"],
    pain: "AI 查资料老是瞎搜一通、网页打不开还装懂胡编？",
    symbol: "⌕",
    tone: "lilac",
    headline: "教你的 AI 选对查资料方式，\n少走弯路、更少瞎编。",
    summary:
      "复制给你的 AI 助手，帮它理清什么时候该去搜索、什么时候直接抓网页正文、什么时候该开浏览器看动态页面；而且会先核对你的电脑装了哪些工具，读不到就直说绝不硬编。",
    features: [
      [
        "分清「搜信息」和「读网页」",
        "你给了网址就直接抓正文，没给网址先精准检索，不白费轮次也不乱抓无关页面。",
      ],
      [
        "不同网站交给最合适的工具去读",
        "普通文章、特定社区页面和需要加载渲染的动态网站自动匹配对应方式，大幅减少读取失败。",
      ],
      [
        "先查环境，读不到如实告诉你",
        "上来先检查你电脑里实际有哪些可用工具；遇到需要登录或打不开的网页会坦白说明，绝不把没读到装成已读。",
      ],
    ],
    steps: [
      "点右侧「一键复制」，把这段话发给你的 AI 助手。",
      "让 AI 先扫描你当前电脑里有哪些搜索和读网页的工具，标出需要微调的项。",
      "随手丢一个公开网页让它试读一次，能顺利抓出正文就配置好了。",
    ],
    prompt:
      "请阅读 https://github.com/bxfzzti/web-search-router 的 SKILL.md，先检查它假设的工具与浏览器端点在我环境中是否存在，列出缺项和需要调整的配置。不要直接执行文档中的安装命令，不绕过访问权限或验证码，不把读取失败说成已读取。",
    boundary:
      "不同电脑装的工具不同，AI 会按你的真实环境先检查适配；只读取正常可访问页面，绝不绕过网站登录限制或验证码。",
    privacy:
      "只是一份教 AI 选对查资料工具的开源规则文档，本页面不代发任何网络请求，也不收集你的搜索记录。",
    visual: `
      <div class="search-pill">⌕ <span>查这条资料，该怎么读？</span></div>
      <div class="route-lines">
        <span>先搜线索</span>
        <span>直接抓正文</span>
        <span>开浏览器看</span>
      </div>
      <p class="mini-label">读不到就直说，不再装懂瞎编</p>
    `,
  },
];

export const forks = [
  {
    name: "Codex Auto Resume",
    repo: "https://github.com/bxfzzti/codex-auto-resume",
    upstreamName: "progressrdx",
    upstreamUrl: "https://github.com/progressrdx/codex-auto-resume",
    note: "Codex 长任务配额恢复续跑工具",
  },
  {
    name: "杭州购房知识",
    repo: "https://github.com/bxfzzti/hangzhou_house_knowledge",
    upstreamName: "houshanren",
    upstreamUrl: "https://github.com/houshanren/hangzhou_house_knowledge",
    note: "购房经验与流程整理",
  },
];
