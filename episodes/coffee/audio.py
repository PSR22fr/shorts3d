"""Original music + sound effects + voice -> public/Coffee.m4a. Effects peak exactly on their picture frame.
SFX: Earshot library (royalty-free, commercial use OK). Music: generated here, no licence needed."""
import json, re, subprocess, numpy as np
SR = 48000; LIB = "C:/Users/rauna/Code/sfx/library/earshot/"
D = json.load(open("src/words.json")); W = D["words"]; N = int((round(D["duration"] * 30) + 8) / 30 * SR); rng = np.random.default_rng(4)
def load(p, ch=1):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ar", str(SR), "-ac", str(ch), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)
def at(l, w, n=0): return [x["s"] for x in W if x["l"] == l and re.sub(r"[^a-z']", "", x["w"].lower()) == w][n]
def L(l): return min(x["s"] for x in W if x["l"] == l) if l else 0
sfx = np.zeros(N); cues = []
def cue(t, f, db, maxlen=1.6, rate=1.0, peak=True):
    x = load(LIB + f + ".wav")
    if rate != 1: x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x)
    x = x / (np.abs(x).max() + 1e-9); on = int(np.argmax(np.abs(x) > 0.5)) if peak else 0
    x = x[max(0, on - int(.25 * SR)):][: int(maxlen * SR)].copy(); on = min(on, int(.25 * SR))
    k = min(len(x), int(.06 * SR)); x[-k:] *= np.linspace(1, 0, k)
    i = int(t * SR) - on; j = max(0, i); x = x[j - i:][: N - j]; sfx[j:j + len(x)] += x * 10 ** (db / 20); cues.append((round(t * 30), f))
fr = 1 / 30
BOING, THUD, SLAM, POP, WHOOSH = "Comedy/Slide Whistle Up A", "Doors/Door Close Thunk A", "Doors/Door Slam Dist Pers", "Human/Bubble Gum Blow Pop", "Comedy/Slide Whistle Down A"
cue(at(0, "steals"), BOING, -19, .5); cue(at(0, "steals") + 14 * fr, "Doors/Door Close Thunk B", -11)
for i, t in enumerate([L(1) + 5 * fr, L(1) + 24 * fr, at(1, "makes"), at(1, "chemical"), at(1, "adenosine") - 4 * fr]): cue(t, THUD, -15, .5, 1.25 + .08 * i)
cue(at(3, "sits") + 3 * fr, THUD, -13, .6); cue(at(3, "slows") + 5 * fr, "Switches/Switch Click A" if False else "Buttons/Switch Click A", -14)
for i, t in enumerate([L(4) + 4 * fr, at(4, "every"), at(4, "taken")]): cue(t, THUD, -12, .5, 1 + .1 * i)
cue(at(4, "bed") - 4 * fr, "Buttons/Switch Toggle A", -13); cue(at(4, "bed") + .1, "Human/M Sighing", -20, 1.2)
cue(at(5, "coffee"), SLAM, -5, 1.5); cue(at(5, "coffee") + 3 * fr, "Liquids/Liquid Slosh A", -10, 1.2); cue(at(5, "walks"), POP, -10, .5); cue(at(5, "walks") + 15 * fr, THUD, -12, .5)
cue(at(6, "fits") + 6 * fr, "Doors/Door Close Thunk B", -12, .5)
for k in range(4): cue(L(7) + .25 + k * .55, "Buttons/Switch Tiny", -19, .3)
cue(at(8, "can't") + 8 * fr, WHOOSH, -21, .7); cue(at(8, "wide"), "Buttons/Switch Toggle B", -11)
for i in range(11): cue(at(9, "queue") + i * 4 * fr, THUD, -19 - i * .4, .3, 1.4 + .05 * i)
for k in range(8): cue(L(10) + .25 + k * .22, "Buttons/Switch Tiny", -17, .2, 1 if k % 2 else 1.3)
cue(at(10, "gone") - 2 * fr, POP, -11, .5); cue(at(11, "open"), POP, -11, .5, .85)
for i in range(12): cue(at(11, "whole") + (3 + i * 2.4) * fr, THUD, -14, .4, .9 + .05 * (i % 5))
cue(at(12, "crash"), "Doors/Industrial Door Hit 2", -4, 1.2); cue(at(12, "crash") + .05, "Buttons/Button Crash", -9, 1.2)
for t in (L(13) + 8 * fr, at(13, "every"), at(13, "day") + 2 * fr): cue(t, SLAM, -11, .5, 1.3)
cue(at(13, "rats") - 1 * fr, "Buttons/Switch Squeaky C", -12, .5)
for i in range(3): cue(at(13, "extra") + i * 5 * fr, POP, -12, .4, 1 + .12 * i)
cue(at(14, "isn't") + .1, WHOOSH, -19, .8); cue(at(15, "hid"), "Doors/Door Slide A", -11, .7); cue(at(15, "hid") + 8 * fr, THUD, -12, .6, .8)
# ---- music: a sneaky plucked groove, sleepy at night, gone for the crash ----
hz = lambda m: 440 * 2 ** ((m - 69) / 12); mus = np.zeros(N); BPM = 112; B = 60 / BPM
def pluck(t, m, v, dec=7.0, bright=.35):
    i = int(t * SR); n = min(int(.7 * SR), N - i)
    if n <= 0: return
    x = np.arange(n) / SR; f = hz(m); mus[i:i + n] += v * np.minimum(1, x / .003) * np.exp(-x * dec) * (np.sin(6.2832 * f * x) + bright * np.sin(6.2832 * 3.93 * f * x) * np.exp(-x * 22) + .25 * np.sin(6.2832 * 2 * f * x))
