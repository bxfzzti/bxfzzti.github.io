# dayai.vip · 顺手好用的免费小工具

不用注册、没有广告，点开直接解决生活与工作里的具体麻烦事。

- **主站**：[https://dayai.vip](https://dayai.vip)
- **GitHub Pages 同步镜像**：[https://bxfzzti.github.io/](https://bxfzzti.github.io/)

## 工具一览（按使用方式分组）

### 打开网页就能用（4 个）
- **[房贷现金流计算器](https://home.dayai.vip)** — 算清每月还多少、买完手里还剩多少钱、遇到变故能撑多久（网页版 + 微信小程序 + AI 深度规划）
- **[家里网速慢 · 测速与调优](https://speedtest.dayai.vip)** — 3 秒测出网慢怪谁，再按 6 大品牌路由器指引一步步调快
- **[一页纸简历](https://resume.dayai.vip)** — 面向工作 5 年以上求职者，先挑硬伤再逐句精简，绝不瞎编经历，导出 PDF / Word
- **[团队抽签](https://bxfzzti.github.io/team-lottery-web/)** — 粘贴名单 3 秒抽发言人、抽小组或排顺序，支持现场大字投屏

### 配合电脑使用（2 个）
- **[局域网远程控 Mac（LanDesk）](https://desk.dayai.vip)** — Mac 与 Windows（1.1 MB 单文件）局域网免费直连控 Mac，60 帧流畅加密不登录
- **[iPhone 定位调试（iOS GPS）](https://gps.dayai.vip)** — 电脑浏览器地图点一下就能调试 iPhone 定位，国内不偏移，用完 60 秒自动退出 0 后台

### 复制一句话发给 AI 用（2 个）
- **[写文章防 AI 水文（内容创作流）](https://github.com/bxfzzti/content-pipeline)** — 从找带出处的选题、对齐角度到成稿体检的完整 AI 写作流程
- **[让 AI 查资料少瞎编（搜索路由）](https://github.com/bxfzzti/web-search-router)** — 教 AI 选对搜索和读网页工具，读不到直说绝不硬编

## 本地预览与部署

```bash
# 本地构建与校验
node build.mjs && node verify.mjs
python3 -m http.server 8780 --directory dist

# 部署到 Cloudflare Workers（dayai.vip）
cd cloudflare && npm run deploy
```
