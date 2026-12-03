# GODA WORLD — DESIGN LOCK v2.0

الهوية البصرية ثابتة: شعار ATARI أعلى جميع الصفحات، GODA WORLD، توقيع Mohamed Gouda / محمد جودة وحقوق تصميم الواجهة واللعبة الجديدة © 2026، عالم منصات Pixel Art بسماء زرقاء، مواسير خضراء، بلوكات ذهبية، لوحات كريمية وHUD داكن. لا استبدال بالزجاج أو النيون أو فيديو أو صورة ثابتة. العلامات التجارية لأصحابها ولا شراكة رسمية.

- المرجع المعتمد الحالي: docs/previews_v2/، مع بقاء docs/previews/ للمرجع التاريخي. ملفات hero.svg وatari.svg مطابقة بايتيًا لـV1. لا تغيّر رسوم الشخصية أو شعار Atari أو التوقيع أو ألوان العالم. يسمح فقط بإصلاحات الأداء، قابلية الاستخدام والمقاسات التي تحفظ الهوية.
- جميع الصفحات العشر تستخدم نفس header/nav/footer/game world. الرئيسية وكل صفحات سطح المكتب يجب أن تناسب 1920×1080 و1280×720 و1366×768، والموبايل يسمح بتمرير عمودي فقط.
- اللعبة فعلية، ثلاث مراحل، عملات، أعداء، حفر، فيزياء وقفز، تحكم لمس ولوحة مفاتيح وGamepad عند توفره، Auto/Manual، Pause وReset. لا تحذف الميزات.
- شاشة التحميل 0–100 مبنية على تحميل موارد الواجهة الناجح، لا نسبة تعديل نظام أو ادعاء نتيجة جهاز. عند الخطأ لا تصل إلى 100%.
- الصوت مستقل اختياريًا ومقيد بمتصفح PS4؛ Replay وMute منفصلان. لا تخلط التلاوة بمؤثرات اللعبة، ولا تعتمد على تجاوز سياسات autoplay. لا تفعّل الصوت دون تسجيل مصرح به.
- نظام Offline مستقل ونسخي ومقيد بموارد الواجهة فقط، ولا يعلن الجاهزية قبل فحص اكتمال الموارد. لا تتدخل في كاش مواقع أخرى. لا تحذف حقوق المطورين أو تخترع توافقًا غير مثبت.
- المشروع مستقل عن MOHANDSCO؛ جميع المسارات نسبية، والنشر المستهدف /PS4/. لا محرك تعديل أو payload ضمن هذه الحزمة، ولا ادعاء قبول مادي.

## تعديل الصوت v2.1.0 — قرار المالك 2026-11-29
نظام ماريو الصوتي فقط: موسيقى 8-bit أصلية ومؤثرات من تأليف المشروع، بدون تسجيلات أو ألحان Nintendo وبدون تلاوة في GODA WORLD. التلاوة تبقى في MOHANDSCO فقط. باقي بنود القفل كما هي.

## v2.2.0 — Fullscreen World (owner order 2026-11-29)
- The website IS the game: the living world canvas covers the whole viewport on every page; traditional boxes/containers removed; content floats over the world as signs, blocks and pipes.
- One scene per page inside the same identity: green (home/play/loading), castle (status), underground (settings), instruction room (help), night (offline), game over (error), credits (about/rights).
- Controller-first input (input.js): keyboard + Gamepad API + click/touch, separate MENU and PLAY modes, X confirms/jumps, O goes back, Start toggles modes; anti-double-fire guard (120 ms action stamp + 300 ms click suppression) and 200 ms jump buffering.
- HUD: PLAYER / WORLD / COINS / LIVES / NETWORK / FW on every page.
- Settings is an in-world menu list (music, SFX, volume, autoplay, difficulty, reset, back), saved in localStorage.
- Audio: + select/confirm SFX (9 audio files total), SFX on/off setting.
- TV lock: no scrolling and no overflow at 1280x720 / 1366x768 / 1920x1080; mobile keeps vertical scroll.
- Identity, palette, assets, rights and MOHANDSCO separation unchanged.