def noise(t, v, d):
    i = int(t * SR); n = min(int(d * SR), N - i)
    if n > 1: y = np.diff(rng.standard_normal(n + 1)); mus[i:i + n] += v * y * np.exp(-np.arange(n) / SR * 5 / d)
CH = [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [40, 56, 59, 64]]; night = (L(4) + 1.2, at(5, "coffee")); crash = at(12, "crash"); end = N / SR
b = 0
while b * B / 2 < end:
    t = b * B / 2; c = CH[(b // 8) % 4]; q = b % 8; quiet = night[0] < t < night[1] or crash - .05 < t < L(13) + .1; b += 1
    if crash - .05 < t < L(13) + .1: continue
    if q in (0, 3, 6): pluck(t, c[0], .30 if not quiet else .2, 5, .12)
    if not quiet:
        if q in (2, 5, 7) or (q == 4 and (b // 8) % 2): pluck(t + (.02 if q % 2 else 0), c[1 + (q + b // 8) % 3] + 12, .13)
        if q in (2, 6): noise(t, .05, .07)
        if q % 2: noise(t, .018, .03)
    elif q % 4 == 0: pluck(t, c[1 + q // 4] + 12, .10, 3, .1)
for i, m in enumerate((57, 64, 69, 72)): pluck(end - .75 + i * .05, m, .18, 3)
voice = load("episodes/coffee/voice.wav"); voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
env = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same"); duck = 1 - .5 * np.clip(env / .05, 0, 1)
mus *= .42 * duck; mix = voice * 1.0 + mus + sfx * .85
fo = int(.15 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
np.clip(mix * .7, -1, 1).astype(np.float32).tofile("out/mix.f32")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "out/mix.f32", "-af", "loudnorm=I=-14:TP=-1.2:LRA=9", "-ar", str(SR), "-ac", "2", "-c:a", "aac", "-b:a", "256k", "public/Coffee.m4a"], check=True)
db = lambda x: round(20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9), 1)
print("cues", len(cues), "| RMS voice", db(voice), "music", db(mus), "sfx", db(sfx * .85), "| len", N / SR)
