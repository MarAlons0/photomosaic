# Photomosaic — Backlog
_Last updated: 2026-11-24_

## 🔴 High
- [ ] **Verify in WebViewScreenSaver** — confirm `file://…/index.html?saver=1` runs as a macOS screen saver; fall back to a localhost server if not. The decode hang that produced the same blank page is fixed in v0.6.2 ([docs/decode-hang.md](docs/decode-hang.md)). `[chore]`

## 🟡 Medium
- [ ] **Matcher in a Web Worker** — keep mosaic building off the main thread for 200-row grids; less urgent once the rotating pool caps the match size. `[feature]`
- [ ] **Direct Photos export helper** — script using `osxphotos` to export an album straight into `library/`. `[feature]`
- [ ] **Weekly Usage Statistics** — weekly count of people other than me who use the web app; ideally who, how and when as well. `[feature]` 🤖 2026-12-03

## 🟢 Low / Nice to have
- [ ] **Native `.saver` bundle** — Swift/ScreenSaver.framework port for smoother playback. `[idea]`

## ✅ Shipped
- [x] **Own host** — online version at photomosaic.looking4nature.com; see [docs/own-host.md](docs/own-host.md) — v0.11.3
- [x] **Mac app** — native macOS app reading Apple Photos, shares the Apple TV code; see [docs/mac.md](docs/mac.md) — v0.10.0
- [x] **Favicon kit** — standard kit at the site root per `FAVICON.md` — v0.9.3
- [x] **Smart framing (browser)** — subject regions baked into the library on the Mac — v0.9.0
- [x] **Smart framing** — crop follows each photo's subject (Apple TV, Vision saliency) — v0.8.0
- [x] **Loading can hang at 0%** — decode() no longer blocks loading; per-photo pool timeout — v0.6.2
- [x] **Photo caption (browser)** — dates and Apple place names baked in at build time — v0.7.0
- [x] **Photo caption** — date and place while a photo fills the screen (Apple TV) — v0.6.0
- [x] **AppleTV version** — native tvOS app reading iCloud Photos; see [docs/appletv.md](docs/appletv.md) — v0.5.0
- [x] **Zoom-out mode** — plus Alternate — v0.4.0
- [x] **Rotating tile pool** — v0.3.0
- [x] **Lazy-load tile images** — v0.3.0
- [x] **Try it with a real Photos export** — 618 photos, defaults tuned — v0.2.0
- [x] **Softer reveal + finer grids** — tile-size-based crossfade, grids up to 200 — v0.2.0
- [x] **Recursive mosaic zoom player** — v0.1.0
- [x] **Photomosaic matcher** — v0.1.0
- [x] **Library builder script** — v0.1.0