## v3.0.0 — CINEMATIC RETRO EXPERIENCE (2026-11-29)
- Concept correction: NOT a playable game, NOT a dashboard, NOT a gaming platform. A short-use interface (~30 s): a full-screen Pixel Art world, an automatic cinematic run, and a castle final screen with the REAL device status.
- REMOVED: navigation menu (HOME/PLAY/LOADING/STATUS/SETTINGS/HELP), HUD (PLAYER/WORLD/COINS/LIVES/NETWORK/FW), game card + all game controls (AUTO/PAUSE/RESET/JUMP/arrows), lives counter, level selection, settings boxes, all unnecessary buttons. Pages deleted: game.html, loading.html, settings.html, help.html. Engines deleted: assets/game.js, assets/input.js, assets/settings.js, assets/load.js.
- KEPT: Atari logo (bigger, top), GODA WORLD title, Mohamed Gouda signature, footer rights links (about / source-menu / offline), the 8-bit music + SFX system (audio.js unchanged), the UI offline cache (own cache names), device detection (real status only), all mandatory rights and warnings.
- NEW: assets/cinematic.js — a light scripted timeline (~30 s, no input, no physics, no collisions): the character runs across the world, jumps 4 pipes, collects 14 coins, passes 3 golden blocks, reaches the castle. Parallax: clouds 0.15x, hills 0.4x, ground 1.0x. The run advances only while the page is visible; reduced motion skips to the final screen after a short beat.
- FINAL SCREEN (status.html, castle scene): ATARI logo, GODA WORLD, the REAL status message as the hero (PS4 firmware when really detected, otherwise "افتح من متصفح PS4..."), Mohamed Gouda signature, status-appropriate SFX (win when firmware detected, confirm otherwise). Reaching the castle is NOT proof of any device action — stated on the page.
- Sound control: one minimal corner control (music toggle + mute + volume) on every page; nothing else interactive.
- Pages (7): index (cinematic), status (final castle), offline (night), error (game over), about (credits), source-menu (rights), 404 (new, green). Cache v3.0.0: 14 UI + 9 audio = 23 files.
- TV lock: no scrolling or clipping at 1280x720 / 1366x768 / 1920x1080; mobile keeps vertical scroll. Identity, palette, assets, rights and MOHANDSCO separation unchanged.

## v3.0.1 — visual fixes (2026-11-29, same session)
- Character feet exactly on the ground line (WALK_Y 178); character centred on screen (x=240) so it stays visible on portrait phones where the canvas is cover-cropped.
- Sound control moved to the top corner (top-left on desktop/TV, top-right stacked vertically on mobile) — it no longer covers the footer signature or the ATARI logo on any size.
- Static floating coins removed from castle/night/credits/green scenes — they overlapped the centred hero text. Coins exist only inside the cinematic run now.
- Cache v3.0.1, 23 files (14 UI + 9 audio). All other v3.0.0 rules unchanged.

## v4.0.0 — The Golden Kingdom (2026-11-29)
Design source: GODA_WORLD_V4_MUSE_DESIGN.zip (reference package). Canvas-drawn Pixel Art kingdom, giant GODA WORLD wordmark, ATARI brandmark (inline SVG), chapter tracker, castle final screen, Mohamed Gouda signature, fan-project note. No menus, no HUD, no gameplay; automatic ~30s run then the castle. Audio system unchanged (original 8-bit music + SFX). DESIGN REVIEW removed from production. Cache v4.0.0: 11 UI + 9 audio = 20 files. MOHANDSCO untouched.

