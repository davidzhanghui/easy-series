<div align="center">
  <img src="docs/assets/brand-mark.svg" width="88" height="88" alt="轻系列 Easy Series" />
  <h1>轻系列 · Easy Series</h1>
  <p><strong>克制、本地优先、原生性能 —— David（@davidzhanghui）的开源软件个人主页</strong></p>
  <p>
    <a href="README.md">English</a> &nbsp;·&nbsp;
    <a href="https://davidzhanghui.github.io/easy-series/">GitHub Pages</a> &nbsp;·&nbsp;
    <a href="https://easy-series.zkf15138.workers.dev">Cloudflare Workers</a>
  </p>
</div>

---

**轻系列（Easy Series）** 是作者 David 面向 macOS、iOS 与 Web 打造的 7 款本地优先开源软件统一门户。每一款产品都坚持数据留在本机、无强制账号与云端追踪、克制打磨的界面与原生响应速度。

## 轻系列矩阵

| 产品 | 英文名 | 平台与技术栈 | 核心定位 | 入口 |
| :--- | :--- | :--- | :--- | :--- |
| **轻阅** | EasyLib | iOS / iPadOS 17+ · SwiftUI / SwiftData | 零第三方 Swift 依赖的暖纸陶土阅读、AIHOT/RSS 本地编 EPUB、四协议 AI（含 Gemini）与私人命理排盘 | [产品主页](https://easylib.zkf15138.workers.dev/) · [GitHub](https://github.com/davidzhanghui/easylib) |
| **轻书** | EasyBook | Web · 自包含静态 HTML | 47 本经典共 409 篇问题导向深度拆书文库，内置 12 套纸本护眼色与 Mermaid 地图 | [产品主页](https://easybook.zkf15138.workers.dev/) · [GitHub](https://github.com/davidzhanghui/easybook) |
| **轻游** | EasyGame | Web & 桌面 · Vanilla JS / Tauri v2 (`v0.1.19`) | 30 款零依赖经典小游戏合集，网页打开即玩并支持跨平台离线桌面版 | [产品主页](https://easygame.zkf15138.workers.dev/) · [下载发行版](https://github.com/davidzhanghui/easygame/releases/latest) · [GitHub](https://github.com/davidzhanghui/easygame) |
| **轻邮** | EasyMail | macOS 12+ · Rust + GPUI (`v1.2.1`) | 本地优先多账号桌面邮件客户端，SQLite FTS5 秒搜与 CLI/MCP 归档 | [产品主页](https://easymail.zkf15138.workers.dev/) · [下载发行版](https://github.com/davidzhanghui/easymail/releases/latest) · [GitHub](https://github.com/davidzhanghui/easymail) |
| **轻吧** | EasyBar | macOS 15+ · Pure Swift (`v3.10.2`) | 紫罗兰新主题划词悬浮工具条、隐私脱敏 AI 翻译、可编辑标注贴纸、NVMe SMART 与 12 模块 Deck | [产品主页](https://easybar.zkf15138.workers.dev/) · [下载发行版](https://github.com/davidzhanghui/easybar/releases/latest) · [GitHub](https://github.com/davidzhanghui/easybar) |
| **轻雀** | EasyLark | macOS 12+ · Rust + GPUI + Metal (`v2.8.8`) | 纯本地块级文档编辑器，融合画板、Excalidraw 草图、电子表格与多维表 | [产品主页](https://easylark.zkf15138.workers.dev/) · [下载发行版](https://github.com/davidzhanghui/easylark/releases/latest) · [GitHub](https://github.com/davidzhanghui/easylark) |
| **轻聊** | EasyChat | iOS 17+ & macOS 14+ · Swift 6 + Go | 零留存端到端加密 1 对 1 私聊（Signal libsignal v0.110.0）、签收即销毁与 10 MB R2 分片直传 | [产品主页](https://easychat.zkf15138.workers.dev/) · [GitHub](https://github.com/davidzhanghui/easychat) |

## 目录结构与部署

本站采用零构建纯静态结构，主页面位于 [`docs/index.html`](docs/index.html)，同时部署于 GitHub Pages（`main /docs`）与 Cloudflare Workers Assets（[`wrangler.jsonc`](wrangler.jsonc)）。

```bash
# 本地预览
python3 -m http.server -d docs 4173

# 部署到 Cloudflare Workers
npx wrangler deploy
```

## 开源协议

MIT © [davidzhanghui](https://github.com/davidzhanghui)

## 自动同步

[GitHub Actions](https://github.com/davidzhanghui/easy-series/actions/workflows/sync.yml) 每天北京时间 09:17 运行。脚本读取轻游、轻邮、轻吧、轻雀的最新正式发行版，从轻游发行标签提取游戏数，并核对轻书默认分支目录中的书目和篇数。来源异常或匹配数量不符时停止写入。轻阅、轻聊、产品介绍与插图由人工维护。

有变化时，机器人将双语 README 和 `docs/index.html` 的更新推到 `automation/catalog-sync`，创建或复用 PR。独立只读任务从原始 main 再次拉取数据并生成文件，核对整棵 Git 文件树。仅在校验通过、分支未变且 PR 属于本仓库机器人时，工作流才会自动 Squash 合并并删除临时分支。校验失败会保留 PR，若已有分支内容与预期不同，请检查该 PR 后再重试。合并后或目录已是最新时，工作流从 main 核对两个站点，按需刷新。手动运行可强制刷新。

Cloudflare Worker 从 main 拉取首页，校验 SHA-256 后写入 HOME KV。KV 不可用时使用随 Worker 部署的静态首页。GitHub Actions 与 Worker 的同名密钥 `EASY_SERIES_REFRESH_KEY` 仅用于授权刷新。修改图片或 Worker 代码后，另行执行 `npx wrangler deploy` 并手动运行同步。

本地需 Node.js 22+ 和已登录的 GitHub CLI。

```sh
node scripts/sync.mjs --check  # 有差异或校验失败时返回非零
node scripts/sync.mjs --write  # 只更新本地文件
```
