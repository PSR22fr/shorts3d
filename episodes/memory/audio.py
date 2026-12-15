"""Music + sound effects + voice -> public/Memory.m4a. Effects peak on their picture frame.
SFX: Earshot library (royalty-free, commercial use OK). Music: generated here, no licence needed."""
import json, re, subprocess, numpy as np
SR = 48000; LIB = "C:/Users/rauna/Code/sfx/library/earshot/"
D = json.load(open("src/words-memory.json")); W = D["words"]; N = int((round(D["duration"] * 30) + 8) / 30 * SR); rng = np.random.default_rng(6); fr = 1 / 30
def load(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)
def at(l, w, n=0): return [x["s"] for x in W if x["l"] == l and re.sub(r"[^a-z']", "", x["w"].lower()) == w][n]
def L(l): return min(x["s"] for x in W if x["l"] == l) if l else 0
sfx = np.zeros(N); count = 0
def cue(t, f, db, maxlen=1.6, rate=1.0):
    global count
    x = load(LIB + f + ".wav")
    if rate != 1: x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x)
    x = x / (np.abs(x).max() + 1e-9); on = int(np.argmax(np.abs(x) > 0.5))
    x = x[max(0, on - int(.25 * SR)):][: int(maxlen * SR)].copy(); on = min(on, int(.25 * SR))
    k = min(len(x), int(.06 * SR)); x[-k:] *= np.linspace(1, 0, k)
    i = int(t * SR) - on; j = max(0, i); x = x[j - i:][: N - j]; sfx[j:j + len(x)] += x * 10 ** (db / 20); count += 1
THUD, SLAM, POP, SLIDE, CLICK, TOG = "Doors/Door Close Thunk A", "Doors/Locker CLS 1", "Human/Bubble Gum Blow Pop", "Doors/Door Slide A", "Buttons/Switch Tiny", "Buttons/Switch Toggle A"
for k in range(5): cue(.15 + k * .45, CLICK, -19, .2, 1 if k % 2 else 1.3)
cue(at(0, "found") - .3, SLIDE, -15, .5); cue(at(0, "tape"), THUD, -12, .5, 1.2)
cue(L(1) + .05, TOG, -13, .4); cue(at(1, "mum") - .1, "Buttons/Button Error", -15, .5); cue(at(1, "mum") + .25, "Human/M Laughing", -21, 1.1)
m = at(3, "most") - 10 * fr
for i in range(9): cue(m + (i * 7 + 12) * fr, THUD, -18, .3, 1.5 + .06 * (i % 4))
cue(at(4, "big") - 2 * fr, "Doors/Industrial Door Hit 1", -11, .8)
al = at(4, "alarm")  # alarm: two soft alternating tones, made here
t = np.arange(int((L(6) - al) * SR)) / SR; tone = np.where((t * 2.8) % 1 < .5, 760, 570)
a = np.sin(2 * np.pi * np.cumsum(tone) / SR); a = np.tanh(2 * a) * .028 * np.clip((t[-1] - t) / .2, 0, 1) * np.clip(t / .03, 0, 1) * np.where(t > at(4, "saved") - al + .3, .45, 1); i = int(al * SR); sfx[i:i + len(a)] += a
cue(at(4, "saved") + 9 * fr, SLAM, -7, .9); cue(at(5, "very"), "Doors/Industrial Door Hit 2", -12, .8)
for k in range(8): cue(L(6) + .1 + k * .3, THUD, -21, .25, 1.6 + .1 * (k % 2))
cue(at(7, "quiet"), "Buttons/Switch Toggle B", -10, .5); cue(at(7, "bored") + .1, "Human/M Sighing", -19, 1.1)
cue(at(8, "opens") + 3 * fr, SLIDE, -12, .6); cue(at(8, "play"), "Buttons/Plastic Insert", -9, .6)
cue(at(9, "asleep") if any(x["l"] == 9 and x["w"].startswith("asleep") for x in W) else L(9) + 2, "Human/M Sighing", -20, 1.2, .8); cue(at(9, "nobody's") + .2, "Human/M Laughing", -22, 1.1, 1.1)
cue(at(10, "embarrassing"), "Buttons/Button Crash", -15, .7)
for i in range(5): cue(at(11, "half") + i * 4 * fr, "Buttons/Plastic Click 1", -12, .25, 1 + .12 * i)
cue(at(12, "less"), POP, -11, .5); cue(at(14, "only"), TOG, -14, .4); cue(L(15) + .15, "Buttons/Switch Toggle B", -14, .4)
cue(at(15, "oh"), SLIDE, -11, .6); cue(at(15, "another"), "Buttons/Plastic Insert", -9, .6)
# ---- music: sleepy music box at night, bouncy plucks by day, silence for the twist ----
hz = lambda m: 440 * 2 ** ((m - 69) / 12); mus = np.zeros(N); B = 60 / 104
def note(t, m, v, dec, bright):
    i = int(t * SR); n = min(int(1.1 * SR), N - i)
    if n > 0: x = np.arange(n) / SR; f = hz(m); mus[i:i + n] += v * np.minimum(1, x / .003) * np.exp(-x * dec) * (np.sin(6.2832 * f * x) + bright * np.sin(6.2832 * 4 * f * x) * np.exp(-x * 14) + .2 * np.sin(6.2832 * 2 * f * x))
CH = [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]]; b = 0; end = N / SR
while b * B / 2 < end:
    t = b * B / 2; c = CH[(b // 8) % 4]; q = b % 8; b += 1
    day = L(3) < t < at(4, "big") or L(6) < t < at(7, "quiet") or L(10) < t < L(13)
    if L(14) - .1 < t < L(15) or al - .2 < t < L(6) - .1 and q % 2: continue
    if q in (0, 4) or (day and q in (3, 6)): note(t, c[0], .26, 4.5, .1)
    if day and q in (2, 5, 7): note(t, c[1 + (q + b // 8) % 3] + 12, .13, 7, .35)
    if day and q % 2 == 0:
        i = int(t * SR); n = min(int(.04 * SR), N - i); mus[i:i + n] += .035 * np.diff(rng.standard_normal(n + 1)) * np.exp(-np.arange(n) / SR * 90)
    if not day and q in (1, 2, 5, 7): note(t, c[1 + (q * 2 + b // 8) % 3] + 24, .07, 3.2, .18)
voice = load("episodes/memory/voice.wav"); voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
env = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same"); mus *= .45 * (1 - .5 * np.clip(env / .05, 0, 1))
mix = voice + mus + sfx * 1.3; fo = int(.15 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
np.clip(mix * .7, -1, 1).astype(np.float32).tofile("out/mix.f32")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "out/mix.f32", "-af", "loudnorm=I=-14:TP=-1.2:LRA=9", "-ar", str(SR), "-ac", "2", "-c:a", "aac", "-b:a", "256k", "public/Memory.m4a"], check=True)
db = lambda x: round(20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9), 1)
print("cues", count, "| RMS voice", db(voice), "music", db(mus), "sfx", db(sfx * 1.3), "| len", round(N / SR, 2))
