# dayai.vip · 实用工具与 AI 产品主页

把生活与工作里的具体问题，做成顺手好用的工具与 AI Skills。

- **主站地址**：[https://dayai.vip](https://dayai.vip)（Cloudflare Workers 全球边缘部署）
- **GitHub Pages 镜像**：[https://bxfzzti.github.io/](https://bxfzzti.github.io/)

## 收录项目（共 8 个公开项目）

### dayai.vip 核心产品（5 个）
- **[LanDesk](https://desk.dayai.vip)** — 开源免费的 Mac 局域网原生远程桌面（Mac / Windows 双端主控 · 60fps 硬解 · TLS 1.2）
- **[房贷现金流计算器](https://home.dayai.vip)** — 房贷试算与 36 个月家庭现金流压力测试（网页版 + 微信小程序 + AI Skill）
- **[WiFidoctor](https://speedtest.dayai.vip)** — 多线国内 CDN 实时测速工作台 + 6 大品牌路由器/Wi-Fi 调优闭环
- **[一页纸简历](https://resume.dayai.vip)** — 面向 5 年以上中高阶求职者的事实审计简历工作台与开源 AI Skill
- **[iOS GPS 定位工作台](https://gps.dayai.vip)** — 轻量化本地驱动的 iPhone 虚拟定位工作台（0 后台常驻 · 60 秒空闲自动退出）

### 更多开源工具与 AI Skills（3 个）
- **[团队抽签](https://bxfzzti.github.io/team-lottery-web/)** — 会议发言、分组抽人与投屏随机抽签
- **[内容创作流](https://github.com/bxfzzti/content-pipeline)** — 从素材、选题、定调到成稿体检的 AI Skill
- **[搜索路由](https://github.com/bxfzzti/web-search-router)** — 教 AI 选对搜索与网页读取工具的规则 Skill

## 本地构建与预览

```bash
node build.mjs
node verify.mjs
python3 -m http.server 8780 --directory dist
```

## Cloudflare Workers 部署（`dayai.vip`）

```bash
cd cloudflare
cp cloudflare.config.example.ts cloudflare.config.ts
# 填入你的 Cloudflare Account ID
npm install
npm run deploy
```
