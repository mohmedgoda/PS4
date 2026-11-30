/* GODA WORLD — Mario audio system v5.3.0 (owner decisions 2026-11-29).
 * v5.3.0 PHARAOH EDITION: no logic change; the pharaoh hero is a
 * visual-only update (world.js), the audio system is unchanged.
 * (v5.2.0: the status page no longer plays a 'win' sound for mere
 * firmware detection — that fix lives in world.js, not here.)
 * v5.0.0: new Retro Orchestral + Chiptune music loop (32s arc, original),
 * + transition/arrival SFX. Everything else unchanged (lease, prefs,
 * autoplay, SFX, glyph-only music button).
 * v4.0.0: music button is glyph-only (♪ / ❚❚) to match the Golden Kingdom
 * audio control; everything else unchanged (lease, prefs, autoplay, SFX).
 * v2.2.0: + select/confirm menu SFX, SFX on/off setting.
 * Original 8-bit music + SFX composed and synthesized for this project.
 * No Nintendo recordings, melodies or assets. No recitation in this project
 * (the recitation stays in MOHANDSCO only).
 * ES5 only, safe for the old PS4 WebKit. Music: autoplay attempt on every
 * new page open + first-gesture fallback. One tab plays music at a time
 * (localStorage lease, same pattern as the proven MOHANDSCO audio fixes).
 * Mute + volume + music on/off + SFX on/off are saved in localStorage.
 * window.GodaAudio.sfx('jump'|'coin'|'stomp'|'win'|'lose'|'load'|
 *   'select'|'confirm') is used by the game, the loader and the menus.
 * SFX never break the game when audio fails.
 */
