<div align="center">
  <img src="docs/assets/brand-mark.svg" width="88" height="88" alt="Easy Series" />
  <h1>Easy Series · 轻系列</h1>
  <p><strong>Local-first, restrained, native-speed open-source software by David (@davidzhanghui)</strong></p>
  <p>
    <a href="README_ZH.md">简体中文</a> &nbsp;·&nbsp;
    <a href="https://davidzhanghui.github.io/easy-series/">GitHub Pages</a> &nbsp;·&nbsp;
    <a href="https://easy-series.zkf15138.workers.dev">Cloudflare Workers</a>
  </p>
</div>

---

**Easy Series (轻系列)** is the unified personal showcase for David's 7 local-first open-source applications across macOS, iOS, and Web. Every project prioritizes user ownership, zero mandatory cloud accounts, clean visual restraint, and native runtime performance.

## Applications

| Product | Chinese Name | Platform & Stack | Highlights | Links |
| :--- | :--- | :--- | :--- | :--- |
| **EasyLib** | 轻阅 | iOS 17+ · SwiftUI / SwiftData | Zero-dependency native e-book reader (EPUB/PDF/TXT), feed subscriptions & 3-protocol AI companion | [Site](https://davidzhanghui.github.io/easylib/) · [Repo](https://github.com/davidzhanghui/easylib) |
| **EasyBook** | 轻书 | Web · Self-Contained Static HTML | 42 books & 777 question-driven deep teardowns with 12 reading palettes & Mermaid maps | [Site](https://davidzhanghui.github.io/easybook/) · [Read](https://easybook.zkf15138.workers.dev/) · [Repo](https://github.com/davidzhanghui/easybook) |
| **EasyGame** | 轻游 | Web & Desktop · Vanilla JS / Tauri v2 (`v0.1.17`) | 31 dependency-free classic mini-games playable offline in browser & desktop | [Site](https://davidzhanghui.github.io/easygame/) · [Play](https://easygame.zkf15138.workers.dev/) · [Repo](https://github.com/davidzhanghui/easygame) |
| **EasyRSS** | 轻订 | Web / PWA · React / TypeScript / IndexedDB (`v1.0.1`) | Pure frontend editorial RSS reader with 10 eye-care themes & self-hosted proxy | [Site](https://davidzhanghui.github.io/easyrss/) · [Demo](https://easy-rss.zkf15138.workers.dev) · [Repo](https://github.com/davidzhanghui/easyrss) |
| **EasyMail** | 轻邮 | macOS 12+ · Rust + GPUI (`v1.2.1`) | Local-first multi-account email client with SQLite FTS5 search & CLI/MCP | [Site](https://davidzhanghui.github.io/easymail/) · [Release](https://github.com/davidzhanghui/easymail/releases/latest) · [Repo](https://github.com/davidzhanghui/easymail) |
| **EasyBar** | 轻吧 | macOS 15+ · Pure Swift (`v3.8.5`) | Selection floating toolbar, privacy-masked AI translation & 12-module Deck | [Site](https://davidzhanghui.github.io/easybar/) · [Release](https://github.com/davidzhanghui/easybar/releases/latest) · [Repo](https://github.com/davidzhanghui/easybar) |
| **EasyLark** | 轻雀 | macOS 12+ · Rust + GPUI + Metal (`v2.8.1`) | Local-first block document editor with boards, Excalidraw sketches, sheets & databases | [Site](https://davidzhanghui.github.io/easylark/) · [Release](https://github.com/davidzhanghui/easylark/releases/latest) · [Repo](https://github.com/davidzhanghui/easylark) |

## Structure & Deployment

The site is a zero-build static page in [`docs/index.html`](docs/index.html) served directly on GitHub Pages (`main /docs`) and Cloudflare Workers Assets (`wrangler.jsonc`).

```bash
# Preview locally
python3 -m http.server -d docs 4173

# Deploy to Cloudflare Workers
npx wrangler deploy
```

## License

MIT © [davidzhanghui](https://github.com/davidzhanghui)
