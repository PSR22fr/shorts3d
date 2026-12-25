"""python batch100/retry.py : every 2 min puts a Short whose render gave up back in line (at most 3 times each). Never uploads. Stop: touch batch100/STOP"""
import glob, os, re, time, collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
fails = lambda: collections.Counter(re.findall(r"^FAILED (\w+)", "\n".join(open(p, encoding="utf8", errors="ignore").read() for p in glob.glob("out/batch100*.log")), re.M))
names = lambda: dict(l.strip().split("=", 1) for l in open("batch100/queue.txt", encoding="utf8") if "=" in l)
seen, used, first = fails(), collections.Counter(), True
print("already given up before start:", {c for c, t in names().items() if seen[c] and not os.path.exists(f"out/final/{t}.mp4")}, flush=True)
while not os.path.exists("batch100/STOP"):
    now, Q = fails(), names()
    for c in now:
        new = now[c] > seen[c] or (first and c in Q and not os.path.exists(f"out/final/{Q[c]}.mp4"))
        if new and c in Q and used[c] < 3 and os.path.exists(f"out/tried/{c}"):
            used[c] += 1; os.remove(f"out/tried/{c}"); print(time.strftime("%H:%M"), "back in line:", c, flush=True)
    seen, first = now, False; time.sleep(120)
