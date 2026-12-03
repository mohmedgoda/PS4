/* Explicit interface + Mario audio assets.
 * v6.0.0: HOST EDITION — the host function is BUILT (owner order
 * 2026-12-02). New: assets/host.js (GodaHost classifier — 37 firmware
 * versions, adapted from MOHANDSCO device.js), assets/host-theme.css
 * and assets/host-identity.js (GODA WORLD presentation for the chain
 * pages). The engine (g2all/ + 505/ + 672/ + 672goldhen/ +
 * 900goldhen/ + 900v3/ + restore/, 305 files) is cached via its own
 * AppCache manifests, NOT by this service worker (the SW caches the
 * 29 UI + 11 audio files only, as in v5.3.0 — the fetch handler
 * passes engine requests through untouched).
 * v6.0.1: EGYPTIAN IDENTITY ON THE CHAIN PAGES (owner report
 * 2026-12-02: the v6.0.0 chain page showed text-only identity).
 * assets/host-identity.js now injects the pharaoh hero
 * (assets/hero/hero-idle.png) into the identity header;
 * assets/host-theme.css paints the pyramids world
 * (assets/worlds/pyramids.jpg) faintly behind the header under a
 * dark overlay. Both images are listed in the 10 AppCache
 * manifests so they work offline on the PS4. The SW file list is
 * unchanged (both images were already cached); only the version
 * string moves to v6.0.1 so the SW picks up the new host files.
 * v6.0.3: AMBIENT MOTION (owner report 2026-12-02 ~20:46 EET,
 * screenshots: the v6.0.2 scene looked frozen on his desktop —
 * "ثابتة زي غير متحركة"). Measured: the animations ran, but the
 * hero moved only ~4px and the clouds ~1px in 4.5s — invisible to
 * the eye. Motion strengthened in host-theme.css (hero -16px /
 * scale 1.03, clouds ±140px in 40s/55s, sweep ±18% in 26s, shimmer
 * .15-.75 in 4s) + 4 golden dust motes (.goda-dust, injected by
 * host-identity.js). No new assets; the SW file list is unchanged;
 * only the version string moves to v6.0.3 so the SW picks up the
 * new host files. The manifest comment moves to v6.0.3 as well.
 * v6.1.0: SEAMLESS EGYPTIAN CINEMA (owner brief 2026-12-03) — the
 * home journey is now one continuous camera (camZoom/camPan are pure
 * functions of elapsed time; the old drift depended on the world
 * index and jumped at every boundary); lighting crossfades with the
 * worlds during the 1.2s blends; a horizon haze layer drifts at half
 * camera speed (depth); particles carry a far/near depth; the
 * cinematic is isolated from every UI function (kill-switch
 * ?nocine=1, auto-disable after 3 paint errors, null-context guard);
 * the next world preloads two ahead. Timeline unchanged (7 x 4s
 * inside 30s, blends inside the 30s, ambient motion after arrival).
 * No new assets; the SW file list is unchanged; only the version
 * string moves to v6.1.0 so the SW picks up the new world files.
 * The manifest comment moves to v6.1.0 as well.
 * Audio unchanged from v5.0.0 (original Retro Orchestral + Chiptune).
 * Mario audio system only (owner decision 2026-11-29).
 * No recitation in this project; the recitation stays in MOHANDSCO only. */
var GODA_UI_VERSION="v6.1.0";
var GODA_UI_FILES=["index.html", "status.html", "offline.html", "error.html", "about.html", "source-menu.html", "404.html", "assets/world.css", "assets/world.js", "assets/audio.js", "assets/cache-list.js", "assets/brand-config.json", "assets/host.js", "assets/host-theme.css", "assets/host-identity.js", "assets/worlds/pyramids.jpg", "assets/worlds/citadel.jpg", "assets/worlds/bibliotheca.jpg", "assets/worlds/qaitbay.jpg", "assets/worlds/tower.jpg", "assets/worlds/abusimbel.jpg", "assets/worlds/aswan.jpg", "assets/hero/hero-idle.png", "assets/hero/hero-run1.png", "assets/hero/hero-run2.png", "assets/hero/hero-jump.png", "assets/hero/hero-land.png", "assets/hero/hero-celebrate.png", "assets/hero/hero-portrait.png"];
var GODA_MARIO_AUDIO_ENABLED=true;
var GODA_AUDIO_FILES=["assets/audio/music.mp3", "assets/audio/sfx-jump.mp3", "assets/audio/sfx-coin.mp3", "assets/audio/sfx-stomp.mp3", "assets/audio/sfx-win.mp3", "assets/audio/sfx-lose.mp3", "assets/audio/sfx-load.mp3", "assets/audio/sfx-select.mp3", "assets/audio/sfx-confirm.mp3", "assets/audio/sfx-transition.mp3", "assets/audio/sfx-arrival.mp3"];
