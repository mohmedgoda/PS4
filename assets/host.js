/* GODA WORLD — host classifier v6.0.0 (HOST EDITION).
 * Adapted from the owner's MOHANDSCO device.js (work/mohandsco-v9-phase2,
 * HEAD afb857e). Same 37 firmware versions, same methods and source
 * attributions, same honesty rules (no guessing, no manual version
 * selection, no fake success). The ONLY change is the base path:
 * MOHANDSCO targets /MOHANDSCO/... ; GODA WORLD targets the same
 * engine files copied into this repo (relative paths: 505/index.html,
 * 672goldhen/index.html, g2all/index.html).
 *
 * Compatibility (from MOHANDSCO, 28 Nov 2026):
 * - WebKit (browser-only): 5.05, 5.07, 6.72.
 * - PSFree/Lapse (browser-only, Al-Azif/psfree-lapse 7.00-9.60):
 *   7.00-9.60 (16 versions).
 * - Lapse per the repo's GamerHack/g2all chain ONLY (NOT confirmed by
 *   Al-Azif after 9.60): 10.00, 10.50, 11.00, 11.02, 11.50, 11.52.
 * - afterglow (WebKit + APM UaF, NOT Lapse): 12.00-14.02.
 * - NOT browser-only: PPPwn (to 11.00, PC+Ethernet), Vue-app
 *   (12.50-13.00). These have no target here.
 * Caveats (from MOHANDSCO): afterglow 12.50 offsets STILL-UNVERIFIED,
 * 12.52 UNTESTED-on-hardware, 14.02 WebKit unmeasured; official
 * GoldHEN v2.4b18 supports up to 11.00 only. No version was tested
 * on real hardware by MOHANDSCO; GODA WORLD activation is proven
 * only by the owner's real-PS4 test.
 * ES5 only, safe for the old PS4 WebKit. */
