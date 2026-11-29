# GODA WORLD V2 — AUDIT FIXED UI HANDOFF

حزمة مستقلة من 10 صفحات HTML/CSS/JavaScript ولعبة منصات حقيقية. الإصلاحات مستمدة من تقارير Muse وGPT Work للنسخة السابقة، مع الحفاظ على هوية GODA WORLD. لا تشمل محركات تعديل PS4 أو GoldHEN أو تسجيل التلاوة.

## التشغيل
فك الضغط ثم شغّل `python -m http.server 8080` من الجذر وافتح `http://localhost:8080/` على جهازك، أو انشر ملفات الجذر على GitHub Pages. فتح index.html مباشرة يعرض اللعبة لكن XHR وSW يحتاجان استضافة. ملف .nojekyll مرفق، وكل المسارات نسبية. لا تستبدل أي موقع قائم دون نسخة احتياطية.

## الصفحات
index، game، loading، status، settings، offline، error، help، about، source-menu. كلها بهوية واحدة. اللعبة: أسهم وSpace، أزرار لمس، Gamepad عند توفره، AUTO وPAUSE وRESET. أُصلح تعليق اللعب التلقائي وأُكملت المراحل الثلاث في اختبار منطق حتمي. الصوت: نظام ماريو الصوتي v2.1.0 — موسيقى خلفية 8-bit أصلية ومؤثرات (قفز/عملات/تصادم/فوز/خسارة/تحميل)، ملفات MP3 محلية في assets/audio/، زر تشغيل/كتم Pixel Art، حفظ مستوى الصوت والتفضيلات، منع تداخل التبويبات. لا توجد تلاوة في هذا المشروع (تبقى في مهندسكو فقط).

## الفحص والتسليم
اقرأ docs/AUDIT_RECONCILIATION_AR.md، وdocs/DESIGN_LOCK.md، وdocs/MUSE_PROMPT_AR.md. أحدث الصور في docs/previews_v2، وبيانات المقاسات في LAYOUT_TEST_RESULTS.json. اختبارات Node قابلة للتكرار تحت docs/tests. اختبار HTTP حقيقي وService Worker لم يكتمل بسبب حظر localhost؛ عرض Chromium فعلي لكن loader استجابات محاكاة، وSW والصوت اختبارات وحدات. لا توجد نتيجة PS4 فعلية ولا نشر من هذه الجلسة. الحزمة خاصة بالواجهة واللعبة فقط.
