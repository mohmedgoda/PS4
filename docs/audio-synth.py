#!/usr/bin/env python3
"""GODA WORLD — original 8-bit audio synthesis.

All melodies are original compositions written for this project.
No Nintendo / Super Mario Bros melodies, motifs or recordings are used.
Lead: square wave. Bass: triangle wave. Percussion: filtered noise.
Output: 44.1kHz 16-bit mono WAV, later encoded to MP3 CBR 128k.
"""
import math
import os
import numpy as np
from wave import open as wave_open

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "audio")
os.makedirs(OUT, exist_ok=True)

# note name -> frequency (Hz)
N = {
    "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "G3": 196.00,
    "A2": 110.00, "F2": 87.31, "G2": 98.00, "A3": 220.00, "D4": 293.66,
    "C4": 261.63, "E4": 329.63, "F4": 349.23, "G4": 392.00, "A4": 440.00,
    "B4": 493.88, "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46,
    "G5": 783.99, "A5": 880.00, "B5": 987.77, "C6": 1046.50, "E6": 1318.51,
}


def square(freq, dur, vol=0.5, slide_to=None):
    n = int(SR * dur)
    t = np.arange(n) / SR
    if slide_to and slide_to != freq:
        f = np.linspace(freq, slide_to, n)
        phase = 2 * np.pi * np.cumsum(f) / SR
    else:
        phase = 2 * np.pi * freq * t
    s = np.sign(np.sin(phase)).astype(float)
    # soften the square edges slightly (2-sample moving average)
    s = np.convolve(s, np.ones(2) / 2.0, mode="same")
    return s * vol


def triangle(freq, dur, vol=0.5):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = (2 / np.pi) * np.arcsin(np.sin(2 * np.pi * freq * t))
    return s * vol


def noise(dur, vol=0.3):
    n = int(SR * dur)
    s = np.random.uniform(-1, 1, n)
    # crude low-pass: moving average over 4 samples
    s = np.convolve(s, np.ones(4) / 4.0, mode="same")
    return s * vol


def envelope(sig, attack=0.005, decay=0.08):
    """Short attack, exponential decay tail per note."""
    n = len(sig)
    a = max(1, int(SR * attack))
    env = np.ones(n)
    env[:a] = np.linspace(0, 1, a)
    if n > a:
        env[a:] = np.exp(-np.arange(n - a) / (SR * decay))
    return sig * env


def note_seq(notes, wave="square", vol=0.5, gap=0.02):
    """notes: list of (freq_or_None, beats). Returns rendered audio."""
    beat = 60.0 / 132.0  # 132 BPM
    parts = []
    for freq, beats in notes:
        dur = beats * beat
        if freq is None:
            parts.append(np.zeros(int(SR * dur)))
        else:
            fn = square if wave == "square" else triangle
            s = envelope(fn(freq, dur, vol), decay=0.18)
            # tiny gap between notes so they don't blur
            cut = int(SR * gap)
            if len(s) > cut:
                s[-cut:] *= np.linspace(1, 0, cut)
            parts.append(s)
    return np.concatenate(parts) if parts else np.zeros(0)


def save_wav(path, sig):
    sig = np.clip(sig, -0.95, 0.95)
    # 5ms fades at the very start/end (click-free loop seam)
    f = int(SR * 0.005)
    if len(sig) > 2 * f:
        sig[:f] *= np.linspace(0, 1, f)
        sig[-f:] *= np.linspace(1, 0, f)
    pcm = (sig * 32767).astype(np.int16)
    with wave_open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    peak = float(np.max(np.abs(sig)))
    rms = float(np.sqrt(np.mean(sig ** 2)))
    print(f"{os.path.basename(path)}: {len(sig)/SR:.2f}s peak={peak:.2f} rms={rms:.3f}")