(function(root){'use strict';
var versions=["5.05","5.07","6.72","7.00","7.01","7.02","7.50","7.51","7.55","8.00","8.01","8.03","8.50","8.52","9.00","9.03","9.04","9.50","9.51","9.60","10.00","10.50","11.00","11.02","11.50","11.52","12.00","12.02","12.50","12.52","13.00","13.02","13.04","13.50","13.52","14.00","14.02"],special={'5.05':'505/index.html','6.72':'672goldhen/index.html'};
function m(kind,method,label,source,note){return {kind:kind,method:method,label:label,source:source,note:note||''};}
function B(method,source,note){return m('browser-only',method,'متصفح فقط — '+method,source,note);}
function N(note){return m('no-browser-method','','لا توجد طريقة موثقة للمتصفح فقط','Lapse حتى 12.02 فقط؛ PPPwn حتى 11.00 عبر Ethernet وليس المتصفح',note);}
var methods={
'5.05':B('WebKit','GamerHack 505 / Sleirsgoevy ps4jb',''),
'5.07':B('WebKit','GamerHack 505',''),
'6.72':B('WebKit','GamerHack 672goldhen / Sleirsgoevy ps4jb',''),
'7.00':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'7.01':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'7.02':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'7.50':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'7.51':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'7.55':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'8.00':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'8.01':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'8.03':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'8.50':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'8.52':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/700',''),
'9.00':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/900','المسار السابق 900goldhen كان pOOBs4 ويتطلب USB ولم يعد يعرض.'),
'9.03':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/900',''),
'9.04':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/900',''),
'9.50':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/900',''),
'9.51':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/900',''),
'9.60':B('PSFree/Lapse','Al-Azif/psfree-lapse (يدعم 7.00-9.60) + g2all/900',''),
'10.00':B('Lapse','g2all/css/main.js (WebKit userland + lapse.js) — سلسلة GamerHack في المستودع','لم يؤكدها Al-Azif/psfree-lapse الذي يدعم حتى 9.60 فقط، ولم تختبر على جهاز حقيقي.'),
'10.50':B('Lapse','g2all/css/main.js (WebKit userland + lapse.js) — سلسلة GamerHack في المستودع','لم يؤكدها Al-Azif/psfree-lapse الذي يدعم حتى 9.60 فقط، ولم تختبر على جهاز حقيقي.'),
'11.00':B('Lapse','g2all/css/main.js (WebKit userland + lapse.js) — سلسلة GamerHack في المستودع','لم يؤكدها Al-Azif/psfree-lapse الذي يدعم حتى 9.60 فقط، ولم تختبر على جهاز حقيقي.'),
'11.02':B('Lapse','g2all/css/main.js (WebKit userland + lapse.js) — سلسلة GamerHack في المستودع','لم يؤكدها Al-Azif/psfree-lapse الذي يدعم حتى 9.60 فقط، ولم تختبر على جهاز حقيقي.'),
'11.50':B('Lapse','g2all/slopkit (chain_lapse.js / jb.js) — سلسلة GamerHack في المستودع','لم تختبر على جهاز حقيقي.'),
'11.52':B('Lapse','g2all/slopkit (chain_lapse.js / jb.js) — سلسلة GamerHack في المستودع','لم تختبر على جهاز حقيقي.'),
'12.00':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1200.bin)','لم تختبر على جهاز حقيقي (UNTESTED-on-hardware في ملف الإزاحات).'),
'12.02':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1202.bin)','لم تختبر على جهاز حقيقي (UNTESTED-on-hardware في ملف الإزاحات؛ WebKit مطابق لـ12.00).'),
'12.50':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1250.bin)','لم تختبر على جهاز حقيقي؛ إزاحات النواة STILL-UNVERIFIED في ملف الإزاحات.'),
'12.52':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1252.bin)','لم تختبر على جهاز حقيقي؛ تشارك 12.50 ولا يوجد تفريغ وحدات 12.52.'),
'13.00':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1300.bin)','ملف الإزاحات يدّعي إثباتًا على الجهاز؛ لم يختبره MOHANDSCO على جهاز حقيقي.'),
'13.02':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1302.bin)','ملف الإزاحات يدّعي إثباتًا على الجهاز (نواة مقيسة من kernel_1302.elf)؛ لم يختبره MOHANDSCO على جهاز حقيقي.'),
'13.04':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1304.bin)','تشارك نواة 13.02 حسب ملف الإزاحات؛ لم يختبره MOHANDSCO على جهاز حقيقي.'),
'13.50':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1350.bin)','ملف الإزاحات يدّعي إثباتًا على الجهاز لكن تصحيح 1350.bin نفسه UNTESTED-on-hw؛ لم يختبره MOHANDSCO على جهاز حقيقي.'),
'13.52':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1352.bin)','ملف الإزاحات يدّعي أنه يعمل على الجهاز؛ تصحيح 1352.bin موثّق OFFLINE-ONLY؛ لم يختبره MOHANDSCO على جهاز حقيقي.'),
'14.00':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1400.bin)','WebKit مطابق لـ13.52 حسب ملف الإزاحات؛ نواة afterglow (APM UaF)؛ لم يختبره MOHANDSCO على جهاز حقيقي.'),
'14.02':B('afterglow','well0nez/afterglow-web (WebKit + APM UaF، ليس Lapse) + g2all/slopkit (jb.js / patches/1402.bin)','WebKit موروث من 14.00 وغير مقيس (unmeasured)؛ لم يختبره MOHANDSCO على جهاز حقيقي.')
};
function methodFor(value){var v=normalize(value);return Object.prototype.hasOwnProperty.call(methods,v)?methods[v]:null;}
function normalize(value){var m=/^(\d{1,2})\.(\d{2})$/.exec(String(value||'').replace(/^\s+|\s+$/g,''));return m&&+m[1]>0?String(+m[1])+'.'+m[2]:'';}
function isPS4(ua){ua=String(ua||'');return /\bPlayStation\s+4\b/i.test(ua)&&!/Android|iPhone|iPad|iPod|\bPlayStation\s+5\b/i.test(ua);}
function detect(ua){ua=String(ua||'');if(!isPS4(ua))return '';var re=/\bPlayStation\s+4[\s\/]+(\d{1,2}\.\d{2})(?=[\s;)\/$]|$)/ig,m=re.exec(ua);return !m||re.exec(ua)?'':normalize(m[1]);}
function target(value){var v=normalize(value);if(Object.prototype.hasOwnProperty.call(special,v))return special[v];for(var i=0;i<versions.length;i++)if(versions[i]===v)return 'g2all/index.html';return '';}
function classify(ua){var yes=isPS4(ua),version=detect(ua),method=methodFor(version),url=method&&method.kind==='browser-only'?target(version):'';return {device:yes?'PS4':'other',version:version,target:url,method:method,state:!yes?'not-ps4':!version?'unknown-firmware':!method||method.kind!=='browser-only'?'unsupported':'ready'};}
var api={normalize:normalize,isPS4:isPS4,detect:detect,target:target,classify:classify,methodFor:methodFor,versions:versions.slice(0),activation:'unverified'};if(typeof module==='object'&&module.exports)module.exports=api;else root.GodaHost=api;
})(this);
