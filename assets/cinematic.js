/* GODA WORLD v3 — cinematic timeline.
 * A light scripted animation: the character runs across the world, jumps
 * the pipes and collects the coins, then reaches the castle.
 * No input, no physics, no collisions, no score, no lives, no buttons.
 * One run lasts about 30 seconds. Reaching the castle proves NOTHING
 * about the device — the final screen shows the real device status.
 * ES5 only, safe for the old PS4 WebKit. Time advances only while the
 * page is visible; with reduced motion the run is skipped and the final
 * screen appears after a short beat.
 */
(function () {
  'use strict';
  var DURATION = 30000; /* one full run, ~30 s (approximate, not a timer) */
  var WORLD_LEN = 2700; /* logical px of the run; the castle stands here */
  var CHAR_SCREEN_X = 240; /* character stays centre-screen while the world scrolls (keeps it visible on portrait phones, where the canvas is cover-cropped) */
  var CASTLE_STOP = 2520; /* character stops in front of the castle door */
  var WALK_Y = 270 * 0.8 - 38; /* walker top while running (feet on the ground line) */
  var PIPES = [520, 1120, 1720, 2220];
  var JUMP_HALF_BEFORE = 90, JUMP_HALF_AFTER = 60, JUMP_PEAK = 70;
  var COINS = [
    { x: 300, y: 198 }, { x: 430, y: 198 }, { x: 500, y: 120 },
    { x: 700, y: 198 }, { x: 880, y: 198 }, { x: 1100, y: 120 },
    { x: 1280, y: 198 }, { x: 1460, y: 198 }, { x: 1600, y: 198 },
    { x: 1700, y: 120 }, { x: 1980, y: 198 }, { x: 2140, y: 198 },
    { x: 2200, y: 120 }, { x: 2400, y: 198 }
  ];
  var BLOCKS = [{ x: 900, y: 120 }, { x: 1500, y: 120 }, { x: 2050, y: 120 }];

  var reduced = false;
  try { reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var coins = [], i;
  for (i = 0; i < COINS.length; i++) coins.push({ x: COINS[i].x, y: COINS[i].y, taken: false });
  var state = {
    scroll: 0, charX: CHAR_SCREEN_X, charY: WALK_Y,
    coins: coins, pipes: PIPES, blocks: BLOCKS,
    castleX: WORLD_LEN + 400, phase: 'running', progress: 0
  };
  var elapsed = 0, lastJumpPipe = -1, doneCalled = false, arrivedAt = 0;
  var onDone = null;

  function jumpHeight(wx) {
    var p, q, span = JUMP_HALF_BEFORE + JUMP_HALF_AFTER, h = 0;
    for (p = 0; p < PIPES.length; p++) {
      if (wx >= PIPES[p] - JUMP_HALF_BEFORE && wx <= PIPES[p] + JUMP_HALF_AFTER) {
        q = (wx - (PIPES[p] - JUMP_HALF_BEFORE)) / span;
        h = JUMP_PEAK * 4 * q * (1 - q);
        if (q > 0.05 && q < 0.95 && lastJumpPipe !== PIPES[p]) {
          lastJumpPipe = PIPES[p];
          if (window.GodaAudio) { try { GodaAudio.sfx('jump'); } catch (e) {} }
        }
        if (h > 0) return h;
      }
    }
    return 0;
  }

  function tick(dt) {
    if (document.hidden) return;
    if (state.phase === 'arrived') {
      arrivedAt += dt;
      if (arrivedAt > 1.5 && onDone && !doneCalled) { doneCalled = true; onDone(); }
      return;
    }
    elapsed += dt * 1000;
    var wx = Math.min(CASTLE_STOP, (elapsed / DURATION) * CASTLE_STOP);
    var jh = jumpHeight(wx);
    state.scroll = Math.max(0, wx - CHAR_SCREEN_X);
    state.charX = CHAR_SCREEN_X;
    state.charY = WALK_Y - jh;
    state.progress = elapsed / DURATION;
    var cx = wx, cy = WALK_Y - jh + 19;
    for (i = 0; i < coins.length; i++) {
      if (!coins[i].taken && Math.abs(cx - coins[i].x) < 26 && Math.abs(cy - (coins[i].y + 7)) < 28) {
        coins[i].taken = true;
        if (window.GodaAudio) { try { GodaAudio.sfx('coin'); } catch (e) {} }
      }
    }
    state.castleX = WORLD_LEN - state.scroll;
    if (elapsed >= DURATION) {
      state.phase = 'arrived';
      state.scroll = CASTLE_STOP - CHAR_SCREEN_X;
      state.charX = CHAR_SCREEN_X;
      state.charY = WALK_Y;
      state.castleX = WORLD_LEN - state.scroll;
    }
  }

  function finishSoon() {
    if (reduced) {
      state.phase = 'arrived';
      setTimeout(function () { if (onDone && !doneCalled) { doneCalled = true; onDone(); } }, 1500);
    }
  }

  window.GodaCinematic = {
    state: state,
    tick: tick,
    setOnDone: function (fn) { onDone = fn; },
    /* test hooks only: shorten the run in QA, never in production use */
    debug: {
      setDuration: function (ms) { DURATION = Math.max(500, ms || 30000); },
      skipToEnd: function () { elapsed = DURATION; }
    }
  };
  if (reduced) finishSoon();
})();
