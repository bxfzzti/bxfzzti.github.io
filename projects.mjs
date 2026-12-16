// Apple-storefront-style user-first product catalog for dayai.vip & bxfzzti.github.io.
// Equal-stature showcase: all 8 products appear in the top horizontal carousel AND in the 2x4 grid below.

export const siteMeta = {
  brand: "dayai.vip",
  canonicalOrigin: "https://dayai.vip",
  githubProfile: "https://github.com/bxfzzti",
  // Fill in after creating your Google AdSense account (e.g. "pub-1234567890123456")
  // to activate /ads.txt and <meta name="google-adsense-account"> automatically.
  adsensePubId: "pub-1083831011008855",
};

export const projects = [
  {
    id: "landesk",
    name: "LanDesk",
    navLabel: "LanDesk",
    kicker: "局域网远程控 Mac",
    category: "desktop",
    theme: "dark",
    stageClass: "stage-landesk",
    url: "https://desk.dayai.vip",
    repo: "LanDesk",
    ctaLabel: "免费下载",
    heroSub: "在家远程控另一台 Mac，丝滑得像坐它面前。",
    cardIntro:
      "同一 Wi-Fi 下加密直连控制另一台 Mac，60 帧流畅不拖影、声音同步、拖拽互传文件。Mac 和 Windows（仅 1.1 MB 单文件免安装）都能免费连，零登录零广告。",
    heroNote: "Mac & Windows 免费直连 · 60 帧不拖影 · 局域网加密",
    headline: "在家连另一台 Mac，\n丝滑得像坐在它面前。",
    summary:
      "连着同一个 Wi-Fi 就能直接加密控制另一台 Mac，不用注册账号、没有广告、不收会员费。画面 60 帧流畅不发糊、系统声音同步传过来、拖文件就能互传；Windows 也能用 1.1 MB 单文件直接连 Mac。",
    specs: [
      ["< 5 ms", "局域网超低延迟"],
      ["60 fps", "流畅硬解不拖影"],
      ["1.1 MB", "Windows 免装单文件"],
      ["0 登录", "免费无广告直连"],
    ],
    features: [
      [
        "流畅不卡顿，老电脑也扛得住。",
        "局域网点对点直连不绕外网服务器，10 年前的老款 Intel Mac 和普通 Windows 笔记本都能满帧清凉运行。",
      ],
      [
        "Mac 和 Windows 都能当遥控端。",
        "Mac 主控保留原生触摸板双指滑动与缩放；Windows 仅 1.1 MB 绿色单文件，默认帮你把 Ctrl 对应好 Mac 的 Command 键。",
      ],
      [
        "像隔空投送一样弹窗同意，全程加密。",
        "新设备连接时在被控 Mac 弹窗选「允许一次 / 始终信任 / 拒绝」，或输 6 位配对码直连，画面声音与文件全程加密。",
      ],
    ],
    steps: [
      "点「免费下载」打开官网，下载 Mac 双端安装包，或 Windows 1.1 MB 绿色单文件客户端。",
      "在被控 Mac 打开 LanDeskHost，按首次引导勾选「屏幕录制」和「辅助功能」两项系统权限。",
      "在另一台 Mac 或 Windows 打开主控端，局域网自动发现主机，弹窗点同意即可秒连。",
    ],
    boundary:
      "专为同一个 Wi-Fi / 局域网低延迟直连打造（跨网段可搭配 Tailscale 输入内网 IP 直连）。首次在 Mac 打开若提示未公证，双击镜像内的「首次打开修复」即可。",
    privacy:
      "零账号登录、零广告、不经任何第三方服务器中转；所有画面、声音、剪贴板和拖拽文件均在你的局域网内端到端加密传输。",
    artwork: `
      <div class="art-landesk" aria-hidden="true">
        <div class="ld-scene">
          <div class="ld-imac">
            <div class="ld-bezel">
              <div class="ld-screen">
                <div class="ld-menubar">
                  <span class="ld-dot-green"></span>
                  <span>书房 Mac · 1:1 高清屏</span>
                  <em>3.8 ms · 60 fps</em>
                </div>
                <div class="ld-desktop-grid">
                  <div class="ld-card-lg">
                    <span class="ld-kicker">局域网加密直连</span>
                    <strong>画面与声音同步直出</strong>
                    <div class="ld-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                  </div>
                  <div class="ld-card-sm">
                    <small>实时同步</small>
                    <b>48 kHz 声音</b>
                    <span>拖拽互传文件</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="ld-chin"></div>
            <div class="ld-stand"></div>
          </div>
          <div class="ld-laptop">
            <div class="ld-lid">
              <div class="ld-lscreen">
                <div class="ld-lbar"><span>Mac / Win 主控</span><b>已连接</b></div>
                <div class="ld-lbody">
                  <div class="ld-pill-chip">⌘ 触摸板手势</div>
                  <div class="ld-pill-chip">Ctrl ↔ ⌘ 键位</div>
                  <div class="ld-pill-chip">Win 1.1 MB 单文件</div>
                </div>
              </div>
            </div>
            <div class="ld-base"></div>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: "home-ledger",
    name: "房贷现金流",
    navLabel: "房贷现金流",
    kicker: "买房底气测算 · 算月供和余钱",
    category: "web",
    theme: "light",
    stageClass: "stage-home",
    url: "https://home.dayai.vip",
    repo: "home",
    ctaLabel: "立即算一算",
    heroSub: "算清每月还多少，更算清买房后的底气。",
    cardIntro:
      "支持商贷、公积金、组合贷与反向算预算，一次扣清首付税费和装修，算出买完还剩多少应急现金，并画出降薪、养娃、涨利率 36 个月压力曲线。",
    heroNote: "网页版 + 微信小程序 · 买完手里余钱 · 3 年压力曲线",
    headline: "先算清每月还多少，\n再看买完后手里还剩多少底气。",
    summary:
      "填上房价、首付和收入，马上算出每月还多少、买完房扣掉税费装修还剩多少活钱、完全没收入能撑几个月。还没选好房也能按月供反向推算安全预算。",
    specs: [
      ["反向预算", "按月供反推安全总价"],
      ["买后余钱", "税费装修一次扣清"],
      ["36 个月", "降薪养娃压力曲线"],
      ["双端同步", "网页版 + 微信小程序"],
    ],
    features: [
      [
        "没定房算预算，看中房做对比。",
        "商业贷、公积金、组合贷和等额本息/等额本金实时切换，还能把几套候选房子放一起对比月供和利息。",
      ],
      [
        "算清买完手里还剩多少应急钱。",
        "一次扣清首付、交易税费和装修家具预算，拖动你想留的「应急底线」，自动帮你反推最高安全首付。",
      ],
      [
        "提前演练降薪、养娃、涨利率。",
        "按需勾选降薪、孩子教育、大额支出或利率上涨，直接画出未来 3 年现金流走势，提前避开资金紧张的月份。",
      ],
    ],
    steps: [
      "点「立即算一算」打开网页，选「还没定房 · 算预算」或「已看中房子 · 测压力」。",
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
    artwork: `
      <div class="art-home" aria-hidden="true">
        <div class="hm-device">
          <div class="hm-metrics">
            <div class="hm-main-num">
              <small>首月还款（组合贷示例）</small>
              <strong>¥8,327<span>/月</span></strong>
            </div>
            <div class="hm-sub-nums">
              <div><small>买完余钱</small><b>24.6 万</b></div>
              <div><small>无收入可撑</small><b class="ok">14 个月</b></div>
            </div>
          </div>
          <div class="hm-chart">
            <div class="hm-chart-head">
              <span>未来 36 个月现金流走势</span>
              <em>高于应急底线</em>
            </div>
            <svg viewBox="0 0 420 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="hmArea" x1="0" y1="0" x2="0" y2="84" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0071e3" stop-opacity="0.22"/>
                  <stop offset="100%" stop-color="#0071e3" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <line x1="0" y1="68" x2="420" y2="68" stroke="#d2d2d7" stroke-dasharray="4 4"/>
              <path d="M0 48 C 46 44, 78 32, 128 36 C 176 40, 212 56, 258 49 C 312 40, 360 18, 420 12 L 420 84 L 0 84 Z" fill="url(#hmArea)"/>
              <path d="M0 48 C 46 44, 78 32, 128 36 C 176 40, 212 56, 258 49 C 312 40, 360 18, 420 12" stroke="#0071e3" stroke-width="3" stroke-linecap="round"/>
              <circle cx="258" cy="49" r="4.5" fill="#ffffff" stroke="#0071e3" stroke-width="2.5"/>
              <circle cx="420" cy="12" r="4.5" fill="#0071e3"/>
            </svg>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: "resume",
    name: "一页纸简历",
    navLabel: "一页纸简历",
    kicker: "工作 5 年+ 改简历",
    category: "web",
    theme: "light",
    stageClass: "stage-resume",
    url: "https://resume.dayai.vip",
    repo: "one-page-resume-editor-skill",
    ctaLabel: "上传诊断",
    heroSub: "工作 5 年以上，把真本事装进漂亮的一页里。",
    cardIntro:
      "上传简历先挑出最容易被刷掉的硬伤，再结合目标岗位逐句精简改写——绝不编造数字和职级，手机电脑无缝接力，直接导出矢量 PDF 与 Word。",
    heroNote: "先挑硬伤再改写 · 绝不瞎编经历 · 导出 PDF / Word",
    headline: "先把最致命的硬伤挑出来，\n再把真本事装进一页里。",
    summary:
      "专门为工作 5 年以上的求职者准备。上传简历后先做全面诊断，再照着你想投的岗位逐句精简改写——绝不篡改你的真实数据和职级，面试经得起深挖，改完直接导出高清 PDF 或可编辑 Word。",
    specs: [
      ["先挑硬伤", "不急着套模板重写"],
      ["守住真实", "绝不瞎编数字职级"],
      ["双端接力", "手机电脑无缝接着改"],
      ["直接投递", "矢量 PDF & Word"],
    ],
    features: [
      [
        "先找毛病，不急着瞎套模板。",
        "上来先指出简历里定位模糊、时间线松散、个人贡献说不清的关键硬伤，让你知道到底该改哪儿。",
      ],
      [
        "守住真实底线，不怕面试被问穿。",
        "每一句改写都能对照原话核查，绝不凭空编造业绩数字，也不把团队一起干的事吹成你一个人主导。",
      ],
      [
        "手机电脑接着改，直接导出成品。",
        "支持保存快照在手机和电脑间无缝接力，实时看着一页纸排版微调密度，导出打印级 PDF 和可编辑 Word。",
      ],
    ],
    steps: [
      "点「上传诊断」打开网页，上传你现在的简历（上传前可先隐去姓名和手机号）。",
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
    artwork: `
      <div class="art-resume" aria-hidden="true">
        <div class="rs-sheet">
          <div class="rs-head">
            <div>
              <strong>核心经历 · A4 一页版</strong>
              <span>事实核验通过 · 重点清晰</span>
            </div>
            <em class="rs-badge">PDF / Word</em>
          </div>
          <div class="rs-line"></div>
          <div class="rs-sec">
            <b>核心成果与个人贡献</b>
            <i class="w92"></i>
            <i class="w78"></i>
          </div>
          <div class="rs-sec">
            <b>目标岗位精准匹配</b>
            <i class="w86"></i>
            <i class="w64"></i>
          </div>
          <div class="rs-foot">
            <span>✓ 不改真实数字</span>
            <span>✓ 重点一眼看见</span>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: "home-network",
    name: "WiFidoctor",
    navLabel: "网络测速",
    kicker: "家里网速慢 · 测速调路由",
    category: "web",
    theme: "dark",
    stageClass: "stage-wifi",
    url: "https://speedtest.dayai.vip",
    repo: "WiFidoctor",
    ctaLabel: "立即测网速",
    heroSub: "3 秒测出网慢怪谁，再一步步把路由器调快。",
    cardIntro:
      "免广告直连测速，立刻分清卡顿是宽带、网线还是 Wi-Fi 穿墙问题；附 30 秒纯只读本机体检和小米/华硕/华为/TP-Link 等 6 大品牌路由器调优步骤。",
    heroNote: "免广告测速 · 30 秒本机体检 · 6 大品牌路由调法",
    headline: "3 秒测出网慢怪谁，\n再一步步把路由器调快。",
    summary:
      "先免费测一次上下行网速和延迟，立刻分清卡顿是宽带运营商的问题、买错了百兆网线，还是路由器穿墙设置没调好。还能跟着配套指引，针对小米、华硕、华为、TP-Link 等路由器逐项调快。",
    specs: [
      ["3 秒定界", "宽带还是 Wi-Fi 一眼分清"],
      ["纯只读体检", "不乱改任何本机设置"],
      ["6 大品牌", "小米/华硕/华为/TP 等"],
      ["0 密码", "绝不索要路由器密码"],
    ],
    features: [
      [
        "告别盲目重启光猫和花冤枉钱。",
        "先看测速和分段延迟，几分钟揪出 4 芯百兆扁平线、手机粘在慢速 2.4G、双频组网互抢等隐形坑。",
      ],
      [
        "30 秒本机体检，只看不乱改。",
        "提供 Mac / Windows 纯只读检查脚本和手机扫码内网测速，自动标出是哪一段在拖后腿。",
      ],
      [
        "照着你的路由器品牌一步步调。",
        "覆盖小米/Redmi、华硕、TP-Link、华为/荣耀、中兴和 OpenWrt；每次只调 1 项、同位置复测。",
      ],
    ],
    steps: [
      "点「立即测网速」打开测速页，花 10 秒跑一次网速和延迟，看看系统给出的白话判断。",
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
    artwork: `
      <div class="art-wifi" aria-hidden="true">
        <div class="wf-gauge">
          <svg viewBox="0 0 240 132" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="wfGrad" x1="20" y1="115" x2="220" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#2997ff"/>
                <stop offset="55%" stop-color="#30d158"/>
                <stop offset="100%" stop-color="#64d2ff"/>
              </linearGradient>
            </defs>
            <path d="M 28 114 A 92 92 0 0 1 212 114" stroke="rgba(255,255,255,0.12)" stroke-width="11" stroke-linecap="round"/>
            <path d="M 28 114 A 92 92 0 0 1 196 62" stroke="url(#wfGrad)" stroke-width="11" stroke-linecap="round"/>
            <circle cx="196" cy="62" r="6" fill="#ffffff"/>
          </svg>
          <div class="wf-readout">
            <strong>488</strong>
            <span>Mbps · 调优实测</span>
          </div>
        </div>
        <div class="wf-hops">
          <div><span>本机 → 书房</span><b>0.5 ms</b></div>
          <div><span>书房 → 主路由</span><b>4.4 ms</b></div>
          <div class="ok"><span>抖动稳定</span><b>2 ms</b></div>
        </div>
      </div>
    `,
  },
  {
    id: "ios-gps",
    name: "iOS GPS",
    navLabel: "iPhone 定位",
    kicker: "iPhone 定位调试",
    category: "desktop",
    theme: "dark",
    stageClass: "stage-gps",
    url: "https://gps.dayai.vip",
    ctaLabel: "打开工作台",
    heroSub: "电脑地图点一下，调试 iPhone 全球定位。",
    cardIntro:
      "在浏览器搜地址或点地图即可写入 iPhone 位置，自动做好国内高精度防偏移纠偏。用完关网页 60 秒驱动自动彻底退出，零后台偷跑，支持 Mac / Win。",
    heroNote: "0 后台常驻 · 60 秒自动关闭 · 每周免费试 1 次",
    headline: "电脑浏览器地图点一下，\n就能调试 iPhone 定位。",
    summary:
      "打开网页搜地址或直接点选位置，自动做好国内地图精准纠偏，通过数据线把位置写进 iPhone。平时完全不占内存和电量，关掉网页 60 秒后本地驱动自动彻底退出，支持 Mac 和 Windows。",
    specs: [
      ["0 后台", "用完 60 秒自动退出"],
      ["< 0.1 米", "国内地图精准防偏移"],
      ["Mac & Win", "兼容 iOS 16–18+"],
      ["免费体验", "每周 1 次 · 超出 ¥0.99"],
    ],
    features: [
      [
        "绝不偷跑后台，用完 60 秒自动关。",
        "告别关不掉的流氓驻留软件：需要时网页点一下立刻唤起，离开页面或 60 秒没操作就自动关闭进程。",
      ],
      [
        "高德 / 卫星图随手选点，位置不飘移。",
        "支持中文搜地名和多种地图图层切换，系统自动完成高精度国内坐标纠偏（误差小于 0.1 米）。",
      ],
      [
        "新旧 iPhone 和 Mac / Win 都兼容。",
        "iOS 16 和 iOS 17 / 18+ 均可使用，新电脑首次花 20 秒配好驱动即可长期用；每周免费体验 1 次（5 分钟），超出按次 ¥0.99。",
      ],
    ],
    steps: [
      "在电脑浏览器点「打开工作台」，新电脑按页面提示花 20 秒完成首次驱动配置。",
      "用数据线把 iPhone 连上电脑，点击页面上的「立即启动并选点」。",
      "在地图上搜索或点选目标位置即可写入，用完直接关网页，60 秒后驱动自动退出。",
    ],
    boundary:
      "仅限 iOS 应用开发调试、地理围栏测试和技术学习使用，请遵守当地法律法规与相关平台规则；修改 iPhone 定位需要在电脑端连接数据线操作。",
    privacy:
      "网页只负责显示地图和搜地名；你的 iPhone 设备信息和定位写入完全在你自己电脑与手机的 USB 数据线之间本地完成，绝不上传云端。",
    artwork: `
      <div class="art-gps" aria-hidden="true">
        <div class="gp-phone">
          <div class="gp-island"></div>
          <div class="gp-map">
            <span class="gp-pulse"></span>
            <span class="gp-ring"></span>
            <span class="gp-dot"></span>
          </div>
          <div class="gp-hud">
            <b>精准防偏移 · &lt; 0.1 米</b>
            <span>60 秒空闲自动退出</span>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: "team-lottery",
    name: "团队抽签",
    navLabel: "团队抽签",
    kicker: "开会随机抽人分组",
    category: "web",
    theme: "light",
    stageClass: "stage-lottery",
    url: "https://draw.dayai.vip",
    repo: "team-lottery-web",
    ctaLabel: "开始抽签",
    heroSub: "开会发言、小组抽人，3 秒公平搞定。",
    cardIntro:
      "直接从 Excel 或飞书粘贴名单就能抽单人、抽小组或排全员发言顺序。同一轮自动跳过已抽过的人，有人请假随时暂停，支持现场大字投屏。",
    heroNote: "粘贴表格直接抽 · 同轮绝不重复 · 现场大字投屏",
    headline: "开会发言、小组抽人，\n粘贴名单 3 秒公平搞定。",
    summary:
      "直接从 Excel 或飞书把名单粘进去，就能随机抽单人、抽小组、先抽组再抽人，或者一口气排出全员发言顺序。同一轮抽过的人自动跳过不重复，现场还能直接切大字投屏。",
    specs: [
      ["5 种抽法", "抽人/抽组/排全序"],
      ["绝不重复", "自动跳过已抽成员"],
      ["表格粘贴", "Excel / 飞书秒导入"],
      ["大字投屏", "开会现场清晰展示"],
    ],
    features: [
      [
        "开会常见抽法全都有。",
        "全员随机抽、指定某组抽、先抽小组再抽人，或者一键排出所有人的完整发言顺序。",
      ],
      [
        "同一轮绝不重复点到同一个人。",
        "自动记住已经抽过谁，有人当天请假可以临时勾选跳过，随时也能一键重新开始。",
      ],
      [
        "直接从表格粘名单，现场就能投屏。",
        "不用一个一个敲名字，复制两列表格直接导入，抽完支持大字全屏展示或一键复制发群里。",
      ],
    ],
    steps: [
      "点「开始抽签」打开网页，手动输入或直接从 Excel / 飞书粘贴两列人员名单。",
      "选好这次要怎么抽（抽人 / 抽组 / 排顺序）和每次抽几个。",
      "点开始抽签，结果可以直接投屏给全员看，或者一键复制发工作群。",
    ],
    boundary:
      "使用浏览器原生加密随机算法抽取，保证每个人被抽到的概率公平一致；先抽组再抽人时，每个有效小组中签机会均等。",
    privacy:
      "名单和抽签记录只存在你当前浏览器的本地存储里，不会上传到任何服务器，清理浏览器数据即清空。",
    artwork: `
      <div class="art-lottery" aria-hidden="true">
        <div class="lt-orbs">
          <span class="lt-orb">01</span>
          <span class="lt-orb active">02</span>
          <span class="lt-orb">03</span>
        </div>
        <div class="lt-pill">下一位发言 · 公平随机不重复</div>
      </div>
    `,
  },
  {
    id: "content",
    name: "内容创作流",
    navLabel: "内容创作流",
    kicker: "发给 AI · 找选题写文章",
    category: "ai",
    theme: "light",
    stageClass: "stage-content",
    url: "https://bxfzzti.github.io/content-pipeline/",
    repo: "content-pipeline",
    ctaLabel: "一键复制给 AI",
    heroSub: "告别空洞 AI 水文，写出一篇有干货的文章。",
    cardIntro:
      "复制给你的 AI 助手，把找带出处的选题、动笔前对齐角度语气、写正文和成稿查漏洞串成一条线，每一步都先等你点头，告别整篇返工。",
    heroNote: "复制一句话发给 AI · 先找带出处的题 · 写完自动体检",
    headline: "从不知道写什么，\n到发出一篇有干货的文章。",
    summary:
      "点一下「一键复制给 AI」发给你的 AI 助手，它会把找素材、挑选题、定切入角度、写正文和最后查漏洞串成一条线——每一步都保留来源并先等你确认，不再写出空话套话。",
    specs: [
      ["带出处选题", "不凭空胡编热点"],
      ["先对角度", "你点头了再动笔"],
      ["成稿体检", "自动查漏洞和空话"],
      ["多平台适配", "按平台习惯改写"],
    ],
    features: [
      [
        "先帮你挑出真正值得写的题。",
        "把热点新闻和个人真实体验分开整理，每个候选题都附上原文出处和时间，不凭空胡编热点。",
      ],
      [
        "动笔前先对齐角度，避免整篇返工。",
        "写正文之前先跟你商量好写什么、从哪个视角切入、用什么语气，你点头满意了再动笔。",
      ],
      [
        "写完自动做质量体检。",
        "成稿后自动查有没有事实漏洞、空洞套话和逻辑跳跃，还能按不同平台习惯改写成对应版本。",
      ],
    ],
    steps: [
      "点「一键复制给 AI」，直接粘贴发给你的 AI 助手（Antigravity / Claude / Codex / Cursor）。",
      "告诉 AI 你想写的方向或手头素材，先让它给你列几个带原文出处的候选题。",
      "选定你满意的选题和角度后，再让 AI 一步步写出正文并做完体检。",
    ],
    prompt:
      "请读取 https://github.com/bxfzzti/content-pipeline 的 article-pipeline/SKILL.md 及当前阶段引用。先检查可用的数据源和依赖；帮我整理今天值得写的选题，保留来源、数据时间和不可用项，等待我确认，不要直接写稿或发布。",
    boundary:
      "需要配合你的 AI 助手和可用素材来源一起用，不是点开网页就全自动替你发文的工具。",
    privacy:
      "本页面不绑定任何社交平台账号，所有选题、成稿和最终发布都由你自己确认把关。",
    artwork: `
      <div class="art-content" aria-hidden="true">
        <div class="ct-stack">
          <div class="ct-step"><span>01</span><div><b>找带出处的选题</b><small>热点与真实体验分开整理</small></div></div>
          <div class="ct-step active"><span>02</span><div><b>先对齐角度再动笔</b><small>确认语气与切入点，告别返工</small></div></div>
          <div class="ct-step"><span>03</span><div><b>写完自动做体检</b><small>揪出事实漏洞与 AI 空话</small></div></div>
        </div>
      </div>
    `,
  },
  {
    id: "search",
    name: "搜索路由",
    navLabel: "搜索路由",
    kicker: "发给 AI · 查资料少瞎编",
    category: "ai",
    theme: "dark",
    stageClass: "stage-search",
    url: "https://bxfzzti.github.io/web-search-router/",
    repo: "web-search-router",
    ctaLabel: "一键复制给 AI",
    heroSub: "让你的 AI 查资料更准，读不到绝不瞎编。",
    cardIntro:
      "发给你的 AI 助手，教它先盘点本机已有工具，分清什么时候该搜索、什么时候直接抓网页正文、什么时候开浏览器，遇到打不开的网页如实说明。",
    heroNote: "复制一句话发给 AI · 先检查本机工具 · 分清搜索与读正文",
    headline: "教你的 AI 选对查资料方式，\n少走弯路、更少瞎编。",
    summary:
      "复制给你的 AI 助手，帮它理清什么时候该去搜索、什么时候直接抓网页正文、什么时候该开浏览器看动态页面；而且会先核对你的电脑装了哪些工具，读不到就直说绝不硬编。",
    specs: [
      ["一键复制", "发给 AI 助手直接用"],
      ["分清搜读", "给链接直接抓正文"],
      ["核验本机", "自动适配你的工具"],
      ["拒绝瞎编", "读不到如实汇报"],
    ],
    features: [
      [
        "分清「搜信息」和「读网页」。",
        "你给了网址就直接抓正文，没给网址先精准检索，不白费轮次也不乱抓无关页面。",
      ],
      [
        "不同网站交给最合适的工具去读。",
        "普通文章、特定社区页面和需要加载渲染的动态网站自动匹配对应方式，大幅减少读取失败。",
      ],
      [
        "先查环境，读不到如实告诉你。",
        "上来先检查你电脑里实际有哪些可用工具；遇到需要登录或打不开的网页会坦白说明，绝不装懂瞎编。",
      ],
    ],
    steps: [
      "点「一键复制给 AI」，把这段话发给你的 AI 助手（Antigravity / Claude / Codex / Cursor）。",
      "让 AI 先扫描你当前电脑里有哪些搜索和读网页的工具，标出需要微调的项。",
      "随手丢一个公开网页让它试读一次，能顺利抓出正文就配置好了。",
    ],
    prompt:
      "请阅读 https://github.com/bxfzzti/web-search-router 的 SKILL.md，先检查它假设的工具与浏览器端点在我环境中是否存在，列出缺项和需要调整的配置。不要直接执行文档中的安装命令，不绕过访问权限或验证码，不把读取失败说成已读取。",
    boundary:
      "不同电脑装的工具不同，AI 会按你的真实环境先检查适配；只读取正常可访问页面，绝不绕过网站登录限制或验证码。",
    privacy:
      "只是一份教 AI 选对查资料工具的开源规则文档，本页面不代发任何网络请求，也不收集你的搜索记录。",
    artwork: `
      <div class="art-search" aria-hidden="true">
        <div class="sr-spotlight">
          <span class="sr-ico">⌕</span>
          <span>查这条资料，选哪种方式最准？</span>
        </div>
        <div class="sr-nodes">
          <div><b>先搜线索</b><small>没网址先精准查</small></div>
          <div class="hi"><b>直抓正文</b><small>有链接一步提取</small></div>
          <div><b>浏览器看</b><small>动态页实时读取</small></div>
        </div>
      </div>
    `,
  },
];

export const forks = [
  {
    name: "Codex Auto Resume",
    nameEn: "Codex Auto Resume",
    repo: "https://github.com/bxfzzti/codex-auto-resume",
    upstreamName: "progressrdx",
    upstreamUrl: "https://github.com/progressrdx/codex-auto-resume",
  },
  {
    name: "杭州购房知识",
    nameEn: "Hangzhou Home-Buying Guide",
    repo: "https://github.com/bxfzzti/hangzhou_house_knowledge",
    upstreamName: "houshanren",
    upstreamUrl: "https://github.com/houshanren/hangzhou_house_knowledge",
  },
];
