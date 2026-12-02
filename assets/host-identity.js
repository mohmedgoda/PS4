/* GODA WORLD — host identity v6.0.1 (HOST EDITION).
 * Adapted from the owner's MOHANDSCO identity.js (work/mohandsco-v9-phase2,
 * HEAD afb857e). Same behaviour (branded header + firmware badge +
 * source note + 20s watchdog + error listener), GODA WORLD branding:
 * reads window.GodaHost (not MohandscoDevice), links back to the
 * GODA WORLD home (relative ../index.html), no MOHANDSCO logo or
 * contacts. v6.0.1: the header now carries the full Egyptian identity —
 * the pharaoh hero (assets/hero/hero-idle.png) + the pyramids world as
 * the header background (assets/worlds/pyramids.jpg, via host-theme.css).
 * Both images are listed in the AppCache manifests so they work offline.
 * The chain does NOT depend on this file — it is presentation only.
 * ES5 only, safe for the old PS4 WebKit. */
(function(){'use strict';var watchdog=null;
function note(value){var n=document.getElementById('goda-source-note');if(n)n.textContent=value;}
function badge(){var fw=window.GodaHost,v=fw?fw.detect(navigator.userAgent||''):'';var n=document.getElementById('goda-fw-badge');if(n)n.textContent=v?'إصدار الجهاز: '+v:'إصدار الجهاز غير معلن';}
function show(returned){var head=document.getElementById('goda-identity');if(!head){head=document.createElement('header');head.id='goda-identity';head.className='goda-identity';head.setAttribute('dir','rtl');head.innerHTML='<img class="goda-hero" src="../assets/hero/hero-idle.png" alt=""><a class="goda-home" href="../index.html"><strong>GODA WORLD</strong><small>THE EGYPTIAN KINGDOM</small></a><div class="goda-source"><div class="goda-radar" aria-hidden="true"></div><strong id="goda-fw-badge">إصدار الجهاز غير معلن</strong><p id="goda-source-note">رسائل المصدر الأصلية ظاهرة أدناه. شاشة التحميل لا تثبت تفعيل GoldHEN.</p><a href="../index.html">الرئيسية</a></div>';document.body.insertBefore(head,document.body.firstChild);document.documentElement.className+=' goda-engine-ui';}
 badge();document.body.setAttribute('data-goda-identity','ready');clearTimeout(watchdog);
 if(returned){note('أُعيد فحص إصدار الجهاز. رسائل المصدر قد تكون من جلسة سابقة؛ تحقق من حالة الجهاز فعليًا.');return;}
 var fw=window.GodaHost,info=fw?fw.classify(navigator.userAgent||''):null;
 if(info&&info.device==='PS4'&&typeof window.applicationCache==='undefined'){note('هذا المتصفح لا يدعم واجهة التخزين المطلوبة لبعض المسارات، وقد يتوقف التحميل؛ النتيجة غير مؤكدة.');}
 watchdog=setTimeout(function(){note('استمرار الانتظار ليس دليل نجاح أو فشل. تابع رسالة المصدر أو ارجع للرئيسية؛ نتيجة العملية غير مؤكدة.');},20000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){show(false);});else show(false);
window.addEventListener('pageshow',function(e){if(e.persisted)show(true);});window.addEventListener('pagehide',function(){clearTimeout(watchdog);});
window.addEventListener('error',function(){note('ظهر خطأ في صفحة المصدر. رسالتها الأصلية ظاهرة؛ لم يتم تأكيد نتيجة العملية.');});
})();
