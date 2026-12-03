/* GODA WORLD — host identity v6.0.3 (AMBIENT MOTION).
 * Adapted from the owner's MOHANDSCO identity.js (work/mohandsco-v9-phase2,
 * HEAD afb857e). Same behaviour (branded header + firmware badge +
 * source note + 20s watchdog + error listener), GODA WORLD branding:
 * reads window.GodaHost (not MohandscoDevice), links back to the
 * GODA WORLD home (home link resolved from this script's own URL —
 * see ROOT below), no MOHANDSCO logo or contacts. v6.0.1: the header carried the full Egyptian identity —
 * the pharaoh hero (assets/hero/hero-idle.png) + the pyramids world
 * as the header background (assets/worlds/pyramids.jpg, via
 * host-theme.css). Both images are listed in the AppCache manifests
 * so they work offline.
 * v6.0.3 — AMBIENT MOTION (owner report 2026-12-02 ~20:46 EET,
 * screenshots: the v6.0.2 scene looked frozen on his desktop).
 * Measured: the animations ran, but the hero moved only ~4px and
 * the clouds ~1px in 4.5s — invisible to the eye. The stage now
 * also injects 4 golden dust motes (.goda-dust) rising over the
 * Nile; the motion values in host-theme.css were strengthened
 * (hero -16px/1.03, clouds ±140px, sweep ±18%, shimmer .15-.75).
 * Engine messages are never hidden or altered. The chain does NOT
 * depend on this file — it is presentation only.
 * STATUS ACCURACY (v6.0.2 §06): the static old ready headline
 * is gone — on g2all/index.html the page headline (first h1) and
 * document.title are set here from the real GodaHost state
 * (ready / not-ps4 / unknown-firmware / unsupported), so the
 * headline can no longer contradict the engine message in #msgs.
 * Engine messages are never hidden or altered. The chain does NOT
 * depend on this file — it is presentation only.
 * ES5 only, safe for the old PS4 WebKit. */
