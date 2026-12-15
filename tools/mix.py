"""python tools/mix.py <episode>  ->  public/<Video>.m4a. Reads episodes/<episode>/cues.txt:
  comp Tickle            the video id
  music <bpm> <mood>     mood: bouncy | sneaky | club
  quiet 5-6,14           lines where the music drops out
  <line> <word>[:n] <sound> [offset_s] [gain_db]     one effect on a spoken word ("*" = start of the line)
SFX: Earshot library (royalty-free). Music is generated here."""
import json, re, subprocess, sys, numpy as np
SR = 48000; LIB = "C:/Users/rauna/Code/sfx/library/earshot/"; ep = sys.argv[1]; EP = "episodes/" + ep
D = json.load(open(f"src/words-{ep}.json")); W = D["words"]; N = int((round(D["duration"] * 30) + 8) / 30 * SR); rng = np.random.default_rng(len(ep))
S = {"thud": ("Doors/Door Close Thunk A", -12, .5), "slam": ("Doors/Locker CLS 1", -8, .9), "pop": ("Human/Bubble Gum Blow Pop", -12, .5), "slide": ("Doors/Door Slide A", -13, .6), "click": ("Buttons/Switch Tiny", -15, .2),
     "tog": ("Buttons/Switch Toggle A", -13, .4), "off": ("Buttons/Switch Toggle B", -11, .5), "error": ("Buttons/Button Error", -15, .5), "laugh": ("Human/M Laughing", -20, 1.2), "sigh": ("Human/M Sighing", -19, 1.2),
     "hit": ("Doors/Industrial Door Hit 1", -11, .8), "hit2": ("Doors/Industrial Door Hit 2", -12, .8), "insert": ("Buttons/Plastic Insert", -10, .6), "crash": ("Buttons/Button Crash", -14, .7), "tick": ("Buttons/Plastic Click 1", -13, .25)}
