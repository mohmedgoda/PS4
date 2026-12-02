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
 * v6.0.2: CINEMATIC IDENTITY ON THE CHAIN PAGE (owner brief
 * 2026-12-02: the v6.0.1 chain page was still a small header on a
 * blue page of boxes). g2all/index.html is now a full-screen
 * cinematic scene: the Aswan world (assets/worlds/aswan.jpg) as
 * the page background, an ambient stage (clouds, gold light sweep,
 * Nile shimmer, large breathing pharaoh hero) and a royal 3D logo
 * injected by assets/host-identity.js; the blue boxes and repeated
 * gold borders are gone; the page headline is set from the real
 * GodaHost state (no static "جهازك جاهز" claim). The Aswan image
 * is added to the 10 AppCache manifests so the scene works offline
 * on the PS4. The SW file list is unchanged (aswan.jpg and the host
 * files were already cached); only the version string moves to
 * v6.0.2 so the SW picks up the new host files.
 * Audio unchanged from v5.0.0 (original Retro Orchestral + Chiptune).
 * Mario audio system only (owner decision 2026-11-29).
 * No recitation in this project; the recitation stays in MOHANDSCO only. */
var GODA_UI_VERSION="v6.0.2";
var GODA_UI_FILES=["index.html", "status.html", "offline.html", "error.html", "about.html", "source-menu.html", "404.html", "assets/world.css", "assets/world.js", "assets/audio.js", "assets/cache-list.js", "assets/brand-config.json", "assets/host.js", "assets/host-theme.css", "assets/host-identity.js", "assets/worlds/pyramids.jpg", "assets/worlds/citadel.jpg", "assets/worlds/bibliotheca.jpg", "assets/worlds/qaitbay.jpg", "assets/worlds/tower.jpg", "assets/worlds/abusimbel.jpg", "assets/worlds/aswan.jpg", "assets/hero/hero-idle.png", "assets/hero/hero-run1.png", "assets/hero/hero-run2.png", "assets/hero/hero-jump.png", "assets/hero/hero-land.png", "assets/hero/hero-celebrate.png", "assets/hero/hero-portrait.png"];
var GODA_MARIO_AUDIO_ENABLED=true;
var GODA_AUDIO_FILES=["assets/audio/music.mp3", "assets/audio/sfx-jump.mp3", "assets/audio/sfx-coin.mp3", "assets/audio/sfx-stomp.mp3", "assets/audio/sfx-win.mp3", "assets/audio/sfx-lose.mp3", "assets/audio/sfx-load.mp3", "assets/audio/sfx-select.mp3", "assets/audio/sfx-confirm.mp3", "assets/audio/sfx-transition.mp3", "assets/audio/sfx-arrival.mp3"];
