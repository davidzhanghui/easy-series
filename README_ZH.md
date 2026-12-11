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
| **轻阅** | EasyLib | iOS 17+ · SwiftUI / SwiftData | 零第三方 Swift 依赖的本地电子书阅读（EPUB/PDF/TXT）与三协议 AI 伴读工作台 | [产品主页](https://davidzhanghui.github.io/easylib/) · [GitHub](https://github.com/davidzhanghui/easylib) |
| **轻书** | EasyBook | Web · 自包含静态 HTML | 42 本经典共 777 篇问题导向深度拆书文库，内置 12 套纸本护眼色与 Mermaid 地图 | [产品主页](https://davidzhanghui.github.io/easybook/) · [在线阅读](https://easybook.zkf15138.workers.dev/) · [GitHub](https://github.com/davidzhanghui/easybook) |
| **轻游** | EasyGame | Web & 桌面 · Vanilla JS / Tauri v2 (`v0.1.17`) | 31 款零依赖经典小游戏合集，网页打开即玩并支持跨平台离线桌面版 | [产品主页](https://davidzhanghui.github.io/easygame/) · [在线畅玩](https://easygame.zkf15138.workers.dev/) · [GitHub](https://github.com/davidzhanghui/easygame) |
| **轻订** | EasyRSS | Web / PWA · React / TypeScript / IndexedDB (`v1.0.1`) | 纯前端本地优先信笺风 RSS 阅读器，内置 10 套护眼主题与可选自建代理 | [产品主页](https://davidzhanghui.github.io/easyrss/) · [在线 Demo](https://easy-rss.zkf15138.workers.dev) · [GitHub](https://github.com/davidzhanghui/easyrss) |
| **轻邮** | EasyMail | macOS 12+ · Rust + GPUI (`v1.2.1`) | 本地优先多账号桌面邮件客户端，SQLite FTS5 秒搜与 CLI/MCP 归档 | [产品主页](https://davidzhanghui.github.io/easymail/) · [下载发行版](https://github.com/davidzhanghui/easymail/releases/latest) · [GitHub](https://github.com/davidzhanghui/easymail) |
| **轻吧** | EasyBar | macOS 15+ · Pure Swift (`v3.8.5`) | 原生划词悬浮工具条、隐私脱敏 AI 翻译与 12 合一效率工作台 Deck | [产品主页](https://davidzhanghui.github.io/easybar/) · [下载发行版](https://github.com/davidzhanghui/easybar/releases/latest) · [GitHub](https://github.com/davidzhanghui/easybar) |
| **轻雀** | EasyLark | macOS 12+ · Rust + GPUI + Metal (`v2.8.1`) | 纯本地块级文档编辑器，融合画板、Excalidraw 草图、电子表格与多维表 | [产品主页](https://davidzhanghui.github.io/easylark/) · [下载发行版](https://github.com/davidzhanghui/easylark/releases/latest) · [GitHub](https://github.com/davidzhanghui/easylark) |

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
