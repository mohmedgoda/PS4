/* GODA WORLD — The Egyptian Kingdom v6.1.0 (SEAMLESS EGYPTIAN CINEMA).
 * v6.1.0: SEAMLESS EGYPTIAN CINEMA (owner brief 2026-12-03) — the home
 * journey is now ONE continuous camera: camZoom/camPan are pure
 * functions of elapsed time (the old drift depended on the world
 * index and jumped at every boundary); lighting crossfades with the
 * worlds during the 1.2s blends; a horizon haze layer drifts at half
 * camera speed (depth); particles carry a far/near depth; the
 * cinematic is isolated from every UI function (kill-switch
 * ?nocine=1, auto-disable after 3 paint errors, null-context guard)
 * and the next world preloads two ahead. Refinement: per-world
 * camera keyframes (each world has its own push/weave/rise, shared
 * boundary values so continuity is guaranteed), per-world haze tint,
 * and obstacles crossfade with the worlds during blends.
 * Timeline unchanged (7 x 4s
 * inside 30s, blends inside the 30s, ambient motion after arrival).
 * Honest limit: the worlds are single JPEGs — there is no true
 * multi-plane parallax (no separate foreground/background art); the
 * match cut is a shared ground line + shared hero + shared continuous
 * camera + crossfaded lighting, not a morph between photographs.
 * v6.0.0: HOST EDITION — the host function is BUILT (owner order
 * 2026-12-02, reversing the 30 Nov 2026 "do NOT build" decision).
 * Same design (7 Egyptian worlds, pharaoh hero, ~30s cinematic,
 * Mario audio); same features as MOHANDSCO (firmware detection +
 * routing + exploit chain + GoldHEN + payload menu). The engine
 * (g2all/ + 505/ + 672/ + 672goldhen/ + 900goldhen/ + 900v3/ +
 * restore/, 305 files) is copied byte-identical from the owner's
 * MOHANDSCO repo (work/mohandsco-v9-phase2, HEAD afb857e); the
 * engine code itself is NOT modified. The host classifier lives in
 * assets/host.js (GodaHost — adapted from MOHANDSCO device.js,
 * same 37 versions/methods, relative /PS4/ targets).
 * FUNCTION LOCK: the activation button appears as soon as a
 * supported firmware is detected (status-first, no waiting for the
 * 30s cinematic); the status page's functions panel shows the LIVE
 * activation state (ready / not-PS4 / unknown firmware /
 * unsupported) with the method label. No fake success anywhere —
 * the button starts the chain; the result is unverified until the
 * device confirms it. Reaching Aswan proves nothing about the
 * device. No recitation in this project.
 * v5.3.0 PHARAOH EDITION notes below (kept):
 * pack (transparent PNGs, 6 poses: IDLE / RUN1 / RUN2 / JUMP / LAND /
 * CELEBRATE + portrait). The run is now a REAL 2-frame cycle (the
 * frames swap exactly at the foot-strike of the bob); LAND and
 * CELEBRATE are real sprites, not squashed stand-ins. The 7 worlds
 * are UNCHANGED — the V2 pack's world images are pixel-identical to
 * the v5.1 masters (mean abs diff 0.62-0.81/255, JPEG noise only).
 * FUNCTION LOCK (§02): the status page now shows a functions-status
 * panel — live status for the available functions, and GoldHEN /
 * activation recorded clearly as NOT AVAILABLE (never present in
 * this project). FUNCTION FIRST from v5.2.0 is preserved: status
 * shown at load, PS4 starts in COMPAT, lazy world loading, no 'win'
 * sound for mere detection.
 * Seven pre-rendered 2.5D Egyptian worlds (Pyramids of Giza / Cairo
 * Citadel / Bibliotheca Alexandrina / Qaitbay Citadel / Cairo Tower /
 * Abu Simbel / Aswan), a cinematic camera (gentle zoom + slow drift)
 * and a wall-clock timeline (~30s) that is a pure function of
 * elapsed visible time.
 *
 * TIMELINE (7 worlds in ~30s): intro 0-2s, then 7 worlds x 4s
 * (2-6, 6-10, 10-14, 14-18, 18-22, 22-26, 26-30), final hold at 30s.
 * Timing engine kept from v5.0.0: elapsed = (now - t0 - hiddenMs)/1000
 * — actual elapsed VISIBLE time, never capped, never accumulated.
 * rAF only renders the frame that belongs to that elapsed time.
 *
 * GROUND: the reference scenes carry their own carved stone platform.
 * There is NO code-drawn ground strip in v5.1 — the hero's feet stand
 * on the platform's top edge (GROUND = 0.80 of the canvas height) and
 * the background is anchored so that edge stays at GROUND for every
 * zoom level (paint zoom pivots on the ground line; drawWorld anchors
 * the image's 0.80 line to it; Ken Burns drift is horizontal only).
 *
 * The journey ends in a FINAL HOLD on this page (the live Aswan scene
 * with the real device status), never an auto-replay. Reaching Aswan
 * proves nothing about the device. No recitation in this project.
 * ES5 only, safe for the old PS4 WebKit.
 */

