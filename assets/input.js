/* GODA WORLD — unified input v2.2.0.
 * One dispatcher for keyboard + Gamepad API + native click/touch.
 * Modes: 'menu' (arrows move between [data-menu-item], X confirms, O back)
 *        'play' (arrows/axes move the character, X jumps) — the game reads
 *        GodaInput.play state; game.js owns the physics.
 * Anti-double-fire: every action is stamped (action key + time). The same
 * action from any source within 120 ms is ignored. This is what stops the
 * PS4 browser executing X twice if it arrives as both a gamepad press and
 * a synthesized key/click. A gamepad confirm also suppresses the next
 * click on the same element for 300 ms (capture phase).
 * NOTE: real-PS4 X-button behaviour is NOT proven by browser tests —
 * the guard is implemented, but only a real PS4 retest proves it.
 * ES5 only, safe for the old PS4 WebKit. No gamepad? Keyboard and the
 * on-screen buttons keep working — the gamepad is never the only input.
 */
(function () {
  'use strict';
  var mode = 'menu';
  var play = { left: false, right: false, jump: false, up: false, down: false };
  var kb = { left: false, right: false, jump: false, up: false, down: false };
  var jumpQueuedAt = 0; /* jump buffering: a tap shorter than one frame
     must not be lost — the press stays queued 200 ms until the game
     consumes it on landing (standard platformer input buffering). */
  var items = [], focusIdx = -1;
  var lastAction = {}, lastPadConfirm = 0, lastPadTarget = null;
  var padPrev = [], padHeld = {}, padConnected = false;
  var onPlayInput = null, onModeChange = null, onMenuAdjust = null;
  var isGamePage = !!document.getElementById('game');
  var padStatusEl = document.getElementById('gamepad-status');

  function sfx(n) { try { if (window.GodaAudio) window.GodaAudio.sfx(n); } catch (e) {} }

  /* ---------- anti-double-fire guard ---------- */
  function guard(key, ms) {
    var now = Date.now();
    if (lastAction[key] && now - lastAction[key] < (ms || 120)) return false;
    lastAction[key] = now;
    return true;
  }

  /* ---------- menu ---------- */
  function collect() {
    var all = document.querySelectorAll('[data-menu-item]'), out = [], i, el;
    for (i = 0; i < all.length; i++) {
      el = all[i];
      if (!el.hidden && el.offsetParent !== null) out.push(el);
    }
    items = out;
    if (focusIdx < 0 || focusIdx >= items.length) focusIdx = items.length ? 0 : -1;
  }
  function setFocus(i, silent) {
    if (!items.length) return;
    if (focusIdx >= 0 && items[focusIdx]) items[focusIdx].classList.remove('goda-focus');
    focusIdx = ((i % items.length) + items.length) % items.length;
    var el = items[focusIdx];
    el.classList.add('goda-focus');
    try { el.focus(); } catch (e) {}
    if (!silent) sfx('select');
  }
  function move(dir) {
    if (mode !== 'menu') return;
    if (!guard('move', 90)) return;
    collect();
    if (!items.length) return;
    setFocus(focusIdx + dir);
  }
  function confirm(fromPad) {
    if (mode !== 'menu') return;
    if (!guard('confirm', 120)) return;
    collect();
    if (focusIdx < 0 || !items[focusIdx]) return;
    var el = items[focusIdx];
    if (el.getAttribute('data-enter-play') !== null && isGamePage) { enterPlay(); return; }
    sfx('confirm');
    try { el.click(); } catch (e) {}
    /* Mark the gamepad confirm AFTER our own click: the capture-phase
       guard below must not eat the click we just dispatched — it only
       suppresses a later duplicate click the browser may synthesize. */
    if (fromPad) { lastPadConfirm = Date.now(); lastPadTarget = el; }
  }
  function back() {
    if (!guard('back', 200)) return;
    sfx('select');
    if (window.history && window.history.length > 1) window.history.back();
    else window.location.href = 'index.html';
  }

  /* ---------- modes ---------- */
  function setMode(m) {
    if (mode === m) return;
    mode = m;
    kb.left = kb.right = kb.jump = kb.up = kb.down = false;
    play.left = play.right = play.jump = play.up = play.down = false;
    if (m === 'menu') { collect(); setFocus(focusIdx < 0 ? 0 : focusIdx, true); }
    else if (items[focusIdx]) items[focusIdx].classList.remove('goda-focus');
    if (onModeChange) { try { onModeChange(m); } catch (e) {} }
  }
  function enterPlay() {
    if (!isGamePage) return;
    if (!guard('enter-play', 200)) return;
    sfx('confirm');
    setMode('play');
    try { document.getElementById('game').focus(); } catch (e) {}
  }
  function enterMenu() {
    if (!guard('enter-menu', 200)) return;
    sfx('select');
    setMode('menu');
  }

  /* ---------- keyboard ---------- */
  function isField(t) { return t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName); }
  window.addEventListener('keydown', function (e) {
    if (isField(e.target)) return;
    var k = e.keyCode;
    if (mode === 'menu') {
      if (k === 38) { e.preventDefault(); move(-1); }
      else if (k === 40) { e.preventDefault(); move(1); }
      else if (k === 37) {
        e.preventDefault();
        if (!(onMenuAdjust && onMenuAdjust(-1))) move(-1);
      }
      else if (k === 39) {
        e.preventDefault();
        if (!(onMenuAdjust && onMenuAdjust(1))) move(1);
      }
      else if (k === 13 || k === 32) { e.preventDefault(); confirm(); }
      else if (k === 27 || k === 8) { e.preventDefault(); back(); }
    } else {
      if (k === 37 || k === 65) { e.preventDefault(); kb.left = true; if (onPlayInput) onPlayInput(); }
      else if (k === 39 || k === 68) { e.preventDefault(); kb.right = true; if (onPlayInput) onPlayInput(); }
      else if (k === 38 || k === 87 || k === 32) { e.preventDefault(); kb.jump = true; jumpQueuedAt = Date.now(); if (onPlayInput) onPlayInput(); }
      else if (k === 40 || k === 83) { e.preventDefault(); kb.down = true; }
      else if (k === 27) { enterMenu(); }
    }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.keyCode;
    if (k === 37 || k === 65) kb.left = false;
    else if (k === 39 || k === 68) kb.right = false;
    else if (k === 38 || k === 87 || k === 32) kb.jump = false;
    else if (k === 40 || k === 83) kb.down = false;
  });
  window.addEventListener('blur', function () {
    kb.left = kb.right = kb.jump = kb.up = kb.down = false;
    play.left = play.right = play.jump = play.up = play.down = false;
  });

  /* ---------- click / touch: native behaviour, dedup vs gamepad ---------- */
  window.addEventListener('click', function (e) {
    if (lastPadTarget && Date.now() - lastPadConfirm < 300 &&
        (e.target === lastPadTarget || (lastPadTarget.contains && lastPadTarget.contains(e.target)))) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.getAttribute && t.getAttribute('data-enter-play') !== null && isGamePage) {
        e.preventDefault();
        enterPlay();
        return;
      }
      t = t.parentNode;
    }
  });

  /* ---------- gamepad ---------- */
  function readPad() {
    if (!navigator.getGamepads) return null;
    try {
      var pads = navigator.getGamepads(), i, p;
      for (i = 0; i < pads.length; i++) {
        p = pads[i];
        if (p && p.connected) return p;
      }
    } catch (e) {}
    return null;
  }
  function setPadStatus(on) {
    if (on === padConnected) return;
    padConnected = on;
    if (padStatusEl) padStatusEl.textContent = on ? 'يد التحكم: متصلة' : 'يد التحكم: غير متصلة';
  }
  function pollPad() {
    var pad = readPad();
    setPadStatus(!!pad);
    if (!pad) { padPrev = []; return; }
    var b = pad.buttons || [], ax = pad.axes || [];
    function pressed(i) { return !!(b[i] && b[i].pressed); }
    function rising(i) {
      var now = pressed(i), was = !!padPrev[i];
      padPrev[i] = now;
      return now && !was;
    }
    var left = pressed(14) || (ax[0] || 0) < -0.45;
    var right = pressed(15) || (ax[0] || 0) > 0.45;
    var up = pressed(12) || (ax[1] || 0) < -0.45;
    var down = pressed(13) || (ax[1] || 0) > 0.45;
    if (mode === 'menu') {
      if (rising(12)) move(-1);
      if (rising(13)) move(1);
      if (rising(14) && !(onMenuAdjust && onMenuAdjust(-1))) move(-1);
      if (rising(15) && !(onMenuAdjust && onMenuAdjust(1))) move(1);
      if (left || right || up || down) {
        var dir = (left || up) ? -1 : 1, key = 'pad-hold-' + dir, now = Date.now();
        if (!padHeld[key]) padHeld[key] = now + 400;
        else if (now >= padHeld[key]) { padHeld[key] = now + 160; move(dir); }
      } else { padHeld = {}; }
      if (rising(0)) confirm(true);
      if (rising(1)) back();
      if (rising(9) && isGamePage) enterPlay();
    } else {
      var active = left || right || up || down || pressed(0);
      if (active && onPlayInput) onPlayInput();
      if (rising(0)) jumpQueuedAt = Date.now();
      /* Merge, never overwrite: keyboard state lives in kb and must
         survive an idle gamepad polling every frame. */
      play.left = kb.left || left; play.right = kb.right || right;
      play.up = kb.up || up; play.down = kb.down || down;
      play.jump = kb.jump || pressed(0) || (jumpQueuedAt && Date.now() - jumpQueuedAt < 200);
      if (rising(1)) enterMenu();
      if (rising(9)) enterMenu();
    }
    padPrev[0] = pressed(0); padPrev[1] = pressed(1); padPrev[9] = pressed(9);
  }
  function loop() {
    if (!document.hidden) pollPad();
    if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
  }
  window.addEventListener('gamepadconnected', function () { setPadStatus(true); });
  window.addEventListener('gamepaddisconnected', function () { setPadStatus(false); pollPad(); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { kb.left = kb.right = kb.jump = kb.up = kb.down = false; play.left = play.right = play.jump = play.up = play.down = false; padPrev = []; }
  });

  window.GodaInput = {
    mode: function () { return mode; },
    setMode: setMode,
    enterPlay: enterPlay,
    enterMenu: enterMenu,
    play: play,
    padConnected: function () { return padConnected; },
    clearJump: function () { jumpQueuedAt = 0; kb.jump = false; },
    set onPlayInput(fn) { onPlayInput = fn; },
    set onModeChange(fn) { onModeChange = fn; },
    set onMenuAdjust(fn) { onMenuAdjust = fn; },
    refocus: function () { collect(); setFocus(focusIdx < 0 ? 0 : focusIdx, true); }
  };

  collect();
  setFocus(0, true);
  if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
  else setInterval(pollPad, 100);
})();