# ---------------------------------------------------------------- music loop
# Original 16-bar melody (C major), 132 BPM. Bars 1-8 phrase A, 9-16 phrase B.
LEAD = [
    # phrase A
    [("E5", 1), ("G5", 1), ("A5", 1), ("G5", 1)],
    [("E5", 1), ("C5", 1), ("D5", 1), ("E5", 1)],
    [("F5", 1), ("E5", 1), ("D5", 1), ("C5", 1)],
    [("D5", 1.5), ("E5", 0.5), ("D5", 1), ("C5", 1)],
    [("E5", 1), ("G5", 1), ("A5", 1), ("C6", 1)],
    [("A5", 1), ("G5", 1), ("E5", 1), ("D5", 1)],
    [("C5", 1), ("D5", 1), ("E5", 1), ("G5", 1)],
    [("E5", 1), ("D5", 1), ("C5", 2)],
    # phrase B (variation)
    [("E5", 1), ("G5", 1), ("A5", 1), ("G5", 1)],
    [("E5", 1), ("C5", 1), ("D5", 1), ("E5", 1)],
    [("F5", 1), ("G5", 1), ("A5", 1), ("G5", 1)],
    [("A5", 1.5), ("G5", 0.5), ("E5", 1), ("D5", 1)],
    [("C5", 1), ("D5", 1), ("E5", 1), ("G5", 1)],
    [("C6", 1), ("A5", 1), ("G5", 1), ("E5", 1)],
    [("D5", 1), ("E5", 1), ("G5", 1), ("A5", 1)],
    [("G5", 1), ("E5", 1), ("D5", 1), ("C5", 2)],
]
BASS = [
    [("C3", 2), ("G3", 2)], [("A2", 2), ("E3", 2)],
    [("F2", 2), ("C3", 2)], [("G2", 2), ("D3", 2)],
    [("C3", 2), ("G3", 2)], [("A2", 2), ("E3", 2)],
    [("F2", 2), ("C3", 2)], [("G2", 2), ("D3", 2)],
    [("C3", 2), ("G3", 2)], [("A2", 2), ("E3", 2)],
    [("F2", 2), ("C3", 2)], [("G2", 2), ("D3", 2)],
    [("C3", 2), ("G3", 2)], [("A2", 2), ("E3", 2)],
    [("F2", 2), ("C3", 2)], [("G2", 2), ("C5", 2)],
]

lead_notes = [(N[n], b) for bar in LEAD for (n, b) in bar]
bass_notes = [(N[n], b) for bar in BASS for (n, b) in bar]
lead = note_seq(lead_notes, "square", 0.32)
bass = note_seq(bass_notes, "triangle", 0.42)
n = min(len(lead), len(bass))
lead, bass = lead[:n], bass[:n]

# percussion: soft noise tick each beat, slightly stronger on 2 & 4
beat = 60.0 / 132.0
total = n / SR
perc = np.zeros(n)
t = 0.0
i = 0
while t < total:
    s = int(t * SR)
    tick = noise(0.03, 0.10 if i % 2 == 0 else 0.16)
    e = min(n, s + len(tick))
    perc[s:e] += tick[: e - s]
    t += beat
    i += 1

music = lead * 0.9 + bass + perc
save_wav(os.path.join(OUT, "music.wav"), music)

# ---------------------------------------------------------------- SFX
save_wav(os.path.join(OUT, "sfx-jump.wav"),
         envelope(square(N["C5"], 0.18, 0.5, slide_to=N["A5"] * 2), decay=0.12))
coin = np.concatenate([
    envelope(square(N["E5"], 0.09, 0.5), decay=0.05),
    envelope(square(N["A5"], 0.22, 0.5), decay=0.10),
])
save_wav(os.path.join(OUT, "sfx-coin.wav"), coin)
stomp = envelope(noise(0.15, 0.6) + square(120, 0.15, 0.5), decay=0.06)
save_wav(os.path.join(OUT, "sfx-stomp.wav"), stomp)
win = np.concatenate([envelope(square(N[x], 0.13, 0.5), decay=0.08)
                      for x in ["C5", "E5", "G5", "C6"]])
win = np.concatenate([win, envelope(square(N["C6"], 0.35, 0.5), decay=0.25)])
save_wav(os.path.join(OUT, "sfx-win.wav"), win)
lose = np.concatenate([envelope(square(N[x], 0.20, 0.5), decay=0.12)
                       for x in ["A4", "F4", "D4", "A3"]])
save_wav(os.path.join(OUT, "sfx-lose.wav"), lose)
load_blip = np.concatenate([
    envelope(square(N["C6"], 0.07, 0.45), decay=0.04),
    envelope(square(N["E6"], 0.08, 0.45), decay=0.05),
])
save_wav(os.path.join(OUT, "sfx-load.wav"), load_blip)
# v2.2.0 — menu navigation sounds (original, same chiptune style)
select = np.concatenate([
    envelope(square(N["G5"], 0.05, 0.45), decay=0.03),
    envelope(square(N["C6"], 0.06, 0.45), decay=0.04),
])
save_wav(os.path.join(OUT, "sfx-select.wav"), select)
confirm = np.concatenate([
    envelope(square(N["E5"], 0.08, 0.5), decay=0.05),
    envelope(square(N["G5"], 0.08, 0.5), decay=0.05),
    envelope(square(N["C6"], 0.20, 0.5), decay=0.12),
])
save_wav(os.path.join(OUT, "sfx-confirm.wav"), confirm)
print("ALL WAV DONE")
