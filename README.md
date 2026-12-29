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
| **EasyLib** | 轻阅 | iOS / iPadOS 17+ · SwiftUI / SwiftData | Zero-dependency warm editorial reader, AIHOT/RSS-to-EPUB, 4-protocol AI (incl. Gemini) & offline metaphysics | [Site](https://easylib.zkf15138.workers.dev/) · [Repo](https://github.com/davidzhanghui/easylib) |
| **EasyBook** | 轻书 | Web · Self-Contained Static HTML | 47 books & 409 question-driven deep teardowns with 12 reading palettes & Mermaid maps | [Site](https://easybook.zkf15138.workers.dev/) · [Repo](https://github.com/davidzhanghui/easybook) |
| **EasyGame** | 轻游 | Web & Desktop · Vanilla JS / Tauri v2 (`v0.1.19`) | 30 dependency-free classic mini-games playable offline in browser & desktop | [Site](https://easygame.zkf15138.workers.dev/) · [Release](https://github.com/davidzhanghui/easygame/releases/latest) · [Repo](https://github.com/davidzhanghui/easygame) |
| **EasyMail** | 轻邮 | macOS 12+ · Rust + GPUI (`v1.2.1`) | Local-first multi-account email client with SQLite FTS5 search & CLI/MCP | [Site](https://easymail.zkf15138.workers.dev/) · [Release](https://github.com/davidzhanghui/easymail/releases/latest) · [Repo](https://github.com/davidzhanghui/easymail) |
| **EasyBar** | 轻吧 | macOS 15+ · Pure Swift (`v3.10.2`) | Violet selection toolbar, privacy-masked AI, editable snap stickers, NVMe SMART & 12-module Deck | [Site](https://easybar.zkf15138.workers.dev/) · [Release](https://github.com/davidzhanghui/easybar/releases/latest) · [Repo](https://github.com/davidzhanghui/easybar) |
| **EasyLark** | 轻雀 | macOS 12+ · Rust + GPUI + Metal (`v2.8.8`) | Local-first block document editor with boards, Excalidraw sketches, sheets & databases | [Site](https://easylark.zkf15138.workers.dev/) · [Release](https://github.com/davidzhanghui/easylark/releases/latest) · [Repo](https://github.com/davidzhanghui/easylark) |
| **EasyChat** | 轻聊 | iOS 17+ & macOS 14+ · Swift 6 + Go | Zero-retention E2EE 1-on-1 chat (Signal libsignal v0.110.0), destroy-on-ack relay & 10 MB R2 chunks | [Site](https://easychat.zkf15138.workers.dev/) · [Repo](https://github.com/davidzhanghui/easychat) |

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

## Catalog sync

[GitHub Actions](https://github.com/davidzhanghui/easy-series/actions/workflows/sync.yml) runs daily at 01:17 UTC. It validates four stable releases, the game count at the EasyGame release tag, and the EasyBook catalog totals. EasyLib, EasyChat, descriptions and artwork remain manual.

The bot opens or reuses a PR from `automation/catalog-sync` for both READMEs and the homepage. A read-only job regenerates the expected Git tree from the original main commit. Only a matching bot PR with unchanged head and base can be squash-merged. The workflow deletes the merged branch and keeps failed PRs for inspection. If the pending branch differs from the expected update, resolve it before retrying. After merging or when the catalog is current, the workflow verifies both sites against main and refreshes stale pages. A manual run forces both refreshes.

The Worker fetches only the homepage from main, verifies SHA-256 and stores it in HOME KV with a bundled fallback. Configure the same `EASY_SERIES_REFRESH_KEY` secret on the Worker and in Actions. For changes to other assets or Worker code, run `npx wrangler deploy` and dispatch the workflow.

With Node.js 22+ and an authenticated GitHub CLI, use `node scripts/sync.mjs --check` to detect drift or `node scripts/sync.mjs --write` to update local files.