## v5.0.0 — Next Generation 2026 (2026-11-30)
- Visual leap V4 → V5: pre-rendered 2.5D cinematic backgrounds (4 worlds, generated for the project) replace the code-drawn Pixel Art scenes; the original code-drawn hero (red cap + brass goggles, red scarf, brown vest + gold star medallion) is bigger and clearer; Canvas 2D only, no 3D engine.
- Four ACTUALLY different worlds: I Emerald Valley (green, morning, waterfall), II The Highlands (snow, waterfalls, fog, wooden crates), III Golden Road (amber sunset, columns, leaves), IV Royal Castle (purple-gold sunset, flags, torches, red carpet). Each has its own background JPG, ground style, particles and lighting.
- Timing engine fix (§08): the V4 frame-count clock is gone. The journey is a pure function of ACTUAL ELAPSED VISIBLE TIME: elapsed=(now-t0-hiddenMs)/1000, hidden time excluded via visibilitychange. Verified: 30.03–30.08s across 3 runs (spread 0.04s), 30.22s under 4x CPU throttle, 60 FPS at 1080p. The 71.46%@30s and 126.8s defects are closed.
- Final hold (spec change from V4 auto-nav): at ≥30s the intro fades out and the #final-status plaque appears on the home page (real device status + "نهاية العرض فقط" warning + actions); the hero stays in victory at the gate; NO navigation, NO auto-replay. status.html remains the standalone final-status page.
- Audio v5.0.0: new original 32.00s Retro Orchestral + Chiptune music (16 bars, 120 BPM, square lead + triangle harmony + pad + bass + timpani) + transition (0.70s) and arrival (1.35s) SFX; all 8 previous SFX unchanged. Lease/prefs/autoplay/mute/volume logic unchanged. No recitation.
- Adaptive quality (auto, no UI): ULTRA / BALANCED / COMPATIBILITY from real FPS (3s windows; first evaluation may set ULTRA, later only downgrades). Affects particles, rays/fog, Ken Burns only — same visual identity.
- brand-config.json: identity config separated from the engine (brand, subtitle, signature, colors, background/character/audio assets, worlds, licenses, services []). Changing identity later needs no engine reprogramming. Contact information: null, services: [] (personal edition).
- loading.html NOT recreated: the 0–3s intro reveal IS the loading state (spec §18 lists Loading but also forbids restoring deliberately deleted pages; v3 removed it for the same reason).
- Cache v5.0.0: 16 UI + 11 audio = 27 files. Mobile fix: audio controls raised to bottom 17% and the chapter tracker re-centred (left 50%) on ≤700px — 0 overlap at chapters I and IV, 0 at the final hold.
- MOHANDSCO untouched. No engines/payloads modified. No fake progress: the journey bar is cinematic progress only.

## v5.1.0 — THE EGYPTIAN KINGDOM (2026-11-30)
- Seven Egyptian worlds replace the four v5.0 worlds (same ~30s journey: intro 0–2s + 7 worlds × 4s + final hold at 30s): Pyramids of Giza, Cairo Citadel, Bibliotheca Alexandrina, Qaitbay Citadel, Cairo Tower, Abu Simbel, Aswan. Backgrounds are the owner's update-pack images (JPEG 1600×900 q82); the Bibliotheca sky watermark was healed with a blurred sky patch (invisible). The v5.0 backgrounds are preserved in the v5.0 backup, not cached.
- Hero: the developed 3D hero extracted from the owner's reference sheet (IDLE / RUN / JUMP / VICTORY sprites + portrait, in assets/hero/). The code-drawn v5.0 hero is retired (a compact code figure remains as a load fallback only). The run sprite is one mid-stride frame; the run is sold by bob + scrolling world + dust. NO ground strip in v5.1 — the scenes carry their own carved platform; the hero stands on its top edge (GROUND 0.80) and the background is anchored to that line at every zoom (paint zoom pivots on the ground line; Ken Burns drift is horizontal only).
- Per-world particles (sand / lantern glow / pages / sea spray / city lights / embers / petals) and lighting (sun rays / amber wash / sea blue / mist / dusk purple / golden / sunset). Static pages: status→Aswan (victory), offline→Pyramids+night, error→Qaitbay+red dusk, about→Cairo Tower + hero portrait shot, sources→Bibliotheca+dusk, 404→Abu Simbel.
- Audio UNCHANGED from v5.0.0 (original 32s Retro Orchestral + Chiptune + 10 SFX) — the update-pack brief allows keeping it, and the v5.1 mandate is visual-only. brand-config.json updated (7 worlds, hero sprite files, Egyptian theme). Cache v5.1.0: 24 UI + 11 audio = 35 files.
- No settings/game pages restored (deliberately deleted in v3; the update-pack brief's generic page list does not override the owner's standing decision). No services section (none exists; personal edition, services []). MOHANDSCO untouched. No engines/payloads modified. No fake progress: the journey bar is cinematic progress only.

