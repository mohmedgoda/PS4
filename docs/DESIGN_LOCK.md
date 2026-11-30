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
