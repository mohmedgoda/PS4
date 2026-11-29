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