(function () {
  'use strict';
  if (!window.GODA_MARIO_AUDIO_ENABLED) return;
  var root = location.pathname.replace(/[^/]*$/, '');
  var leaseKey = 'goda-world-audio:' + root;
  var prefsKey = 'goda-world-audio-prefs:' + root;
  var owner = Date.now() + '-' + Math.random();
  var timer = 0, storageOK = true, pending = false, musicOn = true;
  var muted = false, volume = 0.8, sfxOn = true;

  var box = document.getElementById('audio-controls');
  var toggleBtn = document.getElementById('audio-music');
  var muteBtn = document.getElementById('audio-mute');
  var volInput = document.getElementById('audio-volume');
  var statusEl = document.getElementById('audio-status');
  var musicSetting = document.getElementById('music-setting');

  /* ---------- preferences ---------- */
  function loadPrefs() {
    try {
      var p = JSON.parse(localStorage.getItem(prefsKey) || 'null');
      if (p) {
        if (typeof p.muted === 'boolean') muted = p.muted;
        if (typeof p.volume === 'number' && p.volume >= 0 && p.volume <= 1) volume = p.volume;
        if (typeof p.musicOn === 'boolean') musicOn = p.musicOn;
        if (typeof p.sfxOn === 'boolean') sfxOn = p.sfxOn;
      }
    } catch (e) { storageOK = false; }
  }
  function savePrefs() {
    if (!storageOK) return;
    try {
      localStorage.setItem(prefsKey, JSON.stringify({ muted: muted, volume: volume, musicOn: musicOn, sfxOn: sfxOn }));
    } catch (e) { storageOK = false; }
  }
  loadPrefs();

  /* ---------- elements (attached to the document: old PS4 WebKit may
     not load or play a detached media element — MOHANDSCO phase-a-3) ---------- */
  function makeAudio(src, loop, id) {
    var a = document.createElement('audio');
    a.id = id;
    a.preload = 'auto';
    if (loop) a.loop = true;
    a.src = root + src;
    a.setAttribute('aria-hidden', 'true');
    a.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;';
    (document.body || document.documentElement).appendChild(a);
    return a;
  }
  var music = makeAudio('assets/audio/music.mp3', true, 'goda-music');
  var sfxNames = ['jump', 'coin', 'stomp', 'win', 'lose', 'load', 'select', 'confirm', 'transition', 'arrival'];
  var sfxEls = {};
  (function () {
    var i;
    for (i = 0; i < sfxNames.length; i++) {
      sfxEls[sfxNames[i]] = makeAudio('assets/audio/sfx-' + sfxNames[i] + '.mp3', false, 'goda-sfx-' + sfxNames[i]);
    }
  })();
  function applyLevels() {
    var k;
    music.volume = volume;
    music.muted = muted;
    for (k in sfxEls) {
      if (sfxEls.hasOwnProperty(k)) {
        sfxEls[k].volume = volume;
        sfxEls[k].muted = muted;
      }
    }
    if (muteBtn) {
      muteBtn.textContent = muted ? 'إلغاء الكتم' : 'كتم';
      muteBtn.setAttribute('aria-pressed', String(muted));
    }
    if (volInput) volInput.value = String(Math.round(volume * 100));
    if (musicSetting) musicSetting.checked = musicOn;
    if (toggleBtn) { toggleBtn.textContent = music.paused ? '♪' : '❚❚'; toggleBtn.setAttribute('aria-label', music.paused ? 'تشغيل الموسيقى' : 'إيقاف الموسيقى'); }
  }
  function say(s) { if (statusEl) statusEl.textContent = s; }

  /* ---------- cross-tab lease (music only) ---------- */
  function readLease() {
    try { return JSON.parse(localStorage.getItem(leaseKey) || 'null'); }
    catch (e) { storageOK = false; return null; }
  }
  function claim() {
    if (!storageOK) return false;
    var x = readLease();
    if (x && x.owner !== owner && x.until > Date.now()) return false;
    try {
      localStorage.setItem(leaseKey, JSON.stringify({ owner: owner, until: Date.now() + 30000 }));
      return readLease().owner === owner;
    } catch (e) { storageOK = false; return false; }
  }
  function release() {
    clearInterval(timer); timer = 0;
    var x = readLease();
    if (x && x.owner === owner) {
      try { localStorage.removeItem(leaseKey); } catch (e) {}
    }
  }

  /* ---------- music ---------- */
  function playEl(el, onOk, onFail) {
    var r;
    try {
      r = el.play();
      if (r && typeof r.then === 'function') r.then(onOk, onFail);
      else if (onOk) onOk();
    } catch (e) { if (onFail) onFail(); }
  }
  function start(manual) {
    if (!musicOn) { say('الموسيقى متوقفة من الإعدادات'); return; }
    if (pending || !music.paused) return;
    if (document.hidden) { say('الموسيقى متاحة عند العودة للصفحة'); return; }
    if (!claim()) { say('الموسيقى تعمل في تبويب آخر'); return; }
    pending = true;
    function blocked() { pending = false; release(); say('اضغط تشغيل الموسيقى'); }
    function started() {
      pending = false;
      if (document.hidden) { stop(); return; }
      say('♪ الموسيقى تعمل');
      applyLevels();
      removeGesture();
      clearInterval(timer);
      timer = setInterval(function () {
        if (music.paused || document.hidden) { stop(); return; }
        if (!claim()) { stop(); say('الموسيقى تعمل في تبويب آخر'); }
      }, 5000);
    }
    playEl(music, started, blocked);
  }
  function stop() {
    try { music.pause(); } catch (e) {}
    release();
    say('الموسيقى متوقفة');
    applyLevels();
  }
  function toggleMusic() {
    if (music.paused) { musicOn = true; savePrefs(); start(true); }
    else stop();
  }
  function gesture(e) {
    if (box && box.contains(e.target)) return;
    if (music.paused) start(false);
  }
  function removeGesture() {
    window.removeEventListener('pointerdown', gesture);
    window.removeEventListener('keydown', gesture);
    window.removeEventListener('mousedown', gesture);
    window.removeEventListener('touchstart', gesture);
  }

  /* ---------- SFX (independent of the music lease) ---------- */
  function sfx(name) {
    var a = sfxEls[name];
    if (!a || muted || !sfxOn) return;
    try {
      a.currentTime = 0;
      /* No-op failure handler: a blocked SFX must never surface as an
         unhandled rejection (e.g. autoplay policy before any gesture). */
      playEl(a, null, function () {});
    } catch (e) {}
  }

  /* ---------- UI wiring ---------- */
  if (box) box.hidden = false;
  applyLevels();
  if (toggleBtn) toggleBtn.onclick = function () { toggleMusic(); };
  if (muteBtn) muteBtn.onclick = function () {
    muted = !muted; savePrefs(); applyLevels();
    say(muted ? 'الصوت مكتوم' : '♪ الموسيقى تعمل');
  };
  if (volInput) {
    volInput.oninput = function () {
      volume = Math.max(0, Math.min(100, Number(volInput.value) || 0)) / 100;
      savePrefs(); applyLevels();
    };
    volInput.onchange = volInput.oninput;
  }
  if (musicSetting) musicSetting.onchange = function () {
    musicOn = !!musicSetting.checked; savePrefs();
    if (musicOn) start(true); else stop();
  }
  music.addEventListener('playing', removeGesture);
  music.addEventListener('error', function () {
    release(); removeGesture();
    say('ملف الموسيقى غير متاح');
    if (toggleBtn) toggleBtn.disabled = true;
  });
  window.addEventListener('storage', function (e) {
    if (e.key === leaseKey) {
      var x = readLease();
      if (x && x.owner !== owner && !music.paused) { stop(); say('الموسيقى تعمل في تبويب آخر'); }
    }
  });
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });

  window.GodaAudio = {
    sfx: sfx,
    toggleMusic: toggleMusic,
    musicPlaying: function () { return !music.paused; },
    setSfxOn: function (v) { sfxOn = !!v; savePrefs(); },
    sfxOn: function () { return sfxOn; },
    setVolume: function (v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0));
      savePrefs(); applyLevels();
    },
    getVolume: function () { return volume; },
    setMusicOn: function (v) {
      musicOn = !!v; savePrefs();
      if (musicOn) start(true); else stop();
    },
    musicOn: function () { return musicOn; }
  };

  /* Attempt autoplay on every new page open; first gesture retries. */
  window.addEventListener('pointerdown', gesture);
  window.addEventListener('keydown', gesture);
  window.addEventListener('mousedown', gesture);
  window.addEventListener('touchstart', gesture);
  start(false);
})();