## v5.2.0 — FUNCTION FIRST (2026-11-30)
Scope correction, not a redesign: the project is a cinematic interface with device-version detection, NOT a game and NOT a host. The Egyptian design (7 worlds, 3D hero, music, identity) is a visual layer over the core functions and must never delay or disrupt them. No gameplay, no level selection, no jump/movement buttons, no scoring, no attempts counter, no game menus, no traditional settings panel, no forced waiting for the cinematic.
Changes: (1) STATUS FIRST — the final plaque's device text is set at load (was gated behind the 30s hold); a "الحالة" link was added to the footer of all 7 pages so the full status page is one tap away from load; the status page no longer plays a 'win' sound for mere firmware detection (plain 'confirm' only). (2) PERFORMANCE — world images load lazily (current + next only; the old PS4 WebKit decoded all 7 JPEGs up front); a real PS4 browser starts in the COMPAT lightweight mode (was 'balanced'); in COMPAT the canvas paints every other frame (~30fps) and the quality engine counts only painted frames. (3) Cache v5.2.0 (same 35 files). MOHANDSCO untouched. Backup: ~/workspace/goda-world/backups/goda-world-v5.1-101f7eb/.

## v5.3.0 — PHARAOH EDITION (2026-11-30)
Final project correction (owner brief 2026-11-30 23:21 EET): the audit finding is accepted — GODA WORLD was a cinematic-only interface and the GoldHEN function never existed; the missing function is NOT treated as a fix or a restoration. Visual update from the owner's V2 pack (GODA_WORLD_PHARAOH_V2_MUSE_LIGHT): the pharaoh hero REPLACES the old hero completely — transparent PNGs, 6 poses (idle / run1 / run2 / jump / land / celebrate) + portrait; the run is a real 2-frame cycle (frames swap at the bob's foot-strike); land and celebrate are real sprites. The 7 worlds are UNCHANGED — the V2 pack's world images are pixel-identical to the v5.1 masters (mean abs diff 0.62–0.81/255, JPEG noise only), so the current world JPGs were kept. FUNCTION LOCK (§02): the status page gains a functions-status panel — live status for the available functions (offline cache via the SW report, audio via a load check) and GoldHEN / activation recorded as NOT AVAILABLE. FUNCTION FIRST preserved (status at load, PS4 COMPAT start, lazy worlds, no 'win' for detection). Cache v5.3.0: 26 UI + 11 audio = 37 files. MOHANDSCO untouched. Backup: ~/workspace/goda-world/backups/goda-world-v5.2-d3fb946/.

## v6.0.0 — HOST EDITION (2026-12-02)
Owner order 2026-12-02 11:13 EET — REVERSES the 30 Nov 2026 decision (do NOT build the host function): build the host function into GODA WORLD. Same design (7 Egyptian worlds, pharaoh hero, ~30s cinematic, Mario audio); same features as MOHANDSCO exactly (firmware detection + routing + exploit chain + GoldHEN activation + payload menu). Engine copied byte-identical from the owner's MOHANDSCO repo (work/mohandsco-v9-phase2, HEAD afb857e): g2all/ (PSFree/Lapse 7.00-9.60, Lapse 10.00-11.52, afterglow 12.00-14.02, GoldHEN v2.4b18.14) + 505/ + 672/ + 672goldhen/ + 900goldhen/ + 900v3/ (per-firmware payload menus, "خيارات متقدمة (تقنية)") + restore/ — 305 files, ~60 MB. Engine code NOT modified. Presentation only re-skinned: assets/host.js (GodaHost classifier — same 37 versions/methods as MOHANDSCO device.js, relative /PS4/ targets), assets/host-theme.css + assets/host-identity.js (GODA WORLD header/badge/watchdog for the chain pages), absolute /MOHANDSCO/ paths rewritten to relative paths in 31 engine files, manifests' 9 MOHANDSCO asset lines replaced by the 3 GODA WORLD presentation files (the 6 MOHANDSCO brand/font assets dropped; ../img.jpg + ../style.css removed — host-theme.css covers the styling). g2all/index.html: title + post section re-skinned to GODA WORLD (no MOHANDSCO services/contacts/logo). Activation UI (world.js): the "ابدأ التفعيل" button appears in the intro as soon as a supported firmware is detected (status-first, no waiting for the 30s cinematic; it stays visible through the dim phase and fades with .intro.done at 30s, when the final plaque carries its own button); the status page functions panel shows the LIVE activation state (ready / not-PS4 / unknown-firmware / unsupported) with the method label; the sources page carries the engine credits + the AGPL-3.0 PSFree notice. No fake success: the button starts the chain; the result is unverified until the device confirms it. Cache v6.0.0: 29 UI + 11 audio = 40 files via the service worker; the engine is cached via its own AppCache manifests (the SW passes engine requests through untouched). MOHANDSCO untouched (its repo/branches/releases never modified). Backup: ~/workspace/goda-world/backups/goda-world-v5.3-b9bee63/.

