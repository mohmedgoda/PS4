/* GODA WORLD — The Golden Kingdom v5.0.0 (NEXT GENERATION 2026).
 * Four pre-rendered 2.5D worlds (Emerald Valley / Highlands / Golden Road /
 * Royal Castle), an original code-drawn adventurer hero, a cinematic camera
 * (gentle zoom + slow drift + layered parallax ground) and a wall-clock
 * timeline (~30s) that is a pure function of elapsed visible time.
 *
 * TIMING FIX (GPT Work report, §08): v4 advanced `elapsed` by capped
 * frame deltas (dt = min(0.05, frame gap)) and froze it while the tab was
 * hidden. At low FPS each real second advanced the show by ~0.7s (71.46%
 * progress at second 30), and a hidden tab never advanced at all (a test
 * ran 126.8s wall-clock without finishing). v5 fixes the real cause:
 * elapsed = (now - t0 - hiddenMs) / 1000 — actual elapsed VISIBLE time,
 * never capped, never accumulated. rAF only renders the frame that
 * belongs to that elapsed time, so low FPS or a tab freeze can delay a
 * frame but can never stretch or stall the journey. The journey always
 * lasts ~30s of visible time; hidden time is excluded, not lost.
 *
 * The journey ends in a FINAL HOLD on this page (the live castle scene
 * with the real device status), never an auto-replay. Reaching the castle
 * proves nothing about the device. No recitation in this project.
 * ES5 only, safe for the old PS4 WebKit.
 */

