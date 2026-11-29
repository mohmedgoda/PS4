/* GODA WORLD — settings menu v2.2.0.
 * In-world settings list: arrows move, X confirms, Left/Right adjust
 * volume and difficulty. Everything is saved in localStorage.
 * ES5 only, safe for the old PS4 WebKit.
 */
(function () {
  'use strict';
  var list = document.getElementById('settings-menu');
  if (!list) return;
  var KEY = 'goda-world-settings';
  var DIFFS = ['easy', 'normal', 'hard'];
  var DIFF_LABEL = { easy: 'سهل', normal: 'عادي', hard: 'صعب' };
  var defaults = { musicOn: true, sfxOn: true, volume: 0.8, autoplay: true, difficulty: 'normal' };
  var s = {}, k;
  try {
    var p = JSON.parse(localStorage.getItem(KEY) || 'null') || {};
    for (k in defaults) s[k] = (typeof p[k] !== 'undefined') ? p[k] : defaults[k];
  } catch (e) { for (k in defaults) s[k] = defaults[k]; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    try { localStorage.setItem('goda-autoplay', s.autoplay ? 'on' : 'off'); } catch (e) {}
  }
  function audio() { return window.GodaAudio || null; }
  function sfx(n) { try { if (window.GodaAudio) window.GodaAudio.sfx(n); } catch (e) {} }
  function row(name) { return list.querySelector('[data-setting="' + name + '"]'); }
  function setVal(name, text) {
    var r = row(name), b = r && r.querySelector('.value');
    if (b) b.textContent = text;
  }
  function apply() {
    setVal('music', s.musicOn ? 'ON' : 'OFF');
    setVal('sfx', s.sfxOn ? 'ON' : 'OFF');
    setVal('volume', Math.round(s.volume * 100) + '%');
    setVal('autoplay', s.autoplay ? 'ON' : 'OFF');
    setVal('difficulty', DIFF_LABEL[s.difficulty] || 'عادي');
    var a = audio();
    if (a) {
      if (a.setMusicOn) a.setMusicOn(s.musicOn);
      if (a.setSfxOn) a.setSfxOn(s.sfxOn);
      if (a.setVolume) a.setVolume(s.volume);
    }
    save();
  }
  function cycleDiff(dir) {
    var i = DIFFS.indexOf(s.difficulty);
    if (i < 0) i = 1;
    s.difficulty = DIFFS[(i + dir + DIFFS.length) % DIFFS.length];
  }
  function activate(r) {
    var name = r.getAttribute('data-setting');
    if (name === 'music') { s.musicOn = !s.musicOn; }
    else if (name === 'sfx') { s.sfxOn = !s.sfxOn; }
    else if (name === 'autoplay') { s.autoplay = !s.autoplay; }
    else if (name === 'difficulty') { cycleDiff(1); }
    else if (name === 'volume') { s.volume = s.volume >= 1 ? 0 : Math.round((s.volume + 0.1) * 10) / 10; }
    else if (name === 'reset') {
      for (k in defaults) s[k] = defaults[k];
      apply();
      sfx('confirm');
      var note = document.getElementById('settings-note');
      if (note) note.textContent = 'تمت إعادة تعيين الإعدادات واللعبة';
      return;
    }
    else if (name === 'back') {
      sfx('confirm');
      if (window.history && window.history.length > 1) window.history.back();
      else window.location.href = 'index.html';
      return;
    }
    apply();
    sfx('confirm');
  }
  /* Left/Right adjustment. Returns true when the key was handled here. */
  function adjust(dir) {
    var focused = document.querySelector('.goda-focus');
    if (!focused || !list.contains(focused)) return false;
    var name = focused.getAttribute('data-setting');
    if (name === 'volume') {
      s.volume = Math.max(0, Math.min(1, Math.round((s.volume + dir * 0.1) * 10) / 10));
      apply();
      sfx('select');
      return true;
    }
    if (name === 'difficulty') {
      cycleDiff(dir);
      apply();
      sfx('select');
      return true;
    }
    return false;
  }

  list.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== list) {
      if (t.getAttribute && t.getAttribute('data-setting')) { activate(t); return; }
      t = t.parentNode;
    }
  });
  if (window.GodaInput) {
    window.GodaInput.onMenuAdjust = adjust;
  }
  apply();
})();