## v6.0.1 — EGYPTIAN IDENTITY ON THE CHAIN PAGES (2026-12-02)
Owner report 2026-12-02 ~12:58 EET (real-PS4 screenshot): the v6.0.0 chain page (g2all/index.html) showed text-only identity — wordmark + radar ring + signature, no hero, no world background, no logo image; the page looked like a plain blue host page, not GODA WORLD. Fix (presentation only, engine code untouched): assets/host-identity.js now injects the pharaoh hero (assets/hero/hero-idle.png, 84px in the header, 64px on narrow screens) into the identity header on all 14 chain pages; assets/host-theme.css paints the pyramids world (assets/worlds/pyramids.jpg) faintly behind the header under a dark overlay (readability preserved). Both images are listed in the presentation CACHE section of all 10 AppCache manifests (g2all/*.manifest x5 + 505/672/672goldhen/900goldhen/900v3 cache.manifest) so they work offline on the PS4; the manifest comment is bumped to v6.0.1, which triggers one AppCache re-download on the next cache-page visit. Cleanup in the same change: the dead .mohandsco-post / .mohandsco-logo / .mohandsco-identity CSS rules were removed from g2all/index.html's inline <style> (the v6.0 "zero MOHANDSCO refs" check only covered /MOHANDSCO/ paths and Arabic مهندسكو — Latin class names slipped through); the only kept rule is the max-height:760px tightening for h1/#msgs/hr, and the duplicate host-theme.css <link> was removed. Cache v6.0.1: 29 UI + 11 audio = 40 files via the service worker (file list unchanged — both images were already cached); only the version string moves so the SW picks up the new host files. MOHANDSCO untouched. Real-PS4 activation PROVEN the same day (GoldHEN v2.4b18.14 Loaded on PS4 11.00, user screenshot) — the v6.0.0 "not proven" caveat is closed for 11.00. Backup: ~/workspace/goda-world/backups/goda-world-v6.0-af65a4b/.

## v6.0.2 — CINEMATIC IDENTITY (2026-12-02, owner brief: PERMANENT SCREEN)

Owner report: the v6.0.1 chain page was still a small header on a blue
page of boxes; the screen stays in front of the user for a long time and
must be the strongest visual screen in the project. Target page:
g2all/index.html only. Backup: backups/goda-world-v6.0.1-0bf6e3a/
(diff-identical, 371 files).

CHANGES (presentation only; engine code untouched):
- Full-screen Aswan world (assets/worlds/aswan.jpg — the Nile + Aswan
  landmarks) as the page background under a dark cinematic gradient.
- Ambient stage (g2all only, injected by host-identity.js): drifting
  clouds, a slow gold light sweep, a Nile shimmer, and the pharaoh
  hero (hero-idle.png) large at the right, breathing. CSS animations
  only (transform/opacity), no JS loop, no canvas — the exploit chain
  keeps the CPU. Ambient layers hidden on narrow screens; all
  animation off under prefers-reduced-motion and .goda-paused/.goda-slow.
- Royal 3D logo (GODA WORLD wordmark + THE EGYPTIAN KINGDOM) in the
  normal flow under the top bar — never overlapping the status messages.
- Legacy design REMOVED: the blue boxes, the small boxed header, the
  repeated gold rectangular borders and the solid blue background are
  gone. #msgs/#progress are slim translucent strips; .goda-post is a
  transparent bottom bar (h2 hidden on g2all); the header is a
  transparent status bar. Functional status elements and the mandatory
  rights notices are KEPT.
- STATUS ACCURACY (§06): the static "GODA WORLD | جهازك جاهز" title and
  headline are gone (neutral "GODA WORLD" fallback). host-identity.js
  sets document.title and the page headline from the real GodaHost
  state: ready → "جهازك جاهز"; not-ps4 → "افتح الموقع من متصفح جهاز
  PS4"; unknown-firmware → "إصدار الجهاز غير معلن"; unsupported →
  "الإصدار غير مدعوم". Engine messages in #msgs are never hidden or
  altered. The inline <style> block was removed from g2all/index.html
  (its job moved to host-theme.css).
- aswan.jpg added to the presentation CACHE section of all 10 AppCache
  manifests (+421 KB offline cache; triggers one re-download on the
  next cache-page visit). SW file list unchanged (v6.0.2 version only).

FILES CHANGED vs v6.0.1: assets/host-theme.css, assets/host-identity.js,
assets/cache-list.js, assets/brand-config.json, g2all/index.html, the 10
manifests, docs/DESIGN_LOCK.md, README_AR.md, SHA256SUMS.

## v6.0.3 — AMBIENT MOTION (2026-12-02, owner report ~20:46 EET)

Owner report (screenshots, desktop Chrome): the v6.0.2 scene looked
frozen — "ثابتة زي غير متحركة". MEASURED (Playwright, 1280x720,
PS4 11.00 UA): the animations ran, but the hero moved only ~4px and
the clouds ~1px in 4.5s — invisible to the eye. The v6.0.2 ranges
were too small/slow (breathe -7px/1.012 in 4.5s, drift ±30px in
70s/95s, sweep ±6% in 45s). Backup: backups/goda-world-v6.0.2-844132d/
(diff-identical, 371 files).

CHANGES (presentation only; engine code untouched; g2all/index.html
unchanged):
- Hero breathing: translateY(-16px) scale(1.03) in 3.6s (was -7px /
  1.012 in 4.5s) — clearly visible on a ~400px hero.
- Clouds: ±140px in 28s/38s linear (was ±30px in 70s/95s
  ease-in-out), blobs slightly stronger (.17/.14 opacity).
- Gold sweep: ±18% in 26s (was ±6% in 45s), band stronger (.16).
- Nile shimmer: opacity .15-.75 in 4s (was .4-.85 in 6s).
- NEW: 4 golden dust motes (.goda-dust spans, injected into the
  stage by host-identity.js) rising ~130px over the Nile, 12-18s
  staggered. Transform/opacity CSS only — no JS loop, no canvas.
- Dust hidden on narrow screens (like the other ambient layers) and
  disabled under prefers-reduced-motion / .goda-paused / .goda-slow.
- No new assets; manifest comment bumped to v6.0.3 (triggers one
  AppCache re-download on the next cache-page visit); SW version
  v6.0.3.

FILES CHANGED vs v6.0.2: assets/host-theme.css, assets/host-identity.js,
assets/cache-list.js, assets/brand-config.json, the 10 manifests,
docs/DESIGN_LOCK.md, README_AR.md, SHA256SUMS.

## v6.1.0 — SEAMLESS EGYPTIAN CINEMA (2026-12-03)

- One continuous camera: camZoom/camPan are pure functions of elapsed time only. The old drift depended on the world index k and jumped at every boundary; the new camera never jumps and never stops (dolly bump inside each 1.2s blend starts and ends at 0). End frame of world N is the visual start of world N+1: same hero, same ground line (0.80), same camera, crossfaded lighting.
- Lighting crossfades with the worlds (multiplier m on every wash); horizon haze layer drifts at half camera speed (parallax, skipped in COMPAT); particles carry far/near depth.
- Cinematic isolation (FUNCTION FIRST): kill-switch ?nocine=1, auto-disable after 3 paint errors, null-context guard, init/fit/tick wrapped in try/catch — the UI (device status, host button, audio, links, SW) never depends on the cinematic. Static Aswan fallback (#world.cine-off) when the cinematic is off.
- Preload: next world + one more (k+2) during the home journey.
- Timeline unchanged: 7 worlds x 4s inside 30s, blends inside the 30s, ambient motion after arrival. No new assets. Engine files untouched (only the 10 manifest version comments moved to v6.1.0). MOHANDSCO untouched. Not a game; no selectable levels, points, or character controls.
- Honest limit: single-JPEG worlds — no true multi-plane parallax (no separate foreground/background art); the match cut is shared ground line + shared hero + shared continuous camera + crossfaded lighting, not a morph between photographs. 30 FPS COMPAT is a local target, unproven on real PS4 hardware until the owner's test.
- Refinement within v6.1.0: per-world camera keyframes (ZOOM_KEYS/PAN_KEYS, shared boundary values + smoothstep interpolation — each world has its own push/weave/rise), per-world haze tint (HAZE_TINT), obstacles crossfade with the worlds during blends.

## v6.1.1 — DESIGN LOCK SYNC (2026-12-03, docs only)

- Docs-only fix: the v6.1.0 upload replaced docs/DESIGN_LOCK.md with a copy that was missing the v5.2.0–v6.0.3 sections. This version restores the full history (v2.1 → v6.0.3) from the deploy tree and keeps the v6.1.0 section above. No site code changed; the site still reports v6.1.0. SHA256SUMS regenerated (370 entries).

## v6.2.0 — CUSTOMER EDITION / FINAL POLISH (2026-12-03)

- Presentation-layer polish only, from the text audit (40 findings F01–F40): dev/preview/build language removed from the customer UI; status messages unified in professional Arabic; "جهازك جاهز" corrected to "إصدار الجهاز مدعوم" (readiness is never shown before real activation); wrong chapter name GREEN VALLEY corrected to PYRAMIDS OF GIZA; all 7 chapter titles in Arabic (world.js + brand-config.json, kept consistent); signature "Designed by Mohamed Gouda" and © line "© 2026 Mohamed Gouda — جميع حقوق التصميم الأصلي محفوظة." on all 7 main pages; "PERSONAL EDITION" removed, ATARI wordmark kept with the non-affiliation notice; Beef Queef Mod buttons hidden from the customer menu (CSS only — payload .bin files and load functions untouched); Pass/Fail counters removed from display (localStorage logic untouched); payload-menu Loading/Loaded messages unified in Arabic.
- License items (from LICENSE_REVIEW_AR.md): new root LICENSE with the full AGPL-3.0 text (PSFree/afterglow scope; presentation layer © 2026 Mohamed Gouda); sources-page PSFree notice fixed (afterglow © 2026 well0nez, link to LICENSE, source-availability line, "دون تعديل" corrected to "مع تعديل المسارات فقط"); small AGPL footer line added to g2all/index.html and the 5 payload-menu pages. Deferred (documented in the classification report): ATARI-brand replacement (F2), Mario-audio rename (F3), world-image provenance confirmation (F6), payload audit + NOTICE (F7), engine-file license headers (F9) — commercial sale NOT cleared; the edition ships as a free fan project.
- Branded fallback (no black screen): identity gradient (deep blue/purple) behind world images in world.css / host-theme.css — a failed world/hero image leaves the brand header/footer visible on a branded non-black background. CSS-only; no caching/playback changes, no new assets.
- host-identity.js now derives asset/home paths from its own script URL, so the injected header works on 2-level pages (restore/*) as well as 1-level pages; paths identical to before on 1-level pages.
- Profanity inside shipped exploit code (audit F21) intentionally NOT fixed: it lives in engine files that the design lock forbids modifying. Documented as a known limitation.
- FILES CHANGED vs v6.1.1: assets/world.js, assets/host.js, assets/host-identity.js, assets/brand-config.json, assets/world.css, assets/host-theme.css, assets/cache-list.js, index.html, status.html, about.html, error.html, offline.html, source-menu.html, 404.html, g2all/index.html, g2all/cache505.html, g2all/cache700.html, g2all/cache900.html, g2all/cachecss.html, g2all/cacheslopkit.html, 505/index.html, 672/index.html, 672goldhen/index.html, 900goldhen/index.html, 900v3/index.html, 900v3/cache.html, 900v3/webactivator.html, 505/cache.html, 900goldhen/cache.html, restore/index.html, restore/505/index.html, restore/672/index.html, restore/900goldhen/index.html, restore/900v3/index.html, the 10 manifests (comment only), new LICENSE, docs/DESIGN_LOCK.md, README_AR.md, SHA256SUMS (371 entries).
- Engine/payload fingerprints: no .bin file and no engine JS file changed before/after; the only changed files under the engine/payload directories are the 10 manifest version comments (comment-only) and the authorized presentation-HTML string changes — GoldHEN SHA c5480587d99efc2e3cc132352d9b7cf052dd3068280f1686e7fbb37d57e9ba8b identical.
- Post-QA fixes (regression QA found 5 failed checks, all fixed and re-verified): identity footer (Designed by Mohamed Gouda + © line) added to all 8 cache pages (5 g2all + 505/900goldhen/900v3 cache.html); status-page audio row 'جاهز' → 'متاح' (same honesty rule as F07 — the word now only describes audio availability, never readiness/success).