def load(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def at(l, w, n=0): return [x["s"] for x in W if x["l"] == l and re.sub(r"[^a-z']", "", x["w"].lower()) == w][n]
nl = W[-1]["l"] + 1; L = [min(x["s"] for x in W if x["l"] == l) for l in range(nl)] + [N / SR]; L[0] = 0
sfx = np.zeros(N); count = 0; comp = None; bpm, mood, quiet = 104, "bouncy", set()
def put(t, x, db):
    i = max(0, int(t * SR)); x = x[: N - i]; sfx[i:i + len(x)] += x * 10 ** (db / 20)
def synth(k):  # little sounds the library has no match for
    n = int({"alarm": 1.3, "ding": .9, "whoosh": .35, "boing": .5, "scratch": .35}[k] * SR); t = np.arange(n) / SR
    if k == "alarm": f = np.where((t * 2.8) % 1 < .5, 760, 570); return np.tanh(2 * np.sin(6.2832 * np.cumsum(f) / SR)) * np.minimum(1, (t[-1] - t) / .2) * .22
    if k == "ding": return (np.sin(6.2832 * 1320 * t) + .5 * np.sin(6.2832 * 2640 * t)) * np.exp(-t * 6) * .5
    if k == "whoosh": x = np.convolve(rng.standard_normal(n), np.ones(14) / 14, "same"); return x * np.sin(np.pi * t / t[-1]) ** 2 * 1.6
    if k == "boing": return np.sin(6.2832 * np.cumsum(220 + 160 * np.sin(6.2832 * 9 * t) * np.exp(-t * 5)) / SR) * np.exp(-t * 6)
    x = rng.standard_normal(n) * .5; return np.convolve(x, [1, -1], "same") * np.abs(np.sin(6.2832 * 7 * t)) * np.exp(-t * 5)
for line in open(EP + "/cues.txt", encoding="utf8"):
    p = line.split("#")[0].split()
    if not p: continue
    if p[0] == "comp": comp = p[1]; continue
    if p[0] == "music": bpm, mood = float(p[1]), p[2]; continue
    if p[0] == "quiet":
        for r in p[1].split(","): a = [int(v) for v in r.split("-")]; quiet |= set(range(a[0], a[-1] + 1))
        continue
    l, (w, _, n) = int(p[0]), p[1].partition(":"); t = (L[l] + .03 if w == "*" else at(l, w, int(n or 0))) + (float(p[3]) if len(p) > 3 else 0); g = float(p[4]) if len(p) > 4 else 0
    if p[2] in S:
        f, db, ml = S[p[2]]; x = load(LIB + f + ".wav"); x = x / (np.abs(x).max() + 1e-9); on = int(np.argmax(np.abs(x) > .5)); s0 = max(0, on - int(.25 * SR)); x = x[s0:][: int(ml * SR)].copy(); k = min(len(x), int(.06 * SR)); x[-k:] *= np.linspace(1, 0, k); put(t - min(on, int(.25 * SR)) / SR, x, db + g)
    else: put(t, synth(p[2]), -17 + g)
    count += 1
hz = lambda m: 440 * 2 ** ((m - 69) / 12); mus = np.zeros(N); B = 60 / bpm
def note(t, m, v, dec, br):
    i = int(t * SR); n = min(int(1.1 * SR), N - i)
    if n > 0: x = np.arange(n) / SR; f = hz(m); mus[i:i + n] += v * np.minimum(1, x / .003) * np.exp(-x * dec) * (np.sin(6.2832 * f * x) + br * np.sin(6.2832 * 4 * f * x) * np.exp(-x * 14) + .2 * np.sin(6.2832 * 2 * f * x))
def drum(t, kind, v):
    i = int(t * SR); n = min(int(.16 * SR), N - i)
    if n > 1: x = np.arange(n) / SR; mus[i:i + n] += v * (np.sin(6.2832 * (50 * x + 9 * (1 - np.exp(-x * 30)))) * np.exp(-x * 18) if kind == "k" else np.diff(rng.standard_normal(n + 1)) * np.exp(-x * (90 if kind == "h" else 35)))
CH = {"bouncy": [[48, 55, 60, 64], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]], "sneaky": [[45, 57, 60, 64], [45, 57, 60, 65], [41, 56, 60, 63], [40, 56, 59, 64]], "club": [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 67], [43, 59, 62, 67]]}[mood]
b = 0
while b * B / 2 < N / SR:
    t = b * B / 2; c = CH[(b // 8) % 4]; q = b % 8; b += 1; l = max(i for i in range(nl) if L[i] <= t + .01)
    if l in quiet: continue
    if q in (0, 4) or (mood != "sneaky" and q in (3, 6)): note(t, c[0], .26, 4.5, .1)
    if mood == "sneaky":
        if q in (2, 3, 6): note(t, c[1 + (q + b // 8) % 3] + 12, .12, 6, .25)
        if q % 2: drum(t, "h", .02)
    else:
        if q in (2, 5, 7): note(t, c[1 + (q + b // 8) % 3] + 12, .13, 7, .35)
        drum(t, "h", .035 if q % 2 else .02)
    if mood == "club" and q % 2 == 0: drum(t, "k", .3)
    if mood != "sneaky" and q in (2, 6): drum(t, "s", .045)
voice = load(EP + "/voice.wav"); voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
env = np.convolve(np.abs(voice), np.ones(4800) / 4800, "same"); mus *= .45 * (1 - .5 * np.clip(env / .05, 0, 1)); sfx *= 1.3
mix = voice + mus + sfx; fo = int(.12 * SR); mix[-fo:] *= np.linspace(1, 0, fo); np.clip(mix * .7, -1, 1).astype(np.float32).tofile(f"out/mix-{ep}.f32")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", f"out/mix-{ep}.f32", "-af", "loudnorm=I=-14:TP=-1.2:LRA=9", "-ar", str(SR), "-ac", "2", "-c:a", "aac", "-b:a", "256k", f"public/{comp}.m4a"], check=True)
db = lambda x: round(20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9), 1); print(comp, "cues", count, "| RMS voice", db(voice), "music", db(mus), "sfx", db(sfx), "| len", round(N / SR, 2))