(function(){'use strict';var watchdog=null;
var isG2all=/(^|\/)g2all\/(index\.html)?$/.test(location.pathname||'');
/* v6.2.0 — ROOT: relative path from this page's directory to the site
   root (the directory holding assets/), derived from this script's
   own URL — NOT a hardcoded '../'. The script always lives in
   <root>/assets/, so 1-level pages (g2all/, 505/, ...) get '../' and
   2-level pages (restore/505/, ...) get '../../'; the injected
   header's hero image and home links then resolve at every depth.
   document.currentScript is read at script-execution time (the top
   level of this IIFE); the script-tag scan is the fallback for
   browsers without it. Final fallback '../' is the old behaviour. */
var ROOT=(function(){
  var src='';
  try{
    if(document.currentScript&&document.currentScript.src)src=document.currentScript.src;
    else{var ss=document.getElementsByTagName('script');for(var i=0;i<ss.length;i++){if(ss[i].src&&/host-identity\.js([?#]|$)/.test(ss[i].src)){src=ss[i].src;break;}}}
  }catch(e){}
  var sp='';
  try{sp=String(src||'').replace(/^[a-z][a-z0-9+.-]*:\/\/[^\/]*/i,'').split(/[?#]/)[0];}catch(e){}
  if(sp.charAt(0)!=='/'||!/\/assets\/host-identity\.js$/.test(sp))return '../';
  var root=sp.replace(/\/assets\/host-identity\.js$/,'').split('/');
  var page=(location.pathname||'/').split('/');page.pop();
  var i=0;
  while(i<root.length&&i<page.length&&root[i]===page[i])i++;
  var base='';
  for(var j=i;j<page.length;j++)base+='../';
  for(var k=i;k<root.length;k++)base+=root[k]+'/';
  return base||'./';
})();
function note(value){var n=document.getElementById('goda-source-note');if(n)n.textContent=value;}
function badge(){var fw=window.GodaHost,v=fw?fw.detect(navigator.userAgent||''):'';var n=document.getElementById('goda-fw-badge');if(n)n.textContent=v?'إصدار الجهاز: '+v:'إصدار الجهاز غير معلن';}
function stateText(state){
  var map={
    ready:['GODA WORLD | إصدار الجهاز مدعوم','إصدار الجهاز مدعوم'],
    'not-ps4':['GODA WORLD | افتح من متصفح PS4','افتح الموقع من متصفح جهاز PS4'],
    unknown:['GODA WORLD | إصدار الجهاز غير معلن','إصدار الجهاز غير معلن'],
    unsupported:['GODA WORLD | الإصدار غير مدعوم','الإصدار غير مدعوم']
  };
  return map[state]||map.unknown;
}
function applyState(info){
  if(!isG2all)return;
  var state='unknown';
  if(info){state=info.state==='ready'?'ready':info.state==='not-ps4'?'not-ps4':info.state==='unknown-firmware'?'unknown':'unsupported';}
  document.body.setAttribute('data-goda-state',state);
  var t=stateText(state);
  document.title=t[0];
  var h1=document.getElementsByTagName('h1')[0];
  if(h1)h1.textContent=t[1];
}
function show(returned){var head=document.getElementById('goda-identity');
document.documentElement.className+=' '+(isG2all?'goda-page-g2all':'goda-page-host');
if(!head){head=document.createElement('header');head.id='goda-identity';head.className='goda-identity';head.setAttribute('dir','rtl');head.innerHTML='<img class="goda-hero" src="'+ROOT+'assets/hero/hero-idle.png" alt=""><a class="goda-home" href="'+ROOT+'index.html"><strong>GODA WORLD</strong><small>THE EGYPTIAN KINGDOM</small></a><div class="goda-source"><div class="goda-radar" aria-hidden="true"></div><strong id="goda-fw-badge">إصدار الجهاز غير معلن</strong><p id="goda-source-note">رسائل المصدر الأصلية ظاهرة أدناه. شاشة التحميل لا تثبت تفعيل GoldHEN.</p><a href="'+ROOT+'index.html">الرئيسية</a></div>';document.body.insertBefore(head,document.body.firstChild);document.documentElement.className+=' goda-engine-ui';
 if(isG2all){
  var stage=document.createElement('div');stage.className='goda-stage';stage.setAttribute('aria-hidden','true');
  stage.innerHTML='<div class="goda-clouds"></div><div class="goda-rays"></div><div class="goda-water"></div><span class="goda-dust"></span><span class="goda-dust"></span><span class="goda-dust"></span><span class="goda-dust"></span><img class="goda-hero-stage" src="'+ROOT+'assets/hero/hero-idle.png" alt="">';
  document.body.insertBefore(stage,document.body.firstChild);
  var logo=document.createElement('div');logo.className='goda-logo';logo.setAttribute('aria-hidden','true');
  logo.innerHTML='<span class="goda-logo-word">GODA WORLD</span><span class="goda-logo-sub">THE EGYPTIAN KINGDOM</span>';
  head.parentNode.insertBefore(logo,head.nextSibling);
 }
}
 badge();var fw=window.GodaHost,info=fw?fw.classify(navigator.userAgent||''):null;
 applyState(info);
 document.body.setAttribute('data-goda-identity','ready');clearTimeout(watchdog);
 if(returned){note('أُعيد فحص إصدار الجهاز. رسائل المصدر قد تكون من جلسة سابقة؛ تحقق من حالة الجهاز فعليًا.');return;}
 if(info&&info.device==='PS4'&&typeof window.applicationCache==='undefined'){note('هذا المتصفح لا يدعم واجهة التخزين المطلوبة لبعض المسارات، وقد يتوقف التحميل؛ النتيجة غير مؤكدة.');}
 watchdog=setTimeout(function(){note('استمرار الانتظار ليس دليل نجاح أو فشل. تابع رسالة المصدر أو ارجع للرئيسية؛ نتيجة العملية غير مؤكدة.');},20000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){show(false);});else show(false);
window.addEventListener('pageshow',function(e){if(e.persisted)show(true);});window.addEventListener('pagehide',function(){clearTimeout(watchdog);});
window.addEventListener('error',function(){note('ظهر خطأ في صفحة المصدر. رسالتها الأصلية ظاهرة؛ لم يتم تأكيد نتيجة العملية.');});
})();
