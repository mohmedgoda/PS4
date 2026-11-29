/* GODA WORLD — living world scenes v3.0.0.
 * One full-screen canvas behind every page. Each page has its own scene
 * inside the same identity: cinematic run, castle, night, game over,
 * credits. The cinematic scene is a scripted run (cinematic.js drives it):
 * the character runs, jumps the pipes and collects the coins, then reaches
 * the castle. Reaching the castle proves nothing about the device — the
 * final screen shows the real device status.
 * ES5 only, safe for the old PS4 WebKit. Animation stops when the page is
 * hidden and when the user prefers reduced motion (single static frame).
 * Device info, network status and offline storage reporting are unchanged.
 */
(function () {
  'use strict';
  var main = document.querySelector('main.world');
  var scene = (main && main.getAttribute('data-scene')) || 'green';
  var c = document.getElementById('scenery');
  var g = c ? c.getContext('2d') : null;
  var W = 480, H = 270, time = 0, loadP = 0, reduced = false, wt = 0;
  try { reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var SCENES = {
    cinematic:  { sky: ['#4484ee', '#77bbff', '#9fd4ff'], hill: '#429f59', ground: '#49a95e', dirt: '#a85a30', clouds: true,  pipes: false, coins: false, stars: false },
    green:      { sky: ['#4484ee', '#77bbff', '#9fd4ff'], hill: '#429f59', ground: '#49a95e', dirt: '#a85a30', clouds: true,  pipes: true,  coins: false, stars: false },
    castle:     { sky: ['#7a4a8f', '#c96a4a', '#e8a05a'], hill: '#5a4a6a', ground: '#6a5a7a', dirt: '#4a3a5a', clouds: true,  pipes: false, coins: false, stars: false, castle: true },
    underground:{ sky: ['#2a1a10', '#4a2e18', '#5a3a22'], hill: '#3a2a1a', ground: '#6a4a2a', dirt: '#8a5a30', clouds: false, pipes: true,  coins: false, stars: false, torches: true },
    room:       { sky: ['#8a5a3a', '#b98a5a', '#d8a878'], hill: '#6a4a2a', ground: '#8a5a30', dirt: '#5a3a22', clouds: false, pipes: false, coins: false, stars: false, signs: true },
    night:      { sky: ['#060a20', '#16244d', '#24365d'], hill: '#1a2a4a', ground: '#1e3a2a', dirt: '#2a1a10', clouds: false, pipes: true,  coins: false, stars: true,  moon: true },
    gameover:   { sky: ['#120404', '#3a0a0a', '#5a1414'], hill: '#2a0a0a', ground: '#1e1e1e', dirt: '#3a1a1a', clouds: false, pipes: false, coins: false, stars: false },
    credits:    { sky: ['#060a20', '#14224d', '#1e2a5a'], hill: '#1a2a4a', ground: '#1e3a2a', dirt: '#2a1a10', clouds: false, pipes: false, coins: false, stars: true,  moon: true }
  };
  var S = SCENES[scene] || SCENES.green;
  var SPRITE = ['....RRRRR.......', '...RRRRRRRRR....', '...DDDSSDS......', '..DSDSSSDSSS....', '..DSDDSSSDSSS...', '...DDSSSSDDDD...', '.....SSSSSS.....', '....RRBRRR......', '...RRRBRRBRR....', '..SSRBBBBBRSS...', '..SSBBBBBBSSS...', '...BBBBBBBB.....', '...BBB..BBB.....', '..BBB....BBB....', '.DDD......DDD...', 'DDDD......DDDD..'];
  var SPAL = { R: '#df382a', D: '#64311e', S: '#ffca83', B: '#2255b8' };

  function R(x, y, w, h, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h)); }
  function walker(x, y, scale, flip) {
    var px, py, v;
    for (py = 0; py < 16; py++) {
      for (px = 0; px < 16; px++) {
        v = SPRITE[py][px];
        if (SPAL[v]) {
          var xx = flip ? 15 - px : px;
          var dy = (py > 12 && Math.floor(wt * 10) % 2) ? (px < 8 ? -1 : 1) * scale : 0;
          R(x + xx * 1.6 * scale - 3 * scale, y + py * 1.7 * scale + dy, 1.6 * scale, 1.7 * scale, SPAL[v]);
        }
      }
    }
  }
  function paint() {
    if (!g) return;
    var i, j, x, y;
    wt = time;
    var cin = (scene === 'cinematic' && window.GodaCinematic) ? GodaCinematic.state : null;
    var scroll = cin ? cin.scroll : 0;
    R(0, 0, W, H * 0.34, S.sky[0]);
    R(0, H * 0.34, W, H * 0.34, S.sky[1]);
    R(0, H * 0.68, W, H * 0.12, S.sky[2]);
    if (S.stars) {
      for (i = 0; i < 40; i++) {
        x = (i * 137 + 31) % W; y = (i * 53 + 11) % Math.floor(H * 0.5);
        var tw = 0.5 + 0.5 * Math.sin(time * 2 + i);
        R(x, y, 2, 2, tw > 0.3 ? '#fff7d8' : '#c9d8ff');
      }
    }
    if (S.moon) { R(400, 22, 34, 34, '#fff7d8'); R(408, 30, 20, 20, '#f2e2a0'); }
    if (S.clouds) {
      for (i = 0; i < 5; i++) {
        if (cin) {
          x = ((((i * 137 + 12) - scroll * 0.15) % 560) + 560) % 560 - 80;
        } else {
          x = ((i * 137 + 12) % 560) - 40 + (reduced ? 0 : (time * 6) % 560) - 280;
          if (x < -80) x += 560;
        }
        y = 26 + (i % 3) * 22;
        R(x + 8, y, 32, 7, '#f7f6e9'); R(x, y + 7, 48, 10, '#f7f6e9'); R(x + 5, y + 17, 38, 4, '#c9e7f6');
      }
    }
    var hoff = cin ? (scroll * 0.4) % 157 : 0;
    for (i = cin ? -1 : 0; i < (cin ? 5 : 4); i++) {
      x = i * 157 - 40 - hoff;
      for (j = 0; j < 9; j++) R(x + j * 9, H * 0.8 - j * H * 0.021, 165 - j * 18, H * 0.021 + 1, S.hill);
    }
    if (S.castle || cin) {
      var cx = cin ? cin.castleX : 300;
      if (cx > -140 && cx < W + 40) {
        R(cx, 96, 110, 120, '#8a8a9a'); R(cx + 8, 96, 94, 6, '#6a6a7a');
        R(cx - 16, 120, 26, 96, '#7a7a8a'); R(cx + 100, 120, 26, 96, '#7a7a8a');
        R(cx - 16, 112, 26, 8, '#5a5a6a'); R(cx + 100, 112, 26, 8, '#5a5a6a');
        R(cx + 52, 70, 6, 26, '#3a3a4a'); R(cx + 58, 70, 22, 12, '#e83a3a');
        R(cx + 42, 176, 26, 40, '#3a2a1a');
        for (i = 0; i < 3; i++) R(cx + 16 + i * 28, 120, 12, 16, '#2a2a3a');
      }
    }
    if (S.torches) {
      R(0, 0, W, 18, '#2a1a10');
      for (i = 0; i < 6; i++) {
        x = 30 + i * 80;
        R(x, 18, 4, 14, '#6a4a2a');
        var fl = 6 + Math.floor(Math.sin(time * 9 + i * 2) * 2);
        R(x - 2, 18 - fl, 8, fl, '#ffdf42');
      }
    }
    if (S.signs) {
      for (i = 0; i < 3; i++) {
        x = 60 + i * 140;
        R(x, 60, 90, 60, '#8a5a30'); R(x + 4, 64, 82, 52, '#c98a5a');
        R(x + 8, 70, 74, 6, '#5a3a22'); R(x + 8, 82, 74, 6, '#5a3a22'); R(x + 8, 94, 50, 6, '#5a3a22');
      }
    }
    R(0, H * 0.8, W, H * 0.2, S.ground);
    var goff = cin ? (scroll % 16) : 0;
    for (i = -16; i < W; i += 16) {
      R(i - goff, H - 13, 15, 13, S.dirt); R(i - goff, H - 13, 15, 2, '#e2a35f'); R(i - goff, H - 2, 15, 2, '#693c29');
    }
    if (cin) {
      for (i = 0; i < cin.pipes.length; i++) {
        x = cin.pipes[i] - scroll;
        if (x < -40 || x > W + 40) continue;
        R(x + 3, H * 0.8 - 42 + 9, 28, 33, '#188e45'); R(x + 6, H * 0.8 - 42 + 10, 5, 32, '#9add5c');
        R(x, H * 0.8 - 42, 34, 11, '#126134'); R(x + 2, H * 0.8 - 42 + 2, 30, 7, '#49b64b');
      }
      for (i = 0; i < cin.blocks.length; i++) {
        x = cin.blocks[i].x - scroll;
        if (x < -30 || x > W + 30) continue;
        y = cin.blocks[i].y;
        R(x, y, 20, 20, '#a76621'); R(x + 2, y + 2, 16, 16, '#ffdf42'); R(x + 2, y + 14, 16, 4, '#c98a2a');
      }
      for (i = 0; i < cin.coins.length; i++) {
        if (cin.coins[i].taken) continue;
        x = cin.coins[i].x - scroll;
        if (x < -20 || x > W + 20) continue;
        y = cin.coins[i].y + Math.sin(time * 3 + i) * 2;
        var ccw = 5 + Math.abs(Math.sin(time * 6 + i)) * 5;
        R(x, y, ccw, 14, '#a76621'); R(x + 1, y + 1, ccw - 2, 12, '#ffdf42');
      }
      if (cin.phase === 'arrived') wt = 0;
      walker(cin.charX, cin.charY, 1.4, false);
    } else if (S.pipes) {
      for (i = 0; i < 3; i++) {
        x = 90 + i * 160;
        R(x + 3, H * 0.8 - 42 + 9, 28, 33, '#188e45'); R(x + 6, H * 0.8 - 42 + 10, 5, 32, '#9add5c');
        R(x, H * 0.8 - 42, 34, 11, '#126134'); R(x + 2, H * 0.8 - 42 + 2, 30, 7, '#49b64b');
      }
    }
    if (!cin && S.coins) {
      for (i = 0; i < 6; i++) {
        x = 50 + i * 72;
        y = H * 0.42 + Math.sin(time * 3 + i) * 4;
        var cw = 5 + Math.abs(Math.sin(time * 6 + i)) * 5;
        R(x, y, cw, 14, '#a76621'); R(x + 1, y + 1, cw - 2, 12, '#ffdf42');
      }
    }
    if (S.castle) {
      wt = 0;
      walker(250, H * 0.8 - 38, 1.4, false);
    }
  }
  function loop() {
    if (!document.hidden) {
      time += 1 / 60;
      if (scene === 'cinematic' && window.GodaCinematic && GodaCinematic.tick) GodaCinematic.tick(1 / 60);
      paint();
    }
    if (!reduced && window.requestAnimationFrame) window.requestAnimationFrame(loop);
  }
  if (c) {
    c.width = W; c.height = H;
    paint();
    if (!reduced) {
      if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
      else setInterval(function () { if (!document.hidden) { time += 0.1; paint(); } }, 100);
    }
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) paint(); });

  /* ---------- device info (real status only — never a success claim) ---------- */
  var fw = document.getElementById('firmware'), st = document.getElementById('device-status');
  var fin = document.getElementById('final-status');
  var u = navigator.userAgent || '', m = u.match(/PlayStation\s*4(?:[\s\/]+)(\d{1,2}\.\d{1,2})(?![\d.])/i);
  var isPS4 = /PlayStation\s*4/i.test(u);
  var statusText = m ? 'جهاز PS4 — الإصدار ' + m[1] : isPS4 ? 'جهاز PS4 — الإصدار غير معلن' : 'افتح من متصفح PS4 لعرض إصدار النظام';
  if (fw) fw.textContent = m ? m[1] : '--.--';
  if (st) st.textContent = statusText;
  if (fin) fin.textContent = statusText;
  if (scene === 'castle') {
    /* final-screen sound: win when a PS4 firmware was really detected,
       a plain confirm otherwise. Reaching the castle proves nothing. */
    setTimeout(function () {
      try { if (window.GodaAudio) GodaAudio.sfx(m ? 'win' : 'confirm'); } catch (e) {}
    }, 900);
  }
  var net = document.getElementById('network');
  function connection() { if (net) net.textContent = navigator.onLine === false ? 'OFFLINE' : 'ONLINE'; }
  connection();
  window.addEventListener('online', connection);
  window.addEventListener('offline', connection);

  /* ---------- offline storage report ---------- */
  var cache = document.getElementById('offline-state'), audioCache = document.getElementById('offline-audio');
  function show(s, a) { if (cache) cache.textContent = s; if (audioCache) audioCache.textContent = a || ''; }
  function report() {
    if (!navigator.serviceWorker.controller) { show('جارٍ تجهيز نسخة الواجهة؛ لا تفصل الإنترنت بعد.'); return; }
    var channel = new MessageChannel(), timer = setTimeout(function () { show('لم يتأكد اكتمال التخزين؛ أعد المحاولة.'); }, 5000);
    channel.port1.onmessage = function (e) {
      clearTimeout(timer);
      var d = e.data || {};
      show(d.uiReady ? 'تم تخزين جميع موارد الواجهة' : 'لم يكتمل تخزين موارد الواجهة', d.audioReady ? 'تم تخزين ملفات الصوت' : 'ملفات الصوت غير مخزنة أو غير مرفقة.');
    };
    navigator.serviceWorker.controller.postMessage({ type: 'GODA_CACHE_STATUS' }, [channel.port2]);
  }
  if ('serviceWorker' in navigator && typeof MessageChannel !== 'undefined' && /^https?:$/.test(location.protocol)) {
    show('جارٍ تجهيز التخزين المحلي...');
    navigator.serviceWorker.addEventListener('controllerchange', report);
    navigator.serviceWorker.register('./sw.js').then(function (reg) { if (reg.active) report(); return navigator.serviceWorker.ready; }).then(report, function () { show('تعذر تجهيز التخزين المحلي؛ الأوفلاين غير مضمون.'); });
  } else {
    show('هذا المتصفح لا يتيح تخزين الواجهة بشكل مضمون.');
  }

  window.GodaWorld = {
    scene: scene,
    setLoadProgress: function (p) { loadP = Math.max(0, Math.min(1, p || 0)); if (scene === 'loading') paint(); }
  };
})();