(function(){'use strict';
var c=document.getElementById('scenery'),g=c.getContext('2d'),W=960,H=540,
scene='home',portrait=false,
reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,
doc=document;
var GROUND=0.80,RUN=150,BOUNDS=[2,6,10,14,18,22,26,30];
/* v6.1.0 CINEMATIC ISOLATION: the cinematic is a visual layer only.
   ?nocine=1 kills it (static Aswan fallback); ?cinefail=1 makes
   paint() throw (QA hook for the auto-disable path); after 3 paint
   errors the engine disables itself. The UI (device status, host
   button, audio, links, SW) never depends on the cinematic. */
var cineOff=false,cineErr=0,cineErrorReason='',lastCam={zoom:1,pan:0,world:0,blend:0,from:-1};
var qs={};try{(location.search||'').replace(/[?&]+([^=&]+)=([^&]*)/gi,function(m,a,b){qs[a]=decodeURIComponent(b)})}catch(e){}
var noCine=qs.nocine==='1',cineFail=qs.cinefail||'';
function disableCinematic(reason){
  if(cineOff)return;
  cineOff=true;cineErrorReason=reason;
  try{var w=$('world');if(w)w.className+=' cine-off';}catch(e){}
  try{if(c)c.style.display='none';}catch(e){}
}
var WORLDS=[
 {id:'pyramids',name:'CHAPTER I — PYRAMIDS OF GIZA',desc:'THE ADVENTURE BEGINS',img:'assets/worlds/pyramids.jpg',particle:'sand',theme:'sand'},
 {id:'citadel',name:'CHAPTER II — CAIRO CITADEL',desc:'THE HEART OF CAIRO',img:'assets/worlds/citadel.jpg',particle:'lantern',theme:'stone'},
 {id:'bibliotheca',name:'CHAPTER III — BIBLIOTHECA ALEXANDRINA',desc:'THE SEA OF KNOWLEDGE',img:'assets/worlds/bibliotheca.jpg',particle:'page',theme:'marble'},
 {id:'qaitbay',name:'CHAPTER IV — QAITBAY CITADEL',desc:'GUARDIAN OF THE SEA',img:'assets/worlds/qaitbay.jpg',particle:'spray',theme:'rock'},
 {id:'tower',name:'CHAPTER V — CAIRO TOWER',desc:'LIGHTS OVER THE NILE',img:'assets/worlds/tower.jpg',particle:'light',theme:'dusk'},
 {id:'abusimbel',name:'CHAPTER VI — ABU SIMBEL',desc:'THE GOLDEN TEMPLE',img:'assets/worlds/abusimbel.jpg',particle:'ember',theme:'gold'},
 {id:'aswan',name:'CHAPTER VII — ASWAN',desc:'THE JOURNEY ENDS',img:'assets/worlds/aswan.jpg',particle:'petal',theme:'nubian'}
];
var DEFAULT_CONFIG={brandName:'GODA WORLD',brandSubtitle:'THE EGYPTIAN KINGDOM',signature:'Mohamed Gouda',signatureAr:'محمد جودة • 2026',primaryColor:'#F5B53D',secondaryColor:'#76558C',worlds:WORLDS};
var CONFIG=DEFAULT_CONFIG;

function $(id){return doc.getElementById(id)}
function mod(x,n){return ((x%n)+n)%n}
function rand(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function clamp(v,a,b){return v<a?a:(v>b?b:v)}
function smooth(v){v=clamp(v,0,1);return v*v*(3-2*v)}
function R(x,y,w,h,k){g.fillStyle=k;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function poly(p,k){g.fillStyle=k;g.beginPath();g.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.closePath();g.fill()}
function circ(x,y,r,k){g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()}
function ell(x,y,rx,ry,k){g.save();g.translate(x,y);g.scale(rx,ry);g.fillStyle=k;g.beginPath();g.arc(0,0,1,0,6.2832);g.fill();g.restore()}

/* ---------- wall-clock timeline ---------- */
function nowMs(){return (window.performance&&performance.now)?performance.now():Date.now()}
var t0=nowMs(),hiddenMs=0,hiddenSince=doc.hidden?t0:0;
doc.addEventListener('visibilitychange',function(){
  if(doc.hidden){hiddenSince=nowMs();}
  else if(hiddenSince){hiddenMs+=nowMs()-hiddenSince;hiddenSince=0;}
});
function elapsed(){return Math.max(0,(nowMs()-t0-hiddenMs)/1000)}
function ambT(){return Math.max(0,(nowMs()-t0)/1000)}
function worldK(e){return e<6?0:(e<10?1:(e<14?2:(e<18?3:(e<22?4:(e<26?5:6)))))}
function blendF(e){for(var i=1;i<7;i++){var b=BOUNDS[i];if(e>=b-1.2&&e<b)return smooth((e-(b-1.2))/1.2)}return 0}
function blendFrom(e){for(var i=1;i<7;i++){var b=BOUNDS[i];if(e>=b-1.2&&e<b)return i-1}return -1}

/* ---------- v6.1.0 SEAMLESS CAMERA ----------
   The camera is ONE continuous timeline — pure functions of elapsed
   time only. The old drift used sin(t*0.05+k): at every boundary k
   changed and the background visibly jumped. camPan never depends on
   the world index; camZoom is continuous (intro pull-back, gentle
   push through the journey, final rise) plus a small dolly bump that
   starts and ends at 0 inside every blend window, so the camera
   never stops and never jumps — the end frame of one world IS the
   visual start of the next (same hero, same ground line, same
   camera, crossfaded light). ---------- */
function camZoom(e){
  var z=keyAt(ZOOM_KEYS,e);
  var f=blendF(e);
  if(f>0)z+=0.015*Math.sin(Math.PI*f);
  return z;
}
function camPan(e,t){return keyAt(PAN_KEYS,e)+10*Math.sin(t*0.05)}
/* Per-world camera signatures (v6.1.0 refinement): each world has its
   own camera direction — pyramids push in, citadel widens, bibliotheca
   pushes toward the sea, qaitbay pulls back to the horizon, the tower
   rises to the panorama, abusimbel pushes between the statues, aswan
   rises to the finale. Continuity is guaranteed by construction: the
   keys share their values at every boundary and the interpolation is
   smoothstep, so the end frame of one world IS the start of the
   next — no jump is possible. */
var ZOOM_KEYS=[[0,1.10],[2,1.00],[6,1.05],[10,1.02],[14,1.04],[18,1.01],[22,1.08],[26,1.03],[30,1.06]];
var PAN_KEYS=[[0,0],[2,-8],[6,10],[10,-6],[14,14],[18,-10],[22,8],[26,-4],[30,6]];
function keyAt(keys,e){
  for(var i=1;i<keys.length;i++){
    if(e<=keys[i][0]){var u=(e-keys[i-1][0])/(keys[i][0]-keys[i-1][0]);return keys[i-1][1]+(keys[i][1]-keys[i-1][1])*smooth(u);}
  }
  return keys[keys.length-1][1];
}
/* Per-world haze tint (v6.1.0 refinement): the horizon haze takes the
   world's own light — sea blue at the bibliotheca, dusk purple at the
   tower — so the haze crossfades with the worlds instead of staying
   one gold for every scene. */
var HAZE_TINT={sand:[255,233,168],stone:[255,217,168],marble:[191,227,255],rock:[220,232,244],dusk:[217,184,255],gold:[255,233,168],nubian:[255,201,217]};

/* ---------- pre-rendered world images + hero sprites ----------
   v5.2.0 FUNCTION FIRST: lazy-load — only the current world is loaded
   at startup, the next world preloads while the current one plays.
   The old PS4 WebKit decodes 7 large JPEGs up front otherwise.
   A world whose image has not arrived yet falls back to the vector
   scene (drawWorld already handles a missing image). ---------- */
var imgs=[];
function loadWorld(i){if(i<0||i>6||imgs[i])return;var im=new Image();im._ok=false;im.onload=function(){this._ok=true};im.onerror=function(){this._ok=false};im.src=WORLDS[i].img;imgs[i]=im;}
loadWorld(0);
var HERO={};
(function(){
  var names=['idle','run1','run2','jump','land','celebrate'];
  for(var i=0;i<names.length;i++){
    (function(n){
      var im=new Image();im._ok=false;
      im.onload=function(){this._ok=true};im.onerror=function(){this._ok=false};
      im.src='assets/hero/hero-'+n+'.png';HERO[n]=im;
    })(names[i]);
  }
})();

/* ---------- brand config (template-ready identity, fetched, never blocking) ---------- */
function applyConfig(cfg){
  if(!cfg)return;
  try{
    if(typeof cfg.signature==='string')CONFIG.signature=cfg.signature;
    if(typeof cfg.signatureAr==='string')CONFIG.signatureAr=cfg.signatureAr;
    if(cfg.worlds&&cfg.worlds.length===7){
      for(var i=0;i<7;i++){
        if(typeof cfg.worlds[i].name==='string')WORLDS[i].name=cfg.worlds[i].name;
        if(typeof cfg.worlds[i].desc==='string')WORLDS[i].desc=cfg.worlds[i].desc;
      }
    }
    var sig=document.querySelector('.signature');
    if(sig){sig.childNodes[0].nodeValue=CONFIG.signature;var sm=sig.querySelector('small');if(sm)sm.textContent=CONFIG.signatureAr;}
  }catch(e){}
}
(function(){
  try{
    var x=new XMLHttpRequest();
    x.open('GET','assets/brand-config.json',true);
    x.onreadystatechange=function(){if(x.readyState===4&&x.status===200){try{applyConfig(JSON.parse(x.responseText))}catch(e){}}};
    x.send(null);
  }catch(e){}
})();

/* ---------- adaptive quality (auto, no selection screen) ----------
   v5.2.0 FUNCTION FIRST: a real PS4 browser starts in COMPAT (the
   lightweight mode) — its old WebKit cannot carry ULTRA particles +
   lighting + a full repaint every frame. It upgrades only if the
   hardware proves fast (fps>=50 for two windows). ---------- */
function isPS4(){try{return /PlayStation 4/i.test(navigator.userAgent||'')}catch(e){return false}}
var quality=isPS4()?'compat':'balanced',frames=0,fpsT0=nowMs(),evaluated=0;
function fpsTick(now){
  frames++;var dt=(now-fpsT0)/1000;
  if(dt>=3){var fps=frames/dt;frames=0;fpsT0=now;evaluated++;
    if(evaluated<=2&&fps>=50)quality='ultra';
    else if(fps<25)quality='compat';
    else if(fps<35&&quality==='ultra')quality='balanced';
  }
}
function particleTarget(){return quality==='ultra'?70:(quality==='balanced'?40:15)}

/* ---------- vector fallback scenes (used only if a world image fails) ---------- */
var FALLBACK={
 sand:{sky:['#c98a3c','#f2c14e','#ffe9a8'],far:'#b98a4a',near:'#8a6238',ground:'#6d4c33',top:'#e8c25e'},
 stone:{sky:['#8a4a3c','#e88a5c','#ffd98a'],far:'#a87a4a',near:'#8a6238',ground:'#5d4a3a',top:'#c9a86a'},
 marble:{sky:['#2f6fb4','#7ec3e8','#eaf6ff'],far:'#5d8f9a',near:'#3d7a8a',ground:'#6d7a72',top:'#d8e8e8'},
 rock:{sky:['#7a4a6a','#e88a6a','#ffd9a8'],far:'#8a6a72',near:'#5d4a5e',ground:'#5d4a3a',top:'#c9a86a'},
 dusk:{sky:['#3a2d5e','#8a5a9a','#ffb347'],far:'#5d4a7a',near:'#3d3258',ground:'#4a3a4e',top:'#b06ab0'},
 gold:{sky:['#8a5a3c','#e8a55c','#ffe9a8'],far:'#a87a4a',near:'#8a6238',ground:'#6d4c33',top:'#e8c25e'},
 nubian:{sky:['#5a3a6e','#e87a8a','#ffcb85'],far:'#7a5a8a',near:'#4d3a5e',ground:'#6d4c33',top:'#e87aa8'}
};
function vectorWorld(k){
  var f=FALLBACK[WORLDS[k].theme],gr=g.createLinearGradient(0,0,0,H);
  gr.addColorStop(0,f.sky[0]);gr.addColorStop(0.55,f.sky[1]);gr.addColorStop(0.92,f.sky[2]);
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  circ(W*0.79,H*0.2,44,'#ffe2a4');circ(W*0.79,H*0.2,30,'#fff6cf');
  for(var i=0;i<5;i++){var mx=i*220-40,mh=90+((i*37)%60);
    poly([[mx,H*0.62],[mx+90,H*0.62-mh],[mx+180,H*0.62]],f.far);
    poly([[mx+40,H*0.62],[mx+130,H*0.62-mh*0.7],[mx+220,H*0.62]],f.near);}
  R(0,Math.round(H*GROUND),W,H-Math.round(H*GROUND),f.ground);
  R(0,Math.round(H*GROUND),W,8,f.top);
}

/* ---------- world background: image anchored on the ground line,
   slow horizontal drift only (the ground line never moves), or the
   vector fallback when the image fails ---------- */
function drawWorld(k,alpha,drift){
  var im=imgs[k];
  g.save();g.globalAlpha=alpha;
  if(im&&im._ok&&im.naturalWidth){
    var z=(quality==='compat')?1.0:1.06;
    var dw=W*z,dh=H*z,top=Math.round(H*GROUND)-0.80*dh;
    /* v6.1.0: drift is now camera pan in pixels — clamp it to the
       zoom margin so the image never slides past the canvas edge
       (in COMPAT the margin is 0, so the pan is 0 there; the camera
       zoom still moves). */
    var margin=Math.max(0,(dw-W)/2);
    var dx=clamp(drift,-margin,margin);
    g.drawImage(im,(W-dw)/2+dx,top,dw,dh);
  }else{vectorWorld(k);}
  g.restore();
}

/* ---------- lighting: rays / fog / washes (ULTRA + BALANCED only).
   v6.1.0: takes a multiplier m (0..1) so the lighting crossfades
   with the worlds during a blend instead of snapping to the new
   world's wash at the blend start. ---------- */
function lighting(k,t,m){
  if(quality==='compat')return;
  m=(m==null?1:m);if(m<=0)return;
  g.save();
  if(k===0){
    g.globalAlpha=0.10*m;g.fillStyle='#ffe9a8';
    for(var i=0;i<3;i++){var rx=120+i*95+Math.sin(t*0.1+i)*8;
      poly([[rx,0],[rx+48,0],[rx-70,H],[rx-130,H]],'#ffe9a8');}
    g.globalAlpha=0.07*m;g.fillStyle='#ffb347';g.fillRect(0,0,W,H);
  }else if(k===1){
    g.globalAlpha=0.10*m;g.fillStyle='#ffb347';g.fillRect(0,0,W,H);
    g.globalAlpha=0.10*m;g.fillStyle='#ffe9a8';
    for(var j=0;j<2;j++){var sx=W*0.70+j*70;
      poly([[sx,0],[sx+40,0],[sx-40,H],[sx-90,H]],'#ffe9a8');}
  }else if(k===2){
    g.globalAlpha=0.08*m;g.fillStyle='#7ec3e8';g.fillRect(0,0,W,H*0.6);
    g.globalAlpha=0.12*m;g.fillStyle='#fff6cf';
    circ(W*0.79,H*0.16,52,'#fff6cf');
  }else if(k===3){
    var gr=g.createLinearGradient(0,H*0.45,0,H*0.78);
    gr.addColorStop(0,'rgba(220,232,244,0)');gr.addColorStop(0.5,'rgba(220,232,244,'+(0.20*m).toFixed(3)+')');gr.addColorStop(1,'rgba(220,232,244,0)');
    g.fillStyle=gr;g.fillRect(0,H*0.45,W,H*0.33);
    g.globalAlpha=0.08*m;g.fillStyle='#ff9a5c';g.fillRect(0,0,W,H);
  }else if(k===4){
    g.globalAlpha=0.10*m;g.fillStyle='#b06ab0';g.fillRect(0,0,W,H*0.55);
    g.globalAlpha=0.08*m;g.fillStyle='#ffd76a';g.fillRect(0,H*0.55,W,H*0.45);
  }else if(k===5){
    g.globalAlpha=0.10*m;g.fillStyle='#ffe9a8';
    poly([[W*0.66,0],[W*0.72,0],[W*0.6,H],[W*0.52,H]],'#ffe9a8');
    g.globalAlpha=0.09*m;g.fillStyle='#ffb347';g.fillRect(0,0,W,H);
  }else{
    g.globalAlpha=0.10*m;g.fillStyle='#ff9a5c';g.fillRect(0,0,W,H);
    g.globalAlpha=0.08*m;g.fillStyle='#b06ab0';g.fillRect(0,0,W,H*0.5);
    g.globalAlpha=0.10*m;g.fillStyle='#ffe2a4';
    poly([[W*0.60,0],[W*0.66,0],[W*0.54,H],[W*0.46,H]],'#ffe2a4');
  }
  g.restore();
}

/* ---------- v6.1.0 horizon haze (depth layer) ----------
   A soft warm band at the horizon that drifts at HALF the camera pan
   (parallax: a far layer moves slower than the world), plus faint
   ground mist. Skipped in COMPAT. During blends it is drawn for
   both worlds with the same weights as the lighting. It is drawn
   inside the camera transform, so its own -pan/2 shift is relative
   to the camera: net movement 0.5x pan. ---------- */
function haze(k,t,m,pan){
  if(quality==='compat')return;
  m=(m==null?1:m);if(m<=0)return;
  var tc=HAZE_TINT[WORLDS[k].theme]||HAZE_TINT.sand;
  g.save();
  var gr=g.createLinearGradient(0,H*0.55,0,H*0.82);
  gr.addColorStop(0,'rgba('+tc[0]+','+tc[1]+','+tc[2]+',0)');
  gr.addColorStop(0.5,'rgba('+tc[0]+','+tc[1]+','+tc[2]+','+(0.10*m).toFixed(3)+')');
  gr.addColorStop(1,'rgba('+tc[0]+','+tc[1]+','+tc[2]+',0)');
  g.fillStyle=gr;
  g.fillRect(-(pan||0)*0.5-40,H*0.55,W+80,H*0.27);
  g.restore();
}

/* ---------- hero: the pharaoh hero (V2 pack, transparent PNGs:
   IDLE / RUN1 / RUN2 / JUMP / LAND / CELEBRATE). Local origin = feet
   centre. The run is a real 2-frame cycle — the frames swap exactly
   at the foot-strike (the bob minimum, where sin(ph*2) crosses 0),
   so the leading leg changes with each step. LAND and CELEBRATE are
   real sprites (no squash stand-in). A compact code-drawn figure is
   the fallback only when no sprite has loaded yet. ---------- */
function star5(x,y,r,k){
  g.fillStyle=k;g.beginPath();
  for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;
    var px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;
    if(i===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.closePath();g.fill();
}
function fallbackHero(x,feetY){
  var gy=Math.round(H*GROUND);
  ell(x+4,gy+4,36,5,'rgba(20,32,20,0.32)');
  circ(x,feetY-93,13,'#fbc88a');
  g.fillStyle='#d23b2e';g.beginPath();g.arc(x,feetY-94,14,Math.PI,0);g.fill();
  R(x-13,feetY-80,26,30,'#f7ead0');
  poly([[x-13,feetY-78],[x-2,feetY-78],[x-2,feetY-52],[x-13,feetY-52]],'#6b4a2f');
  poly([[x+3,feetY-78],[x+13,feetY-78],[x+13,feetY-52],[x+3,feetY-52]],'#6b4a2f');
  star5(x,feetY-64,4.5,'#ffd76a');
}
function spriteHero(x,feetY,pose,ph,t,jumpY){
  var gy=Math.round(H*GROUND);
  var sh=clamp(1-jumpY/260,0.35,1);
  ell(x+4,gy+4,36*sh,5,'rgba(20,32,20,0.32)');
  var key=pose;
  if(pose==='run')key=Math.sin(ph*2)>=0?'run1':'run2';
  var im=HERO[key]&&HERO[key]._ok?HERO[key]:(HERO.idle&&HERO.idle._ok?HERO.idle:null);
  if(!im){fallbackHero(x,feetY);return;}
  var targetH=110,targetW=targetH*im.naturalWidth/im.naturalHeight;
  var bob=0,tilt=0,squash=1;
  if(pose==='idle'){bob=Math.sin(t*2)*2;squash=1+0.02*Math.sin(t*2);}
  else if(pose==='run'){bob=Math.abs(Math.sin(ph*2))*3-1.5;tilt=0.05;}
  else if(pose==='jump'){tilt=-0.07;}
  else if(pose==='land'){/* real land sprite, already crouched */}
  else if(pose==='celebrate'){bob=Math.sin(t*3)*2;squash=1+0.03*Math.sin(t*3);}
  g.save();
  g.translate(Math.round(x),Math.round(feetY+bob));
  g.rotate(tilt);
  g.scale(1,squash);
  g.drawImage(im,-targetW/2,-targetH,targetW,targetH);
  g.restore();
}

/* ---------- coins (gold star coins, spinning) ---------- */
function coin(x,y,p){
  var s=Math.abs(Math.cos(p))*0.85+0.15;
  g.save();g.translate(x,y);
  circ(0,0,12,'rgba(255,227,138,0.25)');
  g.scale(s,1);
  circ(0,0,9,'#f5b53d');circ(0,0,6,'#ffe38a');
  star5(0,0,4,'#d08d36');
  g.restore();
}
var COINS=[],OBSTACLES=[[],[],[],[],[],[],[]];
(function(){
  var i;for(i=0;i<28;i++)COINS.push({x:480+i*150,up:i%4===0});
  var pos=[[700],[1300],[1900],[2500],[3100],[3700],[]];
  for(i=0;i<7;i++)OBSTACLES[i]=pos[i];
})();
function obstacle(k,x){
  var y0=Math.round(H*GROUND);
  if(k===2){
    R(x-15,y0-34,30,12,'#a52a2a');R(x-15,y0-34,30,2,'#d8a94e');
    R(x-13,y0-22,26,10,'#2f6fb4');R(x-13,y0-22,26,2,'#7ec3e8');
    R(x-15,y0-12,30,12,'#c9a227');R(x-15,y0-12,30,2,'#ffe38a');
  }else if(k===3){
    R(x-16,y0-32,32,32,'#7a5238');R(x-16,y0-32,32,4,'#5d3d27');R(x-16,y0-2,32,4,'#5d3d27');
    poly([[x-16,y0-32],[x+16,y0],[x+16,y0-6],[x-10,y0-32]],'#8a6248');
  }else{
    var top=(k===1||k===4)?'#9aa5ad':'#c9a86a',face=(k===1||k===4)?'#7d8894':'#a88a58';
    R(x-17,y0-30,34,30,face);R(x-17,y0-30,34,4,top);R(x-17,y0-14,34,2,'#6d6357');R(x-2,y0-30,2,30,'#6d6357');
    if(k===0)star5(x,y0-15,5,'#e8c25e');
    else if(k===5){circ(x,y0-15,5,'#e8c25e');}
  }
}

/* ---------- particles (world ambience + run/land dust) ---------- */
var parts=[];
function spawnParticle(kind,x,y){
  var p={kind:kind,x:x,y:y,vx:0,vy:0,r:2,life:1,rot:0,vr:0,shape:'dot',color:'#ffe9a8'};
  /* v6.1.0 particle depth: far particles drift slow and small,
     near particles fast and large (dust keeps its own behaviour). */
  var depth=kind==='dust'?1:(rand(parts.length+17)<0.5?0.5:1.4);
  p.depth=depth;
  if(kind==='sand'){p.vx=(rand(parts.length+1)-0.5)*10;p.vy=6+rand(parts.length+3)*8;p.r=1.5+rand(parts.length+5)*2;p.life=3+rand(parts.length+7)*2;p.color='#e8c878';}
  else if(kind==='lantern'){p.vx=(rand(parts.length+1)-0.5)*5;p.vy=-5-rand(parts.length+3)*7;p.r=1.5+rand(parts.length+5)*2;p.life=3+rand(parts.length+7)*2;p.color='#ffd26e';}
  else if(kind==='page'){p.vx=-8-rand(parts.length+1)*10;p.vy=8+rand(parts.length+3)*8;p.r=3+rand(parts.length+5)*2.5;p.life=4+rand(parts.length+7)*2;p.rot=rand(parts.length+9)*6;p.vr=(rand(parts.length+11)-0.5)*3;p.shape='page';p.color='#fff8e6';}
  else if(kind==='spray'){p.vx=(rand(parts.length+1)-0.5)*14;p.vy=-2+rand(parts.length+3)*10;p.r=1+rand(parts.length+5)*1.8;p.life=2+rand(parts.length+7)*2;p.color='#dcf0ff';}
  else if(kind==='light'){p.vx=(rand(parts.length+1)-0.5)*4;p.vy=-2-rand(parts.length+3)*4;p.r=1.5+rand(parts.length+5)*1.5;p.life=2+rand(parts.length+7)*2;p.shape='cross';p.color='#ffe69a';}
  else if(kind==='ember'){p.vx=(rand(parts.length+1)-0.5)*6;p.vy=-8-rand(parts.length+3)*12;p.r=1.5+rand(parts.length+5)*2;p.life=2+rand(parts.length+7)*2;p.color='#ffc85a';}
  else if(kind==='petal'){p.vx=-10-rand(parts.length+1)*12;p.vy=10+rand(parts.length+3)*10;p.r=3+rand(parts.length+5)*2.5;p.life=3+rand(parts.length+7)*2;p.rot=rand(parts.length+9)*6;p.vr=(rand(parts.length+11)-0.5)*4;p.shape='leaf';p.color='#e87aa8';}
  else{p.vx=(rand(parts.length+1)-0.5)*22;p.vy=-4-rand(parts.length+3)*8;p.r=3+rand(parts.length+5)*3;p.life=0.6+rand(parts.length+7)*0.5;p.color='#d6b47a';}
  p.vx*=depth;p.vy*=depth;p.r*=(depth===0.5?0.7:(depth===1.4?1.3:1));
  parts.push(p);
}
function drawParticles(dt){
  var i,p;
  for(i=parts.length-1;i>=0;i--){
    p=parts[i];p.life-=dt;
    if(p.life<=0){parts.splice(i,1);continue}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
    if(p.kind==='spray')p.x+=Math.sin(ambT()*3+p.y*0.03)*10*dt;
    if(p.kind==='page'||p.kind==='petal')p.x+=Math.sin(ambT()*3+p.y*0.03)*14*dt;
    if(p.y>H+10||p.x<-20||p.x>W+20){parts.splice(i,1);continue}
    var a=clamp(p.life,0,1);
    if(p.shape==='cross'){g.save();g.globalAlpha=a*0.9;g.strokeStyle=p.color;g.lineWidth=1.5;
      g.beginPath();g.moveTo(p.x-p.r*2,p.y);g.lineTo(p.x+p.r*2,p.y);g.moveTo(p.x,p.y-p.r*2);g.lineTo(p.x,p.y+p.r*2);g.stroke();g.restore();}
    else if(p.shape==='leaf'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.globalAlpha=a;poly([[-p.r,0],[0,-p.r*0.6],[p.r,0],[0,p.r*0.6]],p.color);g.restore()}
    else if(p.shape==='page'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.globalAlpha=a*0.9;R(-p.r*0.7,-p.r,p.r*1.4,p.r*2,p.color);g.restore()}
    else{circ(p.x,p.y,p.r,'rgba(255,255,255,0)');g.save();g.globalAlpha=a*0.85;g.fillStyle=p.color;g.beginPath();g.arc(p.x,p.y,p.r,0,6.2832);g.fill();g.restore();}
  }
}

/* ---------- journey math (pure functions of elapsed time) ---------- */
function dist(e){
  var j=e-2;
  if(j<=0)return 0;
  if(j<24)return RUN*j;
  if(j<28){var u=(j-24)/4;return RUN*(24+4*(u-0.75*(u*u*u-0.5*u*u*u*u)));}
  return RUN*26.5;
}
function heroScreenX(e){return W*(0.35+0.25*smooth((e-26)/4))}
function heroPose(e){return e<2?'idle':(e<30?'run':'celebrate')}
function jumpYAt(heroWorld,k){
  var j=0;
  for(var i=0;i<OBSTACLES[k].length;i++){
    var d=heroWorld-OBSTACLES[k][i];
    if(d>-70&&d<70){var q=(d+70)/140;j=Math.max(j,95*4*q*(1-q));}
  }
  return j;
}

/* ---------- paint ---------- */
var coinHit={},prevJump=0,prevHeroWorld=0,prevK=-1,arrived=false,paints=0;
function paint(){
  if(cineFail==='1')throw new Error('qa-cinefail');
  if(cineFail==='late'&&paints>=5)throw new Error('qa-cinefail-late');
  paints++;
  var t=ambT(),e=scene==='home'?(reduced?30:elapsed()):0;
  var k=scene==='home'?worldK(e):(scene==='status'?6:(scene==='offline'?0:(scene==='error'?3:(scene==='about'?4:(scene==='sources'?2:5)))));
  loadWorld(k);if(scene==='home'){loadWorld(k+1);loadWorld(k+2);}
  var gy=Math.round(H*GROUND);
  g.clearRect(0,0,W,H);
  g.save();
  /* v6.1.0 SEAMLESS CAMERA: one continuous timeline. camZoom/camPan
     are pure functions of elapsed time — the old drift depended on
     the world index k and jumped at every boundary. Both worlds in a
     blend share the same camera, so the end frame of one world is
     the visual start of the next. */
  var z=1,pan=14*Math.sin(t*0.05);
  if(scene==='home'&&!reduced){z=camZoom(e);pan=camPan(e,t);}
  g.translate(W/2,gy);g.scale(z,z);g.translate(-W/2,-gy);
  var bf=0,bfrom=-1;
  if(scene==='home'){
    bf=blendF(e);bfrom=blendFrom(e);
    if(bf>0&&bfrom>=0){drawWorld(bfrom,1-bf,pan);drawWorld(k,bf,pan);}
    else drawWorld(k,1,pan);
    if(bf>0&&bfrom>=0){haze(bfrom,t,1-bf,pan);haze(k,t,bf,pan);}else haze(k,t,1,pan);
  }else{
    drawWorld(k,1,pan);
    if(scene==='offline'){R(0,0,W,H,'rgba(8,18,48,0.55)');
      for(var si=0;si<80;si++){R(rand(si+1)*W,rand(si+200)*H*0.5,si%8===0?2:1,si%8===0?2:1,si%5===0?'#f8d993':'#9fb8d2');}
      circ(W*0.79,H*0.18,26,'#e5d6ac');}
    else if(scene==='error'){R(0,0,W,H,'rgba(90,30,40,0.30)');}
    else if(scene==='sources'){R(0,0,W,H,'rgba(40,26,60,0.28)');}
  }
  lastCam={zoom:z,pan:pan,world:k,blend:bf,from:bfrom};
  var wx=scene==='home'?dist(e):0;
  if(scene==='home'){
    var i,x;
    /* v6.1.0: obstacles crossfade with the worlds during a blend —
       the outgoing world's obstacles fade out while the incoming
       world's fade in, so no obstacle pops in or out at a boundary. */
    if(bf>0&&bfrom>=0){
      g.save();g.globalAlpha=1-bf;
      for(i=0;i<OBSTACLES[bfrom].length;i++){x=OBSTACLES[bfrom][i]-wx;if(x>-60&&x<W+60)obstacle(bfrom,x);}
      g.restore();
      g.save();g.globalAlpha=bf;
      for(i=0;i<OBSTACLES[k].length;i++){x=OBSTACLES[k][i]-wx;if(x>-60&&x<W+60)obstacle(k,x);}
      g.restore();
    }else{
      for(i=0;i<OBSTACLES[k].length;i++){x=OBSTACLES[k][i]-wx;if(x>-60&&x<W+60)obstacle(k,x);}
    }
    for(i=0;i<COINS.length;i++){x=COINS[i].x-wx;if(x>-20&&x<W+20&&!coinHit[i])coin(x,gy-34-(COINS[i].up?48:0),t*3+i);}
    var hx=heroScreenX(e),heroWorld=wx+hx;
    var jy=jumpYAt(heroWorld,k);
    var pose=heroPose(e);
    if(jy>0)pose='jump';
    else if(prevJump>0)pose='land';
    spriteHero(hx,gy-jy,pose,wx*0.045,t,jy);
    /* dust while running + on landing */
    if(pose==='run'&&Math.floor(t*4)!==Math.floor((t-0.016)*4))spawnParticle('dust',hx-14,gy-2);
    if(prevJump>0&&jy===0){for(var d=0;d<5;d++)spawnParticle('dust',hx-10+d*5,gy-2);}
    prevJump=jy;prevHeroWorld=heroWorld;
    /* ambient particles for the current world */
    var target=particleTarget();
    if(parts.length<target)spawnParticle(WORLDS[k].particle,rand(parts.length+13)*W,rand(parts.length+41)*H*0.6);
  }else{
    var sx=scene==='status'?W*0.60:W*0.63;
    spriteHero(sx,gy,scene==='status'?'celebrate':'idle',0,t,0);
    if(parts.length<10)spawnParticle(WORLDS[k].particle,rand(parts.length+13)*W,rand(parts.length+41)*H*0.6);
  }
  /* v6.1.0: lighting crossfades with the worlds — the outgoing
     world's wash fades out while the incoming world's fades in. */
  if(scene==='home'&&bf>0&&bfrom>=0){lighting(bfrom,t,1-bf);lighting(k,t,bf);}
  else lighting(k,t,1);
  g.restore();
  drawParticles(0.016);
}

/* ---------- device / pages / render (production glue, v4 behaviour) ---------- */
function device(){var ua=navigator.userAgent||'',m=ua.match(/PlayStation 4[ /]+([0-9.]+)/i),is=/PlayStation 4/i.test(ua);return {ps:is,fw:m?m[1]:null,text:is?(m?'PS4 • إصدار النظام '+m[1]:'تم التعرف على PS4 • الإصدار غير متاح'):'افتح من متصفح PS4 لعرض إصدار النظام'}}
/* v6.0.0 HOST EDITION: the host classification (GodaHost, assets/host.js).
   Returns null when host.js failed to load — the activation UI then
   stays hidden rather than guessing. States: ready / not-ps4 /
   unknown-firmware / unsupported. */
function host(){try{return window.GodaHost?GodaHost.classify(navigator.userAgent||''):null}catch(e){return null}}
function hostNote(h){
  if(!h)return 'تعذر تحميل مصنّف الاستضافة؛ لن يتم عرض زر تفعيل.';
  if(h.state==='ready')return 'طريقة هذا الإصدار: '+(h.method?h.method.label:'')+(h.method&&h.method.note?' — '+h.method.note:'');
  if(h.state==='not-ps4')return 'افتح الموقع من متصفح جهاز PS4 لعرض زر التفعيل.';
  if(h.state==='unknown-firmware')return 'تعذر قراءة إصدار النظام؛ لن يتم تخمين الإصدار أو طلب اختياره يدويًا.';
  return 'لا توجد طريقة موثقة للمتصفح فقط لهذا الإصدار؛ لن يتم فتح أي مسار.';
}
function hostLaunchHTML(h){
  if(!h||h.state!=='ready'||!h.target)return '';
  return '<a class="action host-launch" id="host-launch" href="'+h.target+'">ابدأ التفعيل</a><small class="host-note">سيبدأ مسار المصدر الأصلي بعد الضغط. نتيجة العملية تحتاج تحققًا على الجهاز.</small>';
}
var PAGE_FILES={home:'index.html',status:'status.html',offline:'offline.html',error:'error.html',sources:'source-menu.html',about:'about.html','404':'404.html'};
function action(h,label,secondary){return '<a class="action'+(secondary?' secondary':'')+'" href="'+(PAGE_FILES[h]||'index.html')+'">'+label+'</a>'}
function box(title,body){return '<div class="plaque"><strong>'+title+'</strong><small>'+body+'</small></div>'}
var pages={status:['CHAPTER VII / ASWAN','نهاية الرحلة','وصلت الشخصية إلى أسوان. هذه نهاية العرض السينمائي فقط.'],offline:['NIGHT / PYRAMIDS','العالم دون إنترنت','حالة الاتصال والتخزين المحلي للواجهة.'],error:['THE LOST PASSAGE / ERROR','تعذر إكمال التحميل','يمكن إعادة فتح العالم أو التحقق من اتصال الإنترنت.'],sources:['THE ARCHIVE / SOURCES','المصادر','العوالم المصرية السبع والشخصية من الحزمة المرجعية المرفقة لهذا التحديث.'],about:['THE ARCHIVE / CREDITS','الهوية والحقوق','GODA WORLD — تجربة سينمائية شخصية بتوقيع Mohamed Gouda.'],'404':['THE HIDDEN PATH / 404','الطريق غير موجود','الرابط الذي فتحته غير متاح داخل هذا العالم.']};
function render(){var d=device(),h=host(),p=pages[scene],screen=$('screen');$('world').className='world'+((scene==='about'||scene==='sources')?' legal':'');$('intro').className='intro'+(scene==='home'?'':' hidden');$('chapter').className='chapter'+(scene==='home'?'':' hidden');screen.className='screen'+(scene==='home'?' hidden':'');$('device-status').textContent=d.text;var fd=$('final-device');if(fd)fd.textContent=d.text;
/* v6.0.0 HOST EDITION: the activation button in the intro (status-first —
   it appears as soon as a supported firmware is detected, without
   waiting for the 30s cinematic). Guarded against duplicates: render()
   also runs on online/offline events. */
if(scene==='home'){
  var intro=$('intro'),old=document.getElementById('host-launch'),oldNote=document.getElementById('host-note');
  if(old)old.parentNode.removeChild(old);
  if(oldNote)oldNote.parentNode.removeChild(oldNote);
  if(h&&h.state==='ready'&&h.target){
    var a=document.createElement('a');a.id='host-launch';a.className='action host-launch';a.href=h.target;a.textContent='ابدأ التفعيل';
    var sm=document.createElement('small');sm.id='host-note';sm.className='host-note';sm.textContent='متصفح فقط — '+(h.method?h.method.method:'')+' • نتيجة العملية تحتاج تحققًا على الجهاز.';
    intro.appendChild(a);intro.appendChild(sm);
  }
}
if(scene==='home'){screen.innerHTML='';doc.title='GODA WORLD — The Egyptian Kingdom';return}var content='<div class="tag">'+p[0]+'</div><h1>'+p[1]+'</h1><p>'+p[2]+'</p>';if(scene==='status'){content+=box('<span class="statuslight"></span>'+d.text,'معلومات مقروءة من المتصفح؛ لا تتضمن تأكيدًا لأي تعديل أو إجراء على الجهاز.')+box('حالة الوظائف','<div class="detail"><div><b>التخزين المحلي</b><span id="func-cache">جارٍ التحقق…</span></div><div><b>تشغيل الصوت</b><span id="func-audio">جارٍ التحقق…</span></div><div><b>التفعيل / GoldHEN</b><span id="func-host">'+(h?(h.state==='ready'?('جاهز — '+(h.method?h.method.label:'')+'<br>'+hostLaunchHTML(h)):hostNote(h)):'تعذر تحميل مصنّف الاستضافة.')+'</span></div></div>')+action('home','إعادة العرض');}else if(scene==='offline'){content+=box(navigator.onLine?'الاتصال متاح وفق المتصفح':'المتصفح يبلغ عن عدم الاتصال','<span id="offline-state">جارٍ تجهيز التخزين المحلي...</span><br><span id="offline-audio"></span>')+action('home','العودة للعالم');}else if(scene==='error'){content+=box('لم تكتمل العملية','هذه صفحة حالة للمعاينة. في الموقع الفعلي ترتبط بمصدر الخطأ الحقيقي.')+action('home','إعادة المحاولة')+action('offline','حالة الاتصال',true);}else if(scene==='sources'){content+=box('مكتبة العالم','محركات الاستضافة والحمولات من مستودع MOHANDSCO (المصدر الأصلي GamerHack) — منسوخة كما هي دون تعديل. الصوت من حزمة GODA WORLD المرفقة.')+'<div class="detail"><div><b>VISUALS</b>٧ عوالم مصرية مرسومة مسبقًا + شخصية بطل 3D</div><div><b>AUDIO</b>موسيقى Retro Orchestral أصلية (كما في V5.0)</div><div><b>HOST ENGINE</b>g2all (PSFree/Lapse + afterglow) + حمولات 505 / 672 / 900v3 + GoldHEN v2.4b18.14</div><div><b>PSFree — AGPL-3.0</b>ملفات PSFree في g2all/700 وg2all/900 — AGPL-3.0-or-later © 2023-2025 anonymous. النص الكامل: gnu.org/licenses</div><div><b>SPECIAL THANKS</b>@_AlAzif, ChendoChap, @Kameleonre_, SiSTR0, Abc, Leeful, @SpecterDev, @sleirsgoevy, @Znullptr — والتصميم الأصلي: @GamerHack93.</div><div><b>HOST PAGES</b><a href="g2all/index.html">g2all</a> · <a href="505/index.html">505</a> · <a href="672/index.html">672</a> · <a href="672goldhen/index.html">672goldhen</a> · <a href="900goldhen/index.html">900goldhen</a> · <a href="900v3/index.html">900v3</a> · <a href="restore/index.html">restore</a></div></div>'+action('about','الحقوق')+action('home','الرئيسية',true);}else if(scene==='about'){content+='<img class="hero-shot" src="assets/hero/hero-portrait.png" alt="Goda — the Egyptian hero">'+box('Mohamed Gouda • 2026','علامات Atari وMario وPlayStation محفوظة لأصحابها. المشروع مستقل وليس منتجًا رسميًا من Atari أو Nintendo أو Sony.')+'<div class="detail"><div><b>EDITION</b>THE EGYPTIAN KINGDOM — NEXT GENERATION 2026</div><div><b>DESIGN</b>Modern 2.5D Egyptian cinematic</div></div>'+action('home','العودة للعالم');}else{content+=box('404 • NOT FOUND','لم يتم العثور على الصفحة المطلوبة.')+action('home','العودة للبداية');}screen.innerHTML=content;doc.title='GODA WORLD — '+p[1]}

/* ---------- home sync: chapters, journey, intro, final hold, SFX ---------- */
function syncHome(e){
  var k=worldK(e);
  if(k!==prevK){
    if(prevK>=0&&window.GodaAudio){try{GodaAudio.sfx('transition')}catch(err){}}
    prevK=k;
    $('chaptername').textContent=WORLDS[k].name;
    $('chapterdesc').textContent=WORLDS[k].desc;
  }
  $('journey').style.width=Math.min(100,e/30*100)+'%';
  var intro=$('intro'),cls=e<2?'intro':(e<26?'intro dim':(e<30?'intro royal':'intro done'));
  if(intro.className!==cls)intro.className=cls;
  if(e>=26&&!arrived){arrived=true;if(window.GodaAudio){try{GodaAudio.sfx('arrival')}catch(err){}}}
  var hw=dist(e)+heroScreenX(e);
  for(var i=0;i<COINS.length;i++){
    if(!coinHit[i]&&prevHeroWorld<COINS[i].x&&hw>=COINS[i].x){
      coinHit[i]=1;
      if(window.GodaAudio){try{GodaAudio.sfx('coin')}catch(err){}}
      for(var s=0;s<6;s++)spawnParticle('sparkle',heroScreenX(e),Math.round(H*GROUND)-50);
    }
  }
  if(prevJump===0&&jumpYAt(hw,k)>0&&window.GodaAudio){try{GodaAudio.sfx('jump')}catch(err){}}
  if(e>=30){
    var fs=$('final-status');
    if(fs&&fs.className.indexOf('show')<0){
      fs.className+=' show';
      var fd=$('final-device');if(fd)fd.textContent=device().text;
      /* v6.0.0 HOST EDITION: the activation button on the final plaque
         too (the intro button is the status-first one; this one is for
         the visitor who watched the whole journey). */
      var hh=host();
      if(hh&&hh.state==='ready'&&hh.target&&!document.getElementById('host-launch-final')){
        var fa=document.createElement('a');fa.id='host-launch-final';fa.className='action host-launch';fa.href=hh.target;fa.textContent='ابدأ التفعيل';
        fs.insertBefore(fa,fs.firstChild);
      }
    }
  }
}

function init(){var p=window.GODA_PAGE||'home';scene=(p==='home'||pages[p])?p:'404';coinHit={};prevJump=0;prevHeroWorld=0;prevK=-1;arrived=false;render();if(reduced&&scene==='home'){var fs=$('final-status');if(fs){fs.className+=' show';var fd=$('final-device');if(fd)fd.textContent=device().text;}$('intro').className='intro done';$('chaptername').textContent=WORLDS[6].name;$('chapterdesc').textContent=WORLDS[6].desc;$('journey').style.width='100%';}if(noCine){disableCinematic('nocine');return;}if(!g){disableCinematic('no-context');return;}paint()}
function fit(){var w=$('world').clientWidth,h=$('world').clientHeight;portrait=w/h<1.15;W=portrait?Math.max(405,Math.round(540*w/h)):960;H=540;c.width=W;c.height=H;if(g)g.imageSmoothingEnabled=true;if(!cineOff)paint()}
var paintFlip=false;
function tick(now){
  if(cineOff)return;
  try{
    if(!reduced){
      if(scene==='home')syncHome(elapsed());
      /* v5.2.0 FUNCTION FIRST: in COMPAT (the PS4 lightweight mode)
         paint every other frame (~30fps) and count only painted
         frames, so the quality engine measures real paint throughput,
         not the rAF rate. */
      if(quality!=='compat'||(paintFlip=!paintFlip)){fpsTick(now);paint();}
    }
  }catch(err){
    /* v6.1.0: a failing cinematic must never kill the page — after
       3 paint errors the engine disables itself (static fallback)
       and the UI keeps working. */
    cineErr++;
    if(cineErr>=3){disableCinematic('paint:'+(err&&err.message||err));return;}
  }
  requestAnimationFrame(tick);
}
$('audio-volume-toggle').onclick=function(){$('audio-controls').className=$('audio-controls').className==='audio open'?'audio':'audio open'};
window.addEventListener('resize',fit);
window.addEventListener('online',render);
window.addEventListener('offline',render);
/* v6.1.0: init/fit run inside try/catch so a cinematic failure
   never stops the rest of the script (SW registration, status
   sound) — render() (the UI) already ran inside init(). */
try{init();fit();}catch(err){disableCinematic('init:'+(err&&err.message||err))}
if(!reduced&&!cineOff)requestAnimationFrame(tick);

/* ---------- offline storage report (real service-worker state) ---------- */
var cacheEl=document.getElementById('offline-state'),audioCacheEl=document.getElementById('offline-audio');
function showCache(s,a){if(cacheEl)cacheEl.textContent=s;if(audioCacheEl)audioCacheEl.textContent=a||'';var fc=$('func-cache');if(fc)fc.textContent=s;}
function cacheReport(){
  if(!navigator.serviceWorker.controller){showCache('جارٍ تجهيز نسخة الواجهة؛ لا تفصل الإنترنت بعد.');return;}
  var channel=new MessageChannel(),timer=setTimeout(function(){showCache('لم يتأكد اكتمال التخزين؛ أعد المحاولة.');},5000);
  channel.port1.onmessage=function(e){clearTimeout(timer);var d=e.data||{};
    showCache(d.uiReady?'تم تخزين جميع موارد الواجهة':'لم يكتمل تخزين موارد الواجهة',d.audioReady?'تم تخزين ملفات الصوت':'ملفات الصوت غير مخزنة أو غير مرفقة.');};
  navigator.serviceWorker.controller.postMessage({type:'GODA_CACHE_STATUS'},[channel.port2]);
}
if('serviceWorker' in navigator&&typeof MessageChannel!=='undefined'&&/^https?:$/.test(location.protocol)){
  showCache('جارٍ تجهيز التخزين المحلي...');
  navigator.serviceWorker.addEventListener('controllerchange',cacheReport);
  navigator.serviceWorker.register('./sw.js').then(function(reg){if(reg.active)cacheReport();return navigator.serviceWorker.ready;}).then(cacheReport,function(){showCache('تعذر تجهيز التخزين المحلي؛ الأوفلاين غير مضمون.');});
}else{showCache('هذا المتصفح لا يتيح تخزين الواجهة بشكل مضمون.');}

/* ---------- status-page sound (v5.2.0 FUNCTION FIRST): a plain
   confirm only. Detecting a firmware version is not a success and
   never earned a 'win' sound — reaching Aswan proves nothing
   about the device. ---------- */
if(scene==='status'){
  setTimeout(function(){try{if(window.GodaAudio)GodaAudio.sfx('confirm');}catch(e){}},900);
  /* v5.3.0 FUNCTION LOCK: live audio status for the functions panel
     (status page only) — 'جاهز' means the audio system is loaded;
     autoplay itself may still wait for the first gesture. */
  setTimeout(function(){var fa=$('func-audio');if(!fa)return;try{fa.textContent=(document.getElementById('goda-music')&&window.GodaAudio)?'جاهز':'غير مفعّل في هذا المتصفح';}catch(e){fa.textContent='تعذّر التحقق من الصوت';}},1500);
}
/* v6.1.0 QA probes: camera() returns the live seamless-camera
   state (zoom/pan/world/blend) for continuity assertions;
   frameStats() samples the canvas pixels (mean brightness, spread,
   black fraction) to prove no black frame during a transition. */
function frameStats(){
  try{
    if(!g)return {error:'no-context'};
    var d=g.getImageData(0,0,W,H).data,n=d.length/4,sum=0,sum2=0,black=0;
    for(var i=0;i<d.length;i+=4){var m=(d[i]+d[i+1]+d[i+2])/3;sum+=m;sum2+=m*m;if(d[i]<8&&d[i+1]<8&&d[i+2]<8)black++;}
    var mean=sum/n,sd=Math.sqrt(Math.max(0,sum2/n-mean*mean));
    return {mean:Math.round(mean*10)/10,sd:Math.round(sd*10)/10,black:Math.round(black/n*1000)/10};
  }catch(e){return {error:String(e&&e.message||e)}}
}
window.GodaWorld={scene:scene,elapsed:elapsed,world:function(){return worldK(elapsed())},quality:function(){return quality},images:imgs,hero:HERO,paints:function(){return paints},host:function(){return host()},camera:function(){return lastCam},cineDisabled:function(){return cineOff},cineError:function(){return cineErrorReason},disableCinematic:disableCinematic,frameStats:frameStats};
})();