(function(){'use strict';
var c=document.getElementById('scenery'),g=c.getContext('2d'),W=960,H=540,
scene='home',portrait=false,
reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,
doc=document;
var GROUND=0.80,RUN=135,BOUNDS=[10,17,24,30];
var WORLDS=[
 {id:'valley',name:'CHAPTER I — EMERALD VALLEY',desc:'THE ADVENTURE BEGINS',img:'assets/worlds/valley.jpg',particle:'sparkle',ground:'grass'},
 {id:'highlands',name:'CHAPTER II — THE HIGHLANDS',desc:'BEYOND THE HORIZON',img:'assets/worlds/highlands.jpg',particle:'snow',ground:'rock'},
 {id:'golden',name:'CHAPTER III — GOLDEN ROAD',desc:'A KINGDOM OF MEMORIES',img:'assets/worlds/golden.jpg',particle:'leaf',ground:'stone'},
 {id:'castle',name:'CHAPTER IV — THE ROYAL CASTLE',desc:'THE JOURNEY ENDS',img:'assets/worlds/castle.jpg',particle:'ember',ground:'carpet'}
];
var DEFAULT_CONFIG={brandName:'GODA WORLD',brandSubtitle:'THE GOLDEN KINGDOM',signature:'Mohamed Gouda',signatureAr:'محمد جودة • 2026',primaryColor:'#F5B53D',secondaryColor:'#76558C',worlds:WORLDS};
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
function worldK(e){return e<10?0:(e<17?1:(e<24?2:3))}
function blendF(e){for(var i=1;i<4;i++){var b=BOUNDS[i];if(e>=b-1.5&&e<b)return smooth((e-(b-1.5))/1.5)}return 0}
function blendFrom(e){for(var i=1;i<4;i++){var b=BOUNDS[i];if(e>=b-1.5&&e<b)return i-1}return -1}

/* ---------- pre-rendered world images (fallback: vector scene) ---------- */
var imgs=[];
(function(){for(var i=0;i<4;i++){var im=new Image();im._ok=false;im.onload=function(){this._ok=true};im.onerror=function(){this._ok=false};im.src=WORLDS[i].img;imgs.push(im);}})();

/* ---------- brand config (template-ready identity, fetched, never blocking) ---------- */
function applyConfig(cfg){
  if(!cfg)return;
  try{
    if(typeof cfg.signature==='string')CONFIG.signature=cfg.signature;
    if(typeof cfg.signatureAr==='string')CONFIG.signatureAr=cfg.signatureAr;
    if(cfg.worlds&&cfg.worlds.length===4){
      for(var i=0;i<4;i++){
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

/* ---------- adaptive quality (auto, no selection screen) ---------- */
var quality='balanced',frames=0,fpsT0=nowMs(),evaluated=0;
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
 grass:{sky:['#2f6fb4','#7ec3e8','#f2dd9e'],far:'#5d8f6a',near:'#3d7a52',ground:'#6d4c33',top:'#6fbf5e'},
 rock:{sky:['#5d7d99','#9db6c6','#dfe8ee'],far:'#7d8ea0',near:'#5d6b7a',ground:'#5d6b7a',top:'#e8f0f5'},
 stone:{sky:['#8a5a3c','#e8a55c','#ffd98a'],far:'#a87a4a',near:'#8a6238',ground:'#8d8578',top:'#b09a78'},
 carpet:{sky:['#4a2d5e','#a75d78','#ffcb85'],far:'#6a4a72',near:'#4d3a5e',ground:'#8d8578',top:'#a52a2a'}
};
function vectorWorld(k){
  var f=FALLBACK[WORLDS[k].ground],gr=g.createLinearGradient(0,0,0,H);
  gr.addColorStop(0,f.sky[0]);gr.addColorStop(0.55,f.sky[1]);gr.addColorStop(0.92,f.sky[2]);
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  circ(W*0.79,H*0.2,44,'#ffe2a4');circ(W*0.79,H*0.2,30,'#fff6cf');
  for(var i=0;i<5;i++){var mx=i*220-40,mh=90+((i*37)%60);
    poly([[mx,H*0.62],[mx+90,H*0.62-mh],[mx+180,H*0.62]],f.far);
    poly([[mx+40,H*0.62],[mx+130,H*0.62-mh*0.7],[mx+220,H*0.62]],f.near);}
}

/* ---------- world background (image + slow drift, or vector fallback) ---------- */
function drawWorld(k,alpha,drift){
  var im=imgs[k];
  g.save();g.globalAlpha=alpha;
  if(im&&im._ok&&im.naturalWidth){
    var z=(quality==='compat')?1.0:1.06,dx=drift*14,dy=drift*6;
    var dw=W*z,dh=H*z;
    g.drawImage(im,(W-dw)/2+dx,(H-dh)/2+dy,dw,dh);
  }else{vectorWorld(k);}
  g.restore();
}

/* ---------- scrolling ground (1x parallax, per world) ---------- */
function ground(k,off){
  var y0=Math.round(H*GROUND),i,gx;
  if(k===0){
    R(0,y0,W,H-y0,'#6d4c33');R(0,y0,W,9,'#6fbf5e');R(0,y0+9,W,3,'#4d8f43');
    for(i=0;i<40;i++){gx=mod(i*53-off,W+60)-30;R(gx,y0+14+rand(i+7)*72,3,3,'#5d3f2a')}
    for(i=0;i<26;i++){gx=mod(i*89-off,W+60)-30;R(gx,y0+1,2,6,'#8ed07e')}
  }else if(k===1){
    R(0,y0,W,H-y0,'#5d6b7a');R(0,y0,W,9,'#e8f0f5');R(0,y0+9,W,3,'#c8d6e2');
    for(i=0;i<36;i++){gx=mod(i*61-off,W+60)-30;R(gx,y0+14+rand(i+21)*70,4,3,'#46525f')}
    for(i=0;i<20;i++){gx=mod(i*97-off,W+60)-30;R(gx,y0+12+rand(i+55)*60,5,2,'#dfe9f2')}
  }else if(k===2){
    R(0,y0,W,H-y0,'#8d8578');
    for(i=-1;i<22;i++){gx=i*48-mod(off,48);R(gx,y0,46,H-y0,'#b09a78');R(gx+46,y0,2,H-y0,'#7d7268');R(gx,y0,46,4,'#c9b48f')}
    for(i=0;i<22;i++){gx=mod(i*71-off,W+60)-30;ell(gx,y0+16+rand(i+31)*60,5,2.5,'#e8a83c')}
  }else{
    R(0,y0,W,H-y0,'#8d8578');
    for(i=-1;i<22;i++){gx=i*48-mod(off,48);R(gx,y0,46,H-y0,'#9a8f7d');R(gx+46,y0,2,H-y0,'#6d6357')}
    R(0,y0+26,W,26,'#a52a2a');R(0,y0+26,W,3,'#d8a94e');R(0,y0+49,W,3,'#d8a94e');
    for(i=0;i<12;i++){gx=mod(i*83-off,W+60)-30;poly([[gx,y0+34],[gx+5,y0+29],[gx+10,y0+34],[gx+5,y0+39]],'#e8c25e')}
  }
}

/* ---------- lighting: rays / fog / washes (ULTRA + BALANCED only) ---------- */
function lighting(k,t){
  if(quality==='compat')return;
  g.save();
  if(k===0){
    g.globalAlpha=0.10;g.fillStyle='#ffe9a8';
    for(var i=0;i<3;i++){var rx=120+i*95+Math.sin(t*0.1+i)*8;
      poly([[rx,0],[rx+48,0],[rx-70,H],[rx-130,H]],'#ffe9a8');}
  }else if(k===1){
    var gr=g.createLinearGradient(0,H*0.45,0,H*0.78);
    gr.addColorStop(0,'rgba(220,232,244,0)');gr.addColorStop(0.5,'rgba(220,232,244,0.20)');gr.addColorStop(1,'rgba(220,232,244,0)');
    g.fillStyle=gr;g.fillRect(0,H*0.45,W,H*0.33);
  }else if(k===2){
    g.globalAlpha=0.10;g.fillStyle='#ffb347';g.fillRect(0,0,W,H);
    g.globalAlpha=0.12;g.fillStyle='#ffe9a8';
    for(var j=0;j<2;j++){var sx=W*0.72+j*70;
      poly([[sx,0],[sx+40,0],[sx-40,H],[sx-90,H]],'#ffe9a8');}
  }else{
    g.globalAlpha=0.08;g.fillStyle='#b06ab0';g.fillRect(0,0,W,H*0.5);
    g.globalAlpha=0.10;g.fillStyle='#ffe2a4';
    poly([[W*0.66,0],[W*0.72,0],[W*0.6,H],[W*0.52,H]],'#ffe2a4');
  }
  g.restore();
}

/* ---------- hero: original adventurer (red cap + goggles, red scarf,
   cream shirt, brown vest, blue jeans, brown boots). Code-drawn, so every
   pose stays one consistent character. Local origin = feet centre. ---------- */
function leg(x1,y1,x2,y2,x3,y3){
  g.strokeStyle='#2f6fb4';g.lineWidth=9;g.lineCap='round';
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.stroke();
  g.fillStyle='#6b4a2f';R(x3-2,y3-8,16,8,'#6b4a2f');R(x3+10,y3-5,6,5,'#6b4a2f');
}
function arm(x1,y1,x2,y2,x3,y3){
  g.strokeStyle='#f7ead0';g.lineWidth=8;g.lineCap='round';
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.stroke();
  circ(x3,y3,5.5,'#6b4a2f');
}
function star5(x,y,r,k){
  g.fillStyle=k;g.beginPath();
  for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;
    var px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;
    if(i===0)g.moveTo(px,py);else g.lineTo(px,py);}
  g.closePath();g.fill();
}
function hero(x,feetY,pose,ph,t,jumpY){
  var gy=Math.round(H*GROUND);
  var sh=clamp(1-jumpY/260,0.35,1);
  ell(x+4,gy+4,36*sh,5,'rgba(20,32,20,0.32)');
  var squash=(pose==='land')?0.88:1;
  g.save();g.translate(Math.round(x),Math.round(feetY));g.scale(1.06,squash);
  /* scarf, flowing behind */
  var wave=Math.sin(t*6)*4;
  poly([[-4,-78],[-24,-74+wave],[-38,-68+wave*1.5],[-30,-61+wave],[-12,-65]],'#c22e24');
  circ(-4,-76,4,'#a32420');
  var swF=Math.sin(ph)*15,swB=Math.sin(ph+Math.PI)*15;
  if(pose==='run'){
    leg(0,-54,swF*0.5+4,-30,swF,-2);
    leg(0,-54,swB*0.5-2,-30,swB,-2);
  }else if(pose==='jump'){
    leg(0,-54,8,-34,12,-20);
    leg(0,-54,-6,-32,-2,-16);
  }else if(pose==='land'){
    leg(0,-54,10,-26,14,0);
    leg(0,-54,-10,-26,-14,0);
  }else{
    leg(0,-54,4,-28,7,0);
    leg(0,-54,-3,-28,-7,0);
  }
  /* torso: cream shirt + brown vest + straps + star medallion + belt */
  R(-13,-80,26,30,'#f7ead0');
  poly([[-13,-78],[-2,-78],[-2,-52],[-13,-52]],'#6b4a2f');
  poly([[3,-78],[13,-78],[13,-52],[3,-52]],'#6b4a2f');
  R(-13,-72,26,3,'#4a3220');R(-13,-60,26,3,'#4a3220');
  star5(0,-64,4.5,'#ffd76a');
  R(-13,-54,26,5,'#4a3220');
  /* arms */
  if(pose==='run'){
    var aF=Math.sin(ph+Math.PI)*10,aB=Math.sin(ph)*10;
    arm(1,-76,10+aF,-62,16+aF,-50);
    arm(1,-76,-8+aB,-62,-14+aB,-50);
  }else if(pose==='jump'){
    arm(1,-76,12,-84,16,-96);
    arm(1,-76,-6,-64,-12,-54);
  }else if(pose==='victory'){
    arm(1,-76,-8,-86,-14,-98);
    arm(1,-76,12,-86,18,-98);
  }else{
    var sway=Math.sin(t*2)*2;
    arm(1,-76,-6,-62,-6+sway,-48);
    arm(1,-76,10,-62,12+sway,-48);
  }
  /* head: skin, red cap + brass goggles, hair, eye, smile */
  circ(5,-93,13,'#fbc88a');
  g.fillStyle='#d23b2e';g.beginPath();g.arc(5,-94,14,Math.PI,0);g.fill();
  R(6,-99,17,5,'#d23b2e');
  circ(-6,-98,4,'#6b4a2f');
  poly([[-9,-96],[-16,-104],[-7,-100]],'#6b4a2f');
  g.strokeStyle='#c9a227';g.lineWidth=2;
  g.fillStyle='#7fc4e8';g.beginPath();g.arc(2,-102,4.5,0,6.2832);g.fill();g.stroke();
  g.beginPath();g.arc(12,-102,4.5,0,6.2832);g.fill();g.stroke();
  g.strokeStyle='#c9a227';g.lineWidth=2;g.beginPath();g.moveTo(6,-102);g.lineTo(8,-102);g.stroke();
  circ(11,-92,3.5,'#ffffff');circ(12,-92,1.8,'#4a3220');
  g.strokeStyle='#a34d2d';g.lineWidth=1.5;g.beginPath();g.arc(10,-86,4,0.15*Math.PI,0.85*Math.PI);g.stroke();
  circ(14,-88,2,'rgba(214,90,70,0.55)');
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
var COINS=[],OBSTACLES=[[],[],[],[]];
(function(){
  var i;for(i=0;i<24;i++)COINS.push({x:640+i*148,up:i%4===0});
  var pos=[[700,1150],[1650,2150],[2700,3200],[]];
  for(i=0;i<4;i++)OBSTACLES[i]=pos[i];
})();
function obstacle(k,x){
  var y0=Math.round(H*GROUND);
  if(k===0){R(x-17,y0-30,34,30,'#8a7a68');R(x-17,y0-30,34,4,'#5fae5a');R(x-17,y0-14,34,2,'#6d6357');R(x-2,y0-30,2,30,'#6d6357')}
  else if(k===1){R(x-16,y0-32,32,32,'#7a5238');R(x-16,y0-32,32,4,'#5d3d27');R(x-16,y0-2,32,4,'#5d3d27');poly([[x-16,y0-32],[x+16,y0],[x+16,y0-6],[x-10,y0-32]],'#8a6248')}
  else{R(x-13,y0-36,26,36,'#cbb89a');R(x-15,y0-42,30,6,'#a89a7c');R(x-13,y0-18,26,2,'#a89a7c')}
}

/* ---------- particles (world ambience + run/land dust) ---------- */
var parts=[];
function spawnParticle(kind,x,y){
  var p={kind:kind,x:x,y:y,vx:0,vy:0,r:2,life:1,rot:0,vr:0};
  if(kind==='sparkle'){p.vx=(rand(parts.length+1)-0.5)*8;p.vy=-6-rand(parts.length+3)*10;p.r=1.5+rand(parts.length+5)*2;p.life=2+rand(parts.length+7)*2;}
  else if(kind==='snow'){p.vx=(rand(parts.length+1)-0.5)*6;p.vy=10+rand(parts.length+3)*12;p.r=1.5+rand(parts.length+5)*2.5;p.life=4+rand(parts.length+7)*3;}
  else if(kind==='leaf'){p.vx=-12-rand(parts.length+1)*14;p.vy=14+rand(parts.length+3)*10;p.r=3+rand(parts.length+5)*2.5;p.life=3+rand(parts.length+7)*2;p.rot=rand(parts.length+9)*6;p.vr=(rand(parts.length+11)-0.5)*4;}
  else if(kind==='ember'){p.vx=(rand(parts.length+1)-0.5)*6;p.vy=-8-rand(parts.length+3)*12;p.r=1.5+rand(parts.length+5)*2;p.life=2+rand(parts.length+7)*2;}
  else{p.vx=(rand(parts.length+1)-0.5)*22;p.vy=-4-rand(parts.length+3)*8;p.r=3+rand(parts.length+5)*3;p.life=0.6+rand(parts.length+7)*0.5;}
  parts.push(p);
}
function drawParticles(dt){
  var i,p;
  for(i=parts.length-1;i>=0;i--){
    p=parts[i];p.life-=dt;
    if(p.life<=0){parts.splice(i,1);continue}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
    if(p.kind==='snow')p.x+=Math.sin(ambT()*2+p.y*0.02)*8*dt;
    if(p.kind==='leaf')p.x+=Math.sin(ambT()*3+p.y*0.03)*14*dt;
    if(p.y>H+10||p.x<-20||p.x>W+20){parts.splice(i,1);continue}
    var a=clamp(p.life,0,1);
    if(p.kind==='sparkle'){g.save();g.globalAlpha=a*0.9;g.strokeStyle='#ffe9a8';g.lineWidth=1.5;
      g.beginPath();g.moveTo(p.x-p.r*2,p.y);g.lineTo(p.x+p.r*2,p.y);g.moveTo(p.x,p.y-p.r*2);g.lineTo(p.x,p.y+p.r*2);g.stroke();g.restore();}
    else if(p.kind==='snow'){circ(p.x,p.y,p.r,'rgba(255,255,255,'+(a*0.85)+')')}
    else if(p.kind==='leaf'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.globalAlpha=a;poly([[-p.r,0],[0,-p.r*0.6],[p.r,0],[0,p.r*0.6]],'#e8a83c');g.restore()}
    else if(p.kind==='ember'){circ(p.x,p.y,p.r,'rgba(255,200,90,'+(a*0.9)+')')}
    else{circ(p.x,p.y,p.r*(2-a),'rgba(214,180,122,'+(a*0.5)+')')}
  }
}

/* ---------- journey math (pure functions of elapsed time) ---------- */
function dist(e){
  var j=e-3;
  if(j<=0)return 0;
  if(j<21)return RUN*j;
  if(j<27){var u=(j-21)/6;return RUN*(21+6*(u-0.75*(u*u*u-0.5*u*u*u*u)));}
  return RUN*24.75;
}
function heroScreenX(e){return W*(0.35+0.25*smooth((e-24)/6))}
function heroPose(e){return e<3?'idle':(e<30?'run':'victory')}
function jumpYAt(heroWorld,k){
  var j=0;
  for(var i=0;i<OBSTACLES[k].length;i++){
    var d=heroWorld-OBSTACLES[k][i];
    if(d>-70&&d<70){var q=(d+70)/140;j=Math.max(j,95*4*q*(1-q));}
  }
  return j;
}

/* ---------- paint ---------- */
var coinHit={},prevJump=0,prevHeroWorld=0,prevK=-1,arrived=false;
function paint(){
  var t=ambT(),e=scene==='home'?(reduced?30:elapsed()):0;
  var k=scene==='home'?worldK(e):(scene==='status'?3:(scene==='offline'?0:(scene==='error'?1:(scene==='about'?2:(scene==='sources'?3:1)))));
  var gy=Math.round(H*GROUND);
  g.clearRect(0,0,W,H);
  g.save();
  var z=1;
  if(scene==='home'&&!reduced){z=e<3?(1.10-0.10*smooth(e/3)):(1.0+0.02*smooth((e-24)/6));}
  g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);
  var drift=Math.sin(t*0.05+k)*1;
  if(scene==='home'){
    var f=blendF(e),from=blendFrom(e);
    if(f>0&&from>=0){drawWorld(from,1-f,drift);drawWorld(k,f,drift);}
    else drawWorld(k,1,drift);
  }else{
    drawWorld(k,1,drift);
    if(scene==='offline'){R(0,0,W,H,'rgba(8,18,48,0.55)');
      for(var si=0;si<80;si++){R(rand(si+1)*W,rand(si+200)*H*0.5,si%8===0?2:1,si%8===0?2:1,si%5===0?'#f8d993':'#9fb8d2');}
      circ(W*0.79,H*0.18,26,'#e5d6ac');}
    else if(scene==='error'){R(0,0,W,H,'rgba(90,30,40,0.30)');}
    else if(scene==='sources'){R(0,0,W,H,'rgba(40,26,60,0.28)');}
  }
  var wx=scene==='home'?dist(e):0;
  var f2=scene==='home'?blendF(e):0,from2=scene==='home'?blendFrom(e):-1;
  if(f2>0&&from2>=0){g.save();g.globalAlpha=1-f2;ground(from2,wx);g.restore();g.save();g.globalAlpha=f2;ground(k,wx);g.restore();}
  else ground(k,wx);
  if(scene==='home'){
    var i,x;
    for(i=0;i<OBSTACLES[k].length;i++){x=OBSTACLES[k][i]-wx;if(x>-60&&x<W+60)obstacle(k,x);}
    for(i=0;i<COINS.length;i++){x=COINS[i].x-wx;if(x>-20&&x<W+20&&!coinHit[i])coin(x,gy-34-(COINS[i].up?48:0),t*3+i);}
    var hx=heroScreenX(e),heroWorld=wx+hx;
    var jy=jumpYAt(heroWorld,k);
    var pose=heroPose(e);
    if(jy>0)pose='jump';
    else if(prevJump>0)pose='land';
    hero(hx,gy-jy,pose,wx*0.045,t,jy);
    /* dust while running + on landing */
    if(pose==='run'&&Math.floor(t*4)!==Math.floor((t-0.016)*4))spawnParticle('dust',hx-14,gy-2);
    if(prevJump>0&&jy===0){for(var d=0;d<5;d++)spawnParticle('dust',hx-10+d*5,gy-2);}
    prevJump=jy;prevHeroWorld=heroWorld;
    /* ambient particles for the current world */
    var target=particleTarget();
    if(parts.length<target)spawnParticle(WORLDS[k].particle,rand(parts.length+13)*W,rand(parts.length+41)*H*0.6);
  }else{
    var sx=scene==='status'?W*0.60:W*0.63;
    hero(sx,gy,scene==='status'?'victory':'idle',0,t,0);
    if(parts.length<10)spawnParticle(WORLDS[k].particle,rand(parts.length+13)*W,rand(parts.length+41)*H*0.6);
  }
  lighting(k,t);
  g.restore();
  drawParticles(0.016);
}

/* ---------- device / pages / render (production glue, v4 behaviour) ---------- */
function device(){var ua=navigator.userAgent||'',m=ua.match(/PlayStation 4[ /]+([0-9.]+)/i),is=/PlayStation 4/i.test(ua);return {ps:is,fw:m?m[1]:null,text:is?(m?'PS4 • إصدار النظام '+m[1]:'تم التعرف على PS4 • الإصدار غير متاح'):'افتح من متصفح PS4 لعرض إصدار النظام'}}
var PAGE_FILES={home:'index.html',status:'status.html',offline:'offline.html',error:'error.html',sources:'source-menu.html',about:'about.html','404':'404.html'};
function action(h,label,secondary){return '<a class="action'+(secondary?' secondary':'')+'" href="'+(PAGE_FILES[h]||'index.html')+'">'+label+'</a>'}
function box(title,body){return '<div class="plaque"><strong>'+title+'</strong><small>'+body+'</small></div>'}
var pages={status:['CHAPTER IV / THE CASTLE','نهاية الرحلة','وصلت الشخصية إلى القلعة. هذه نهاية العرض السينمائي فقط.'],offline:['MOONLIGHT / LOCAL WORLD','العالم دون إنترنت','حالة الاتصال والتخزين المحلي للواجهة.'],error:['THE LOST PASSAGE / ERROR','تعذر إكمال التحميل','يمكن إعادة فتح العالم أو التحقق من اتصال الإنترنت.'],sources:['THE ARCHIVE / SOURCES','المصادر','الخلفيات المرسومة مسبقًا والموسيقى الأصلية لهذا المشروع مستوحاة من ألعاب المنصات الكلاسيكية.'],about:['THE ARCHIVE / CREDITS','الهوية والحقوق','GODA WORLD — تجربة سينمائية شخصية بتوقيع Mohamed Gouda.'],'404':['THE HIDDEN PATH / 404','الطريق غير موجود','الرابط الذي فتحته غير متاح داخل هذا العالم.']};
function render(){var d=device(),p=pages[scene],screen=$('screen');$('world').className='world'+((scene==='about'||scene==='sources')?' legal':'');$('intro').className='intro'+(scene==='home'?'':' hidden');$('chapter').className='chapter'+(scene==='home'?'':' hidden');screen.className='screen'+(scene==='home'?' hidden':'');$('device-status').textContent=d.text;if(scene==='home'){screen.innerHTML='';doc.title='GODA WORLD — The Golden Kingdom';return}var content='<div class="tag">'+p[0]+'</div><h1>'+p[1]+'</h1><p>'+p[2]+'</p>';if(scene==='status'){content+=box('<span class="statuslight"></span>'+d.text,'معلومات مقروءة من المتصفح؛ لا تتضمن تأكيدًا لأي تعديل أو إجراء على الجهاز.')+action('home','إعادة العرض');}else if(scene==='offline'){content+=box(navigator.onLine?'الاتصال متاح وفق المتصفح':'المتصفح يبلغ عن عدم الاتصال','<span id="offline-state">جارٍ تجهيز التخزين المحلي...</span><br><span id="offline-audio"></span>')+action('home','العودة للعالم');}else if(scene==='error'){content+=box('لم تكتمل العملية','هذه صفحة حالة للمعاينة. في الموقع الفعلي ترتبط بمصدر الخطأ الحقيقي.')+action('home','إعادة المحاولة')+action('offline','حالة الاتصال',true);}else if(scene==='sources'){content+=box('مكتبة العالم','لا يحتوي هذا التصميم على ROM أو محركات تعديل أو ملفات ألعاب أصلية. الصوت من حزمة GODA WORLD المرفقة.')+'<div class="detail"><div><b>VISUALS</b>خلفيات 2.5D مرسومة مسبقًا + شخصية أصلية</div><div><b>AUDIO</b>موسيقى Retro Orchestral أصلية</div></div>'+action('about','الحقوق')+action('home','الرئيسية',true);}else if(scene==='about'){content+=box('Mohamed Gouda • 2026','علامات Atari وMario وPlayStation محفوظة لأصحابها. المشروع مستقل وليس منتجًا رسميًا من Atari أو Nintendo أو Sony.')+'<div class="detail"><div><b>EDITION</b>THE GOLDEN KINGDOM — NEXT GENERATION 2026</div><div><b>DESIGN</b>Modern 2.5D cinematic reference</div></div>'+action('home','العودة للعالم');}else{content+=box('404 • NOT FOUND','لم يتم العثور على الصفحة المطلوبة.')+action('home','العودة للبداية');}screen.innerHTML=content;doc.title='GODA WORLD — '+p[1]}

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
  var intro=$('intro'),cls=e<3?'intro':(e<24?'intro dim':(e<30?'intro royal':'intro done'));
  if(intro.className!==cls)intro.className=cls;
  if(e>=24&&!arrived){arrived=true;if(window.GodaAudio){try{GodaAudio.sfx('arrival')}catch(err){}}}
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
    }
  }
}

function init(){var p=window.GODA_PAGE||'home';scene=(p==='home'||pages[p])?p:'404';coinHit={};prevJump=0;prevHeroWorld=0;prevK=-1;arrived=false;render();if(reduced&&scene==='home'){var fs=$('final-status');if(fs){fs.className+=' show';var fd=$('final-device');if(fd)fd.textContent=device().text;}$('intro').className='intro done';$('chaptername').textContent=WORLDS[3].name;$('chapterdesc').textContent=WORLDS[3].desc;$('journey').style.width='100%';}paint()}
function fit(){var w=$('world').clientWidth,h=$('world').clientHeight;portrait=w/h<1.15;W=portrait?Math.max(405,Math.round(540*w/h)):960;H=540;c.width=W;c.height=H;g.imageSmoothingEnabled=true;paint()}
function tick(now){
  fpsTick(now);
  if(!reduced){
    if(scene==='home')syncHome(elapsed());
    paint();
  }
  requestAnimationFrame(tick);
}
$('audio-volume-toggle').onclick=function(){$('audio-controls').className=$('audio-controls').className==='audio open'?'audio':'audio open'};
window.addEventListener('resize',fit);
window.addEventListener('online',render);
window.addEventListener('offline',render);
init();fit();
if(!reduced)requestAnimationFrame(tick);

/* ---------- offline storage report (real service-worker state) ---------- */
var cacheEl=document.getElementById('offline-state'),audioCacheEl=document.getElementById('offline-audio');
function showCache(s,a){if(cacheEl)cacheEl.textContent=s;if(audioCacheEl)audioCacheEl.textContent=a||'';}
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

/* ---------- final-screen sound: win when a PS4 firmware was really
   detected, a plain confirm otherwise. Reaching the castle proves
   nothing about the device. ---------- */
if(scene==='status'){
  setTimeout(function(){try{var d=device();if(window.GodaAudio)GodaAudio.sfx(d.fw?'win':'confirm');}catch(e){}},900);
}
window.GodaWorld={scene:scene,elapsed:elapsed,world:function(){return worldK(elapsed())},quality:function(){return quality},images:imgs};
})();
