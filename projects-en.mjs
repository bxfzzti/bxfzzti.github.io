// Idiomatic English catalog for dayai.vip/en/ & bxfzzti.github.io/en/.
// Equal-stature showcase mirroring projects.mjs with natural Apple-style benefit-first copy.

export const projectsEn = [
  {
    id: "landesk",
    name: "LanDesk",
    navLabel: "LanDesk",
    kicker: "Mac LAN Remote Desktop",
    category: "desktop",
    theme: "dark",
    stageClass: "stage-landesk",
    url: "https://desk.dayai.vip",
    repo: "LanDesk",
    ctaLabel: "Free Download",
    heroSub: "Control another Mac on Wi‑Fi like it's right in front of you.",
    cardIntro:
      "Direct encrypted LAN control for your Mac with fluid 60 fps video, synced system audio, and drag-and-drop file transfers. Free for Mac and Windows (1.1 MB portable app)—no account, no ads.",
    heroNote: "Free for Mac & Windows · 60 fps video · Encrypted LAN · Chinese UI",
    headline: "Control another Mac at home,\njust like sitting right in front of it.",
    summary:
      "Connect directly to another Mac over the same Wi-Fi with zero accounts, zero ads, and zero subscriptions. Enjoy crisp 60 fps playback, live system audio, drag-and-drop file transfers, and a 1.1 MB portable Windows client.",
    specs: [
      ["< 5 ms", "Ultra-low LAN latency"],
      ["60 fps", "Smooth hardware video"],
      ["1.1 MB", "Portable Windows client"],
      ["0 Sign-in", "Free, private & ad-free"],
    ],
    features: [
      [
        "Silky smooth—even on older laptops.",
        "Peer-to-peer LAN streaming skips cloud relays completely, so 10-year-old Intel Macs and everyday Windows laptops stay cool at full frame rate.",
      ],
      [
        "Control from either Mac or Windows.",
        "Keep native trackpad gestures on Mac, or launch the 1.1 MB portable Windows client with automatic Ctrl ↔ ⌘ key mapping and drag-and-drop transfers.",
      ],
      [
        "AirDrop-style approval, encrypted end to end.",
        "Approve new devices with Allow Once, Always Trust, or a 6-digit pairing code. Video, audio, clipboard, and files stay encrypted on your local network.",
      ],
    ],
    steps: [
      "Click Free Download to grab the macOS bundle or the 1.1 MB portable Windows client.",
      "Open LanDeskHost on the target Mac and grant Screen Recording and Accessibility once.",
      "Open the client on your other Mac or Windows PC—auto-discovery finds your Mac in seconds.",
    ],
    boundary:
      "Designed for ultra-low-latency home or office Wi-Fi (works over Tailscale IP when away from home). If macOS warns on first launch of an unsigned open-source app, run the included one-click fix script.",
    privacy:
      "Zero accounts, zero ads, and zero cloud relay servers. Your screen, audio, clipboard, and transferred files never leave your local network.",
    artwork: `
      <div class="art-landesk" aria-hidden="true">
        <div class="ld-scene">
          <div class="ld-imac">
            <div class="ld-bezel">
              <div class="ld-screen">
                <div class="ld-menubar">
                  <span class="ld-dot-green"></span>
                  <span>Studio Mac · 1:1 Retina</span>
                  <em>3.8 ms · 60 fps</em>
                </div>
                <div class="ld-desktop-grid">
                  <div class="ld-card-lg">
                    <span class="ld-kicker">Encrypted LAN Direct</span>
                    <strong>Live video &amp; system audio</strong>
                    <div class="ld-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                  </div>
                  <div class="ld-card-sm">
                    <small>Real-time</small>
                    <b>48 kHz Audio</b>
                    <span>Drag files to share</span>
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
                <div class="ld-lbar"><span>Mac / Win Client</span><b>Connected</b></div>
                <div class="ld-lbody">
                  <div class="ld-pill-chip">⌘ Trackpad Gestures</div>
                  <div class="ld-pill-chip">Ctrl ↔ ⌘ Auto-Swap</div>
                  <div class="ld-pill-chip">1.1 MB Portable Win</div>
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
    name: "Mortgage Cashflow",
    navLabel: "Mortgage",
    kicker: "Home Budget & Cashflow",
    category: "web",
    theme: "light",
    stageClass: "stage-home",
    url: "https://home.dayai.vip",
    repo: "home",
    ctaLabel: "Open Calculator",
    heroSub: "Know your monthly payment—and your peace of mind after buying.",
    cardIntro:
      "Calculate mortgage payments or reverse-solve a safe home budget, deduct taxes and renovation upfront, see your leftover cash buffer, and stress-test 36 months of income changes.",
    heroNote: "Web + WeChat Mini Program · Leftover cash · 36-month curve · Chinese UI",
    headline: "See the monthly payment.\nAnd the life you keep after buying.",
    summary:
      "Enter home price, down payment, and income to instantly see your monthly payment, cash left after closing costs and renovation, and how many months you can stay afloat if income drops.",
    specs: [
      ["Budget Mode", "Reverse-calc safe price"],
      ["Cash Buffer", "Taxes & rehab included"],
      ["36 Months", "Income & rate stress curve"],
      ["Web + Mini", "Synced across devices"],
    ],
    features: [
      [
        "Estimate a safe budget—or compare homes side by side.",
        "Switch between commercial, provident fund, and combined loans in real time, and compare multiple properties without messy spreadsheets.",
      ],
      [
        "Protect your emergency cushion automatically.",
        "Deduct down payment, closing taxes, and renovation upfront, then slide your emergency cash floor to find the safest down payment.",
      ],
      [
        "Stress-test pay cuts, tuition, and rate hikes.",
        "Toggle realistic family scenarios to chart 36 months of cashflow and spot tight months long before signing.",
      ],
    ],
    steps: [
      "Click Open Calculator and choose Budget Mode (still browsing) or Stress Test (picked a home).",
      "Replace the sample numbers with your actual home price, loan rates, income, and renovation budget.",
      "Toggle risk scenarios to review the 36-month curve, then share the snapshot with family.",
    ],
    prompt:
      "Please install or load the family-freedom-planner Skill from https://github.com/bxfzzti/home (path: skills/family-freedom-planner). Read SKILL.md completely, explain whether it is persistently installed and whether scripts can run, reuse my known numbers, ask at most three missing questions per turn, and help me compare down payment, post-purchase cash buffer, and income shifts.",
    promptNote: "Planning a multi-year upgrade or family milestone? Paste this prompt into your AI assistant for deeper scenario modeling.",
    boundary:
      "Deterministic calculations for household planning and comparison only—not a bank pre-approval or financial advice. Confirm final rates and taxes with your lender.",
    privacy:
      "No sign-up and no ads. Every income, savings, and home figure stays strictly in your browser or local device—nothing is uploaded.",
    artwork: `
      <div class="art-home" aria-hidden="true">
        <div class="hm-device">
          <div class="hm-metrics">
            <div class="hm-main-num">
              <small>Monthly payment (sample)</small>
              <strong>¥8,327<span>/mo</span></strong>
            </div>
            <div class="hm-sub-nums">
              <div><small>Cash left</small><b>¥246K</b></div>
              <div><small>Runway</small><b class="ok">14 mos</b></div>
            </div>
          </div>
          <div class="hm-chart">
            <div class="hm-chart-head">
              <span>36-month household cashflow</span>
              <em>Above safety floor</em>
            </div>
            <svg viewBox="0 0 420 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="hmAreaEn" x1="0" y1="0" x2="0" y2="84" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0071e3" stop-opacity="0.22"/>
                  <stop offset="100%" stop-color="#0071e3" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <line x1="0" y1="68" x2="420" y2="68" stroke="#d2d2d7" stroke-dasharray="4 4"/>
              <path d="M0 48 C 46 44, 78 32, 128 36 C 176 40, 212 56, 258 49 C 312 40, 360 18, 420 12 L 420 84 L 0 84 Z" fill="url(#hmAreaEn)"/>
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
    name: "One-Page Resume",
    navLabel: "Resume",
    kicker: "Senior Resume Studio",
    category: "web",
    theme: "light",
    stageClass: "stage-resume",
    url: "https://resume.dayai.vip",
    repo: "one-page-resume-editor-skill",
    ctaLabel: "Diagnose Resume",
    heroSub: "5+ years of real impact, distilled onto one sharp page.",
    cardIntro:
      "Upload your resume to uncover weak positioning first, then refine line by line against your target role—zero invented metrics, seamless phone-to-desktop handoff, crisp PDF & Word export.",
    heroNote: "Diagnose first · Zero fake metrics · Vector PDF & Word · Chinese UI",
    headline: "Spot the dealbreakers first.\nFit your real impact on one page.",
    summary:
      "Built for experienced professionals (5+ years). Start with an honest diagnostic, then tighten every bullet for your target role without fabricating numbers or inflating ownership—and export print-ready PDF or Word.",
    specs: [
      ["Diagnose First", "Fix structure before polish"],
      ["100% Factual", "Never invents numbers"],
      ["Cross-Device", "Phone & desktop handoff"],
      ["Export Ready", "Vector PDF & Word"],
    ],
    features: [
      [
        "Diagnose the real flaws before rewriting.",
        "Surfaces unclear positioning, scattered timelines, and missing proof instead of blindly pouring text into a flashy template.",
      ],
      [
        "Strict factual discipline that holds up in interviews.",
        "Every edited bullet traces back to your real experience—no inflated metrics and no turning teamwork into solo credit.",
      ],
      [
        "Seamless cross-device editing and clean export.",
        "Hand off snapshots between phone and desktop, dial in page density live, and export crisp A4 vector PDF or editable Word.",
      ],
    ],
    steps: [
      "Click Diagnose Resume and upload your current file (feel free to mask phone or name first).",
      "Review the key diagnostic findings and tailor bullets alongside your target job description.",
      "Fine-tune one-page spacing and export print-ready PDF or editable Word.",
    ],
    prompt:
      "Please install or load the One-Page Resume Skill from https://github.com/bxfzzti/one-page-resume-editor-skill (entry: root SKILL.md). State whether it is persistently installed. First diagnose my resume and list the top three issues and missing context—do not rewrite yet, and never fabricate achievements, numbers, or ownership.",
    promptNote: "Prefer editing inside your own AI assistant? Copy the open-source Skill prompt directly.",
    boundary:
      "If compressing rich experience onto one page would cut decisive strengths, the workflow explicitly recommends keeping two clean pages.",
    privacy:
      "You can redact personal contact details before uploading; when using the companion AI Skill, your resume stays inside your own AI tool.",
    artwork: `
      <div class="art-resume" aria-hidden="true">
        <div class="rs-sheet">
          <div class="rs-head">
            <div>
              <strong>One-Page A4 Layout</strong>
              <span>Fact-checked · High signal</span>
            </div>
            <em class="rs-badge">PDF / Word</em>
          </div>
          <div class="rs-line"></div>
          <div class="rs-sec">
            <b>Core Impact &amp; Ownership</b>
            <i class="w92"></i>
            <i class="w78"></i>
          </div>
          <div class="rs-sec">
            <b>Role-Matched Highlights</b>
            <i class="w86"></i>
            <i class="w64"></i>
          </div>
          <div class="rs-foot">
            <span>✓ Real numbers kept</span>
            <span>✓ Ready in minutes</span>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: "home-network",
    name: "WiFidoctor",
    navLabel: "WiFidoctor",
    kicker: "Speedtest & Wi-Fi Tuning",
    category: "web",
    theme: "dark",
    stageClass: "stage-wifi",
    url: "https://speedtest.dayai.vip",
    repo: "WiFidoctor",
    ctaLabel: "Run Speedtest",
    heroSub: "Find out why home Wi‑Fi feels slow in 3 seconds—then fix it.",
    cardIntro:
      "Ad-free speed testing that pinpoints whether your ISP, Ethernet cable, or router is the bottleneck, backed by a 30-second read-only diagnostic script and tuning guides for 6 major router brands.",
    heroNote: "Ad-free speedtest · 30s read-only check · 6 router brands · Chinese UI",
    headline: "Pinpoint the bottleneck in 3 seconds.\nTune your router one safe step at a time.",
    summary:
      "Measure real throughput and loaded latency without ads to tell ISP limits apart from bad 100 Mbps cables or congested Wi-Fi channels—then follow brand-specific tuning steps for Xiaomi, ASUS, Huawei, TP-Link, ZTE, and OpenWrt.",
    specs: [
      ["3-Sec Check", "ISP vs. Wi-Fi clarity"],
      ["Read-Only", "Zero system edits"],
      ["6 Brands", "Xiaomi, ASUS, TP-Link+"],
      ["0 Passwords", "Never asks router login"],
    ],
    features: [
      [
        "Stop guessing and rebooting your modem.",
        "Isolate bad 4-wire cables, sticky 2.4 GHz connections, radar channel drops, and wireless Mesh contention in minutes.",
      ],
      [
        "30-second read-only check on Mac, Windows, or phone.",
        "Run auditable read-only scripts and a zero-dependency LAN phone probe to inspect every hop without changing a single setting.",
      ],
      [
        "Step-by-step tuning for 6 major router brands.",
        "Change one setting at a time, retest from the same spot, keep what gets faster, and revert immediately if anything regresses.",
      ],
    ],
    steps: [
      "Click Run Speedtest for a 10-second throughput & latency check with plain-language hints.",
      "Optionally run the 30-second read-only local check and copy the WiFidoctor AI prompt below.",
      "Share your router model to get exact menu paths and verify every single tweak.",
    ],
    prompt:
      "Please install or read the home-network-troubleshooter Skill from https://github.com/bxfzzti/WiFidoctor (path: skills/home-network-troubleshooter/SKILL.md). Follow its read-only evidence -> single-step router tuning -> same-spot retest loop. Identify whether the bottleneck is the device, cable, Wi-Fi channel/Mesh, ISP, or proxy before suggesting exact router tweaks; never ask for router passwords or tell me to switch PPPoE without verifying credentials first.",
    promptNote: "Pair your speedtest numbers and router model with this prompt to get tailored, safe tuning steps.",
    boundary:
      "Works with any speedtest tool you prefer (including Speedtest.net or fast.com). Never requests router admin passwords or risky resets.",
    privacy:
      "No database, no cookies, no ad trackers. Speedtest traffic goes directly from your browser to public edge nodes, and diagnostic scripts stay local.",
    artwork: `
      <div class="art-wifi" aria-hidden="true">
        <div class="wf-gauge">
          <svg viewBox="0 0 240 132" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="wfGradEn" x1="20" y1="115" x2="220" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#2997ff"/>
                <stop offset="55%" stop-color="#30d158"/>
                <stop offset="100%" stop-color="#64d2ff"/>
              </linearGradient>
            </defs>
            <path d="M 28 114 A 92 92 0 0 1 212 114" stroke="rgba(255,255,255,0.12)" stroke-width="11" stroke-linecap="round"/>
            <path d="M 28 114 A 92 92 0 0 1 196 62" stroke="url(#wfGradEn)" stroke-width="11" stroke-linecap="round"/>
            <circle cx="196" cy="62" r="6" fill="#ffffff"/>
          </svg>
          <div class="wf-readout">
            <strong>488</strong>
            <span>Mbps · After tuning</span>
          </div>
        </div>
        <div class="wf-hops">
          <div><span>PC → Node</span><b>0.5 ms</b></div>
          <div><span>Node → Main</span><b>4.4 ms</b></div>
          <div class="ok"><span>Low jitter</span><b>2 ms</b></div>
        </div>
      </div>
    `,
  },
  {
    id: "ios-gps",
    name: "iOS GPS",
    navLabel: "iOS GPS",
    kicker: "iPhone Location Studio",
    category: "desktop",
    theme: "dark",
    stageClass: "stage-gps",
    url: "https://gps.dayai.vip",
    ctaLabel: "Open Studio",
    heroSub: "Click a map on your computer to test iPhone GPS anywhere.",
    cardIntro:
      "Search places or drop a pin in your browser to simulate iPhone GPS over USB with sub-0.1m coordinate precision. Auto-exits 60 seconds after closing—zero background bloat on Mac & Windows.",
    heroNote: "Zero background bloat · Auto-exits in 60s · 1 free trial weekly · Chinese UI",
    headline: "Drop a pin in your browser.\nTest iPhone GPS anywhere.",
    summary:
      "Skip bloated background apps. Pick any spot on the map with automatic sub-0.1m coordinate calibration and apply it to your iPhone over USB—then close the tab and the lightweight helper shuts down in 60 seconds.",
    specs: [
      ["0 Bloat", "Auto-exits after 60s"],
      ["< 0.1 m", "Precision map alignment"],
      ["Mac & Win", "Supports iOS 16–18+"],
      ["Free Trial", "1×/week · ¥0.99 extra"],
    ],
    features: [
      [
        "Zero background daemons. Cleans up in 60 seconds.",
        "No always-on processes draining battery or memory—launches on demand in under a second and quits completely when idle.",
      ],
      [
        "Pinpoint map selection with sub-0.1m accuracy.",
        "Switch map layers and search addresses naturally with automatic coordinate alignment so the pin lands exactly where you click.",
      ],
      [
        "Works across iOS 16–18+ on Mac and Windows.",
        "20-second one-time setup per computer; includes 1 free 5-minute session every week, or ¥0.99 per extra session.",
      ],
    ],
    steps: [
      "Click Open Studio on your Mac or Windows browser and follow the 20-second first-time helper setup.",
      "Plug in your iPhone via USB and click Launch & Pick on the page.",
      "Search or click any location to apply it—close the tab when done and the helper exits in 60 seconds.",
    ],
    boundary:
      "Intended strictly for iOS app development, geofence QA, and technical research in compliance with local laws and platform terms. Requires a desktop browser with USB connection.",
    privacy:
      "The website serves only static UI and stateless place search. All iPhone USB traffic stays strictly local between your browser and 127.0.0.1.",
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
            <b>Precision &lt; 0.1 m</b>
            <span>Auto-exits in 60s · 0 bloat</span>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: "team-lottery",
    name: "Team Lottery",
    navLabel: "Lottery",
    kicker: "Fair Meeting Picker",
    category: "web",
    theme: "light",
    stageClass: "stage-lottery",
    url: "https://draw.dayai.vip",
    repo: "team-lottery-web",
    ctaLabel: "Start Picking",
    heroSub: "Pick speakers, groups, or full order fairly in 3 seconds.",
    cardIntro:
      "Paste a roster straight from Excel or Lark to pick individuals, teams, or a full speaking lineup. Skips anyone already picked in the same round and scales up cleanly for meeting screens.",
    heroNote: "Paste from spreadsheets · No repeats · Big-screen ready · Chinese UI",
    headline: "Speakers, groups, or full lineup.\nPicked fairly in 3 seconds.",
    summary:
      "Paste two columns from Excel or Lark, choose how to draw, and get fair cryptographic randomness—with automatic no-repeat tracking, quick absence toggles, and large presentation display mode.",
    specs: [
      ["5 Modes", "Person, group, or full order"],
      ["No Repeats", "Tracks everyone picked"],
      ["Paste Lists", "Excel & Lark ready"],
      ["Projector", "Big-text screen view"],
    ],
    features: [
      [
        "Every meeting draw mode built in.",
        "Pick from everyone, pick inside one team, pick a team then a member, or shuffle the complete speaking order at once.",
      ],
      [
        "Fair tracking with zero accidental repeats.",
        "Remembers who already went this round, lets you pause absent teammates temporarily, and resets in one click.",
      ],
      [
        "Paste your table and project live.",
        "Import rosters directly from spreadsheets, back up to CSV, switch to large presentation mode, or copy results straight to chat.",
      ],
    ],
    steps: [
      "Click Start Picking and type names or paste two columns straight from Excel / Lark.",
      "Choose the draw mode (person, group, or full speaking order) and batch size.",
      "Hit draw—present live on a meeting screen or copy the result into your team chat.",
    ],
    boundary:
      "Uses the browser's built-in cryptographic random source for fair draws; in group-then-person mode, every active group has equal odds.",
    privacy:
      "Your roster and round history live solely in your browser's localStorage and are never uploaded to any server.",
    artwork: `
      <div class="art-lottery" aria-hidden="true">
        <div class="lt-orbs">
          <span class="lt-orb">01</span>
          <span class="lt-orb active">02</span>
          <span class="lt-orb">03</span>
        </div>
        <div class="lt-pill">Up next · Fair &amp; repeat-free</div>
      </div>
    `,
  },
  {
    id: "content",
    name: "Content Pipeline",
    navLabel: "Writing AI",
    kicker: "AI Writing Workflow",
    category: "ai",
    theme: "light",
    stageClass: "stage-content",
    url: "https://bxfzzti.github.io/content-pipeline/",
    repo: "content-pipeline",
    ctaLabel: "Copy for AI",
    heroSub: "Skip generic AI fluff. Publish articles backed by real sources.",
    cardIntro:
      "Paste into your AI assistant to connect topic sourcing, angle alignment, drafting, and final fact-check review into one clear pipeline—with your sign-off at every checkpoint.",
    heroNote: "Copy prompt for AI · Source-backed topics · Final quality audit",
    headline: "From blank page to\na well-grounded article.",
    summary:
      "One prompt turns your AI assistant into a structured editorial pipeline: source real topics with links, lock in your angle and voice before drafting, and run an automated fluff & fact check before publishing.",
    specs: [
      ["Real Sources", "Every topic cites origin"],
      ["Angle First", "Align before writing"],
      ["Draft Audit", "Catches fluff & gaps"],
      ["Multi-Format", "Adapt per platform"],
    ],
    features: [
      [
        "Start with topics actually worth writing.",
        "Separates timely trends from hands-on notes, preserving source URLs and timestamps instead of inventing headlines.",
      ],
      [
        "Align angle and tone before writing a full draft.",
        "Confirm the thesis, entry angle, and voice upfront so you never throw away an entire draft.",
      ],
      [
        "Built-in quality check after drafting.",
        "Audits factual claims, cuts hollow filler, and adapts the finished piece for different channels.",
      ],
    ],
    steps: [
      "Click Copy for AI and paste the prompt into Antigravity, Claude Code, Codex, or Cursor.",
      "Share your domain or notes and review the source-backed candidate topics first.",
      "Confirm the winning topic and angle, then let your AI draft and run the final audit.",
    ],
    prompt:
      "Please read article-pipeline/SKILL.md and its active stage references from https://github.com/bxfzzti/content-pipeline. Check available data sources and dependencies first, then gather candidate topics worth writing today—keeping original sources, timestamps, and unavailable items clearly noted. Wait for my confirmation before drafting or publishing.",
    boundary:
      "Designed to run inside your own AI assistant with your chosen data sources—not an automated one-click posting bot.",
    privacy:
      "This page connects to zero social accounts. Every draft and publication decision remains strictly under your control.",
    artwork: `
      <div class="art-content" aria-hidden="true">
        <div class="ct-stack">
          <div class="ct-step"><span>01</span><div><b>Source real topics</b><small>Original links &amp; timestamps kept</small></div></div>
          <div class="ct-step active"><span>02</span><div><b>Lock angle before drafting</b><small>Agree on thesis &amp; voice first</small></div></div>
          <div class="ct-step"><span>03</span><div><b>Audit before publishing</b><small>Catch gaps &amp; cut AI filler</small></div></div>
        </div>
      </div>
    `,
  },
  {
    id: "search",
    name: "Search Router",
    navLabel: "Search AI",
    kicker: "Smarter AI Research",
    category: "ai",
    theme: "dark",
    stageClass: "stage-search",
    url: "https://bxfzzti.github.io/web-search-router/",
    repo: "web-search-router",
    ctaLabel: "Copy for AI",
    heroSub: "Teach your AI how to research—and never fake unread pages.",
    cardIntro:
      "Paste into your AI assistant so it audits your installed tools first, separates web search from direct URL reading, picks the right extractor per site, and reports failures honestly.",
    heroNote: "Copy prompt for AI · Checks local tools · Zero hallucinated reads",
    headline: "Pick the right lookup tool.\nGet faster, honest answers.",
    summary:
      "Give your AI assistant clear routing rules: know when to search versus fetch a URL, match static and dynamic pages to the right reader, audit your local environment first, and admit when a page can't be read.",
    specs: [
      ["One-Click", "Paste into your AI"],
      ["Search vs. Read", "Direct fetch for URLs"],
      ["Env Check", "Adapts to your setup"],
      ["Honest Fails", "Never fakes a read"],
    ],
    features: [
      [
        "Separate searching from reading a known URL.",
        "Fetch clean article text directly when given a link, and run focused queries when exploring—no wasted turns.",
      ],
      [
        "Match every site type to the right reader.",
        "Routes standard articles, community threads, and client-rendered pages to the tool built for them.",
      ],
      [
        "Check local tools first and stay honest.",
        "Inspects what exists in your environment and reports login walls or read errors plainly instead of guessing.",
      ],
    ],
    steps: [
      "Click Copy for AI and send the prompt to Antigravity, Claude Code, Codex, or Cursor.",
      "Let your AI inspect which search and browser tools are available locally and note any tweaks.",
      "Test on one public URL to confirm clean extraction—ready to use.",
    ],
    prompt:
      "Please read SKILL.md from https://github.com/bxfzzti/web-search-router. First check whether the tools and browser endpoints it assumes exist in my environment, and list any gaps or adjustments needed. Do not execute install commands automatically, never bypass access controls or CAPTCHAs, and never report a failed read as successful.",
    boundary:
      "Adapts to the tools actually installed on your computer. Only reads accessible pages and never bypasses logins or CAPTCHAs.",
    privacy:
      "Pure open-source routing instructions for your AI assistant—this page proxies zero requests and logs zero searches.",
    artwork: `
      <div class="art-search" aria-hidden="true">
        <div class="sr-spotlight">
          <span class="sr-ico">⌕</span>
          <span>Which tool reads this page best?</span>
        </div>
        <div class="sr-nodes">
          <div><b>Web Search</b><small>Find sources fast</small></div>
          <div class="hi"><b>Direct Fetch</b><small>Clean text extract</small></div>
          <div><b>Browser</b><small>Dynamic pages</small></div>
        </div>
      </div>
    `,
  },
];
