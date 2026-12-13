# Changelog

All notable changes to Photomosaic are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/);
this project adheres to [Semantic Versioning](https://semver.org/) per `VERSIONING.md`.

## [0.12.1] – 2026-12-13
### Fixed
- Apple TV: when an automatic renewal failed and there was no old signing profile to restore, `tvos/reinstall.sh` crashed before logging the failure or posting its Mac notification, so a lapsed install went unnoticed. It now skips the restore when there is nothing to restore.

## [0.12.0] – 2026-12-03
### Added
- Browser: the Project Dashboard's usage counter (`USAGE.md`, protocol v1) in `js/usage.js`: one anonymous hit per page load, sent with `navigator.sendBeacon`. No cookies, no IP address, and nothing about the photos. `?f=<name>` marks a personal link and `?me=1` stops a browser from reporting; both leave the address bar once stored. The intro screen says visits are counted anonymously.

## [0.11.3] – 2026-11-24
### Changed
- **Browser version online moved to its own address:** https://photomosaic.looking4nature.com/ (a `CNAME` file tells GitHub Pages to serve it there). The old address, https://maralons0.github.io/photomosaic/, redirects to it. Safari keeps one bookmark icon per host, and 7 Fichas shares the old host, so each app now gets its own icon. Because it's a new site, slider settings saved in the browser start fresh once.

## [0.11.2] – 2026-11-21
### Changed
- Browser: the intro screen's export how-to works for any photo app ("Photos in a photo app? Export a folder first"), with the Apple Photos menu as an example, instead of assuming a Mac.

## [0.11.1] – 2026-11-19
### Changed
- All versions: the credit's web address reads https://looking4nature.com (was www.looking4nature.com).

## [0.11.0] – 2026-11-19
### Added
- **Browser version online** at https://maralons0.github.io/photomosaic/ (GitHub Pages, from `main`), for people who can't install apps: they pick a folder of photos and nothing is uploaded. The online copy has no built library, so it offers the folder picker and demo scenes. `.nojekyll` serves the files as they are.
- Browser: a short how-to on the intro screen for exporting an album from Apple Photos to a folder, and a note that photos stay on the computer.
- Browser: the credit in the bottom-right corner, as in the apps. It shows while the mosaic plays and gives way to the controls when they appear.

### Changed
- `tvos/build-mac.sh` builds in a temporary folder that's deleted afterwards, so `dist/` holds only `Photomosaic.app` and the zip (plus `build.log` when a build fails), and no stray copies of the app show up in Spotlight.

## [0.10.0] – 2026-11-19
### Added
- **Mac app**: a native macOS version of the Apple TV app that reads an album, or the newest photos, straight from the Photos library, so it needs no export, library build or local server. It keeps the display's shape (16:10 on most Macs) and has the browser's keys: F full screen, Space pause, N or → next photo, S settings. The display stays awake while it plays. `tvos/build-mac.sh` builds a universal copy into `dist/` (app and zip) to share; it's signed ad hoc, so on another Mac it's allowed once with *Open Anyway*. See `docs/mac.md`.
- Both apps: **Recent photos**, the newest 5,000 photos of the library, at the top of the album list, for people who don't keep albums. It's also the last fallback when no album is found, after the largest library album (100+ photos), which is new too.
- Both apps: a small credit in the bottom-right corner ("Created by Mario Alonso with Claude Code · www.looking4nature.com"; a link on the Mac).

### Changed
- Apple TV: the code the two apps share moved to `tvos/Shared/`; screen shape, atlas slots and texture sizes now follow the screen instead of assuming 16:9 (unchanged on the TV).
- Mac app: zooms in by default (the Apple TV keeps Alternate).

## [0.9.4] – 2026-11-19
### Changed
- Apple TV: going into the background (another app in front), the app frees its loaded photos (~800 MB), keeping only the tile atlas. tvOS closes the largest suspended apps first when memory runs short, so Photomosaic was often closed and started over from the beginning; now it usually resumes where it was. Back in front, the full-size photos around the current spot reload straight away. Both events are noted in the memory log.

## [0.9.3] – 2026-11-12
### Fixed
- Browser: Photomosaic had no icon files of its own (only an inline one for the tab), so Safari's Favorites showed the icon of another app served on `localhost`. It now has the standard favicon kit at the site root (`favicon.ico`, 16/32 px PNGs, `apple-touch-icon.png`), made from the Apple TV app icon, and the README suggests bookmarking `127.0.0.1:8765`, since Safari keeps one icon per host name whatever the port.

## [0.9.2] – 2026-11-10
### Fixed
- Apple TV: the app quit after a few cycles — the system ended it for using too much memory (over its ~2 GB limit). Since 0.8.0 photos are loaded uncropped so smart framing can choose the crop, which made each one larger, and the caches of loaded photos were limited by count (700 at 480 px, 14 at full size). They're now limited by memory (300 MB and 500 MB), and Vision's working memory is freed after each photo is framed. Photos also load at most 2 full-size and 4 at 480 px at a time (they all started together when a cycle began), skipping any no longer needed. The app now settles at about 1.3 GB.

### Added
- Apple TV: a memory log (`Library/Caches/memory.log` in the app's container, a line every 15 s) for diagnosing memory problems from the Mac — see `tvos/PhotomosaicTV/MemoryLog.swift`.

## [0.9.1] – 2026-11-10
### Fixed
- Apple TV: settings such as *Direction* couldn't be changed — on tvOS 27, pickers inside the settings screen don't open their list. Every setting now opens its own list of choices (plain buttons, ✓ on the current one), as the album chooser already did.

## [0.9.0] – 2026-11-08
### Added
- **Smart framing in the browser player**: each photo's crop moves to keep its subject on screen, as on the Apple TV. `build_library.py` finds the subject regions with Apple's Vision framework through the new `tools/framing.swift` helper (macOS; once per photo, cached; ~1 minute for Portfolio's 3,624 photos) and stores them in the manifest. The player works out each crop for the window's actual shape, so it also works on 16:10 screens or odd-shaped windows. New *Photo framing* setting (Smart / Centre), or `?framing=smart|centre`; `--no-framing` skips the analysis. Photos picked or dropped in the browser are cropped centred.

### Changed
- Apple TV: smart framing now covers **every photo in the album**, not just those that fill the screen, since tiles grow large mid-zoom too. After the album loads, the app frames all photos in the background (about 2½ minutes for Portfolio's 3,624, once — results are kept).
- Smart framing, both players: when a narrow subject is too tall for the crop (an animal sitting up in a square photo), the crop keeps its top, where the head usually is, instead of its middle, which cut off the head and the feet. Scenes that span the frame (waterfalls, landscapes) still keep their middle.

## [0.8.0] – 2026-11-08
### Added
- **Smart framing (Apple TV)**: photos are cropped to the 16:9 screen, which trims the top and bottom of 3:2 and portrait shots. The crop now moves up or down just enough to keep each photo's subject in view: a bird near the top edge, a flower at the bottom. Subjects are found on the Apple TV with Apple's Vision framework (faces, where the eye goes, and whole objects, so a second animal or an owl's talons near the edge are kept too) when a photo is about to fill the screen. Its tile, mosaic and full-size version all use the same crop, and each photo is checked once (results kept between launches). New *Photo framing* setting: Smart / Centre.

### Changed
- `tvos/reinstall.sh` shows a Mac notification when an automatic renewal fails (e.g. Xcode signed out of the Apple ID), so it's noticed before the 7-day install expires.

## [0.7.1] – 2026-10-17
### Fixed
- Apple TV: albums couldn't be selected in Settings → Album — tvOS 27 greys out entries grouped inside a picker. The album chooser is now its own screen of plain buttons (Shared albums, My albums, a ✓ on the album playing).

## [0.7.0] – 2026-10-13
### Added
- **Photo captions in the browser player**: while a photo fills the screen during the pause, its date and place fade in at the bottom left (e.g. *August 20, 2017 · Cincinnati, OH*), as on the Apple TV. New *Photo caption* setting (Off / Date / Date & place) in the settings panel, or `?caption=off|date|place`.
- `build_library.py` reads each photo's date and GPS position from its EXIF data and looks up place names with Apple's map service via the new `tools/geocode.swift` helper (macOS; same naming rules as the Apple TV). One lookup per ~1 km area, cached in `library/places.json`, so later builds only look up new areas; `--no-places` skips them. Portfolio: 3,624 photos dated, 3,528 placed, from 518 lookups.

### Changed
- The default Mac library is now built from the **Portfolio** album (full-resolution export).
- City-states read as one name ("Singapore", not "Singapore, SG, Singapore") — browser and Apple TV.

## [0.6.3] – 2026-10-13
### Changed
- Apple TV: the default album is now **Portfolio**, preferring the library album (full resolution, locations kept) over a shared one of the same name. An album picked under the old default ("Nature") is forgotten once so the new default takes effect.
- Apple TV: the album picker groups **Shared albums** and **My albums**, sorts each A–Z, marks the album playing now, and hides albums with fewer than 100 photos (too few for a mosaic).

### Fixed
- Apple TV captions: place lookups that fail are retried instead of being remembered as "no place"; photos within ~1 km share one lookup (fewer requests, no rate limiting); places without a town fall back to the park or natural feature (e.g. *Yellowstone National Park, WY*).

## [0.6.2] – 2026-10-08
### Fixed
- **Browser player could hang at "Loading library…"** with no error when the page wasn't being rendered (background tab, hidden window, device emulation — and likely a screen-saver host): `img.decode()` never settles there, and stuck decodes parked every loading worker. Images no longer wait on `decode()`; full-size photos are still decoded off-thread via `createImageBitmap`, which doesn't depend on rendering. The same stuck decodes could also freeze on-demand tile loading mid-play. Reported from the Looking4Nature integration — see [docs/decode-hang.md](docs/decode-hang.md).
- The loading pool now gives up on any single photo after 30 s, so a future stall skips that photo instead of freezing the whole load.

## [0.6.1] – 2026-10-06
### Changed
- Apple TV remote: **click** pauses/resumes the mosaic and **swipe right** skips to the next photo; **Play/Pause** is left to the system, so it controls Apple Music (or other audio) playing in the background.

### Fixed
- Apple TV: leaving the app with settings open made it reopen on the settings screen with the mosaic paused (and Play/Pause then stopped background music). Settings now close when the app goes to the background.

## [0.6.0] – 2026-10-06
### Added
- **Photo captions (Apple TV)**: while a photo fills the screen during the pause, its date — and place, when the photo has a location — fades in at the bottom left (e.g. *June 30, 2024 · Celina, OH*), and fades out as the next zoom starts. Places come from reverse geocoding the photo's coordinates (no location permission needed), looked up ahead of time and cached. New *Photo caption* setting: Off / Date / Date & place; the settings screen shows how many photos in the album have a location.

## [0.5.2] – 2026-10-06
### Changed
- Apple TV: the rotating tile pool now deals from a **shuffled deck** like the web player, so every photo in the album is used as a tile in turn (at least once every three cycles for Nature's 4,425 photos) instead of by random draw. Match cost is unchanged (1,500 photos per mosaic).

### Fixed
- Apple TV: an album with a single usable photo could crash the planner.

## [0.5.1] – 2026-10-06
### Fixed
- Apple TV: the system screen saver could start during playback. The app now re-asserts "keep the screen awake" whenever it becomes active and every minute while running.

## [0.5.0] – 2026-10-06
### Added
- **Apple TV app** (`tvos/`): a native Swift/Metal version of the player that reads photos straight from iCloud Photos on the Apple TV — including shared albums such as Nature — with no Mac, server or export. See [docs/appletv.md](docs/appletv.md).
  - Zoom in / out / alternate with seamless cycles; the next mosaic is built in the background while the current zoom plays.
  - Micros in a GPU texture atlas (one draw call for all small tiles); 480 px and full-size versions stream from iCloud on demand.
  - Settings screen on the remote's Back button: album picker, direction, grid size, zoom duration, pause, colour blend — remembered between launches. Play/Pause pauses (with a badge), click skips ahead.
  - Layered parallax app icon and Top Shelf images (`tvos/tools/make_icons.py`, abstract artwork).

## [0.4.0] – 2026-10-05
### Added
- **Zoom-out mode**: each photo shrinks into a tile of the next photo's mosaic, which then resolves into that photo — the reverse of the original dive. **Alternate** switches direction every cycle. Set it in the settings panel (*Direction*) or with `?direction=in|out|alternate`.
- The outgoing photo is placed in the central cell whose colours best suit it, so it blends into the new mosaic; tiles that appear large when zooming out are pre-loaded during the pause.

### Changed
- The photo for the next mosaic is chosen (and pre-loaded) a cycle ahead.

## [0.3.0] – 2026-10-05
### Added
- **Big-library support** (tested with 6,500 photos): each mosaic is built from the next 1,500 photos of a shuffled deck (**rotating pool**), so build time stays bounded (~0.3 s at 150 × 150) and every photo comes round.
- **Lazy loading**: only a 64 px version of each photo stays in memory; 128 px, 320 px and full-size versions load as tiles grow on screen, held in size-limited LRU caches.
- **`?lib=<folder>`** picks a library built with `build_library.py --out <folder>`, so several libraries (e.g. a shared album) can live side by side.

### Changed
- `build_library.py` no longer caps libraries at 1,500 photos by default (`--limit` is still available).
- Script URLs carry the version (`?v=`), so browsers pick up new releases instead of running cached code.

### Fixed
- Dropped frames when full-size photos first appear late in the zoom: they're now decoded up front (`ImageBitmap`) and pre-uploaded to the GPU.

## [0.2.0] – 2026-10-05
### Changed
- **Softer photo → mosaic reveal**: the crossfade now follows on-screen tile size instead of time, dissolving the photo while tiles grow from their starting size to ~40 px — so the mosaic emerges from barely-visible specks rather than popping in.
- **Finer grids**: grid size now goes up to 200 × 200 (default 100, was 60), so tiles start much smaller.

### Added
- Pre-rendered mosaic texture: while tiles are small, the whole mosaic is drawn as one image, keeping fine grids smooth (~1–2 ms per frame at 150 × 150).

## [0.1.0] – 2026-10-05
### Added
- **Recursive mosaic zoom player** (`index.html`): a photo dissolves into a mosaic of other photos, the camera zooms into one tile until it fills the screen, and the cycle repeats seamlessly.
- **Photomosaic matcher**: 2×2-quadrant CIELAB features, nearest-match tiles, no-repeat spacing and a reuse penalty; cells and tiles share the screen's aspect ratio.
- **Three photo sources**: pick or drop a folder/photos in the browser, a pre-built library, or procedurally painted demo scenes.
- **`tools/build_library.py`**: turns a Photos export into `library/` (inline thumbnails + tile and full-size JPEGs); incremental, with `--prune` and `--limit`.
- Settings panel (grid size, zoom duration, pause per photo, colour blend, repeat spacing), URL overrides, keyboard shortcuts, `?saver=1` / `?demo=1` modes for screen-saver wrappers.
