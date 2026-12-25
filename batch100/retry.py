"""python batch100/retry.py : every 2 min puts a Short whose render gave up back in line (at most 3 times each). Never uploads. Stop: touch batch100/STOP"""
import glob, json, os, re, subprocess, time, collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
fails = lambda: collections.Counter(re.findall(r"^FAILED (\w+)", "\n".join(open(p, encoding="utf8", errors="ignore").read() for p in glob.glob("out/batch100*.log")), re.M))
names = lambda: dict(l.strip().split("=", 1) for l in open("batch100/queue.txt", encoding="utf8") if "=" in l)
def rescue(c, title):   # the video may be on GitHub although the download failed
    try:
        t0 = os.path.getmtime(f"out/tried/{c}")
        R = json.loads(subprocess.run(["gh", "release", "list", "-L", "40", "--json", "name,tagName,createdAt,publishedAt"], capture_output=True, text=True, encoding="utf8").stdout)
        R = [r for r in R if r["name"].startswith(c + " (") and time.mktime(time.strptime(r["publishedAt"], "%Y-%m-%dT%H:%M:%SZ")) - time.timezone > t0 - 60]
        if not R: return False
        f = f"out/final/{title}.mp4"; tmp = f"out/_rescue-{c}.mp4"
        for r in sorted(R, key=lambda r: r["publishedAt"], reverse=True):
            tag = r["tagName"]
            if not subprocess.run(["gh", "release", "download", tag, "-p", "short.mp4", "-O", tmp, "--clobber"], capture_output=True).returncode: break
        else: return False
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", tmp], capture_output=True, text=True).stdout)
        os.replace(tmp, f); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-vf", f"fps=32/{d},scale=216:-1,tile=8x4", "-frames:v", "1", f"out/final-{c}.jpg"])
        print(time.strftime("%H:%M"), "rescued", c, tag, flush=True); return True
    except Exception as x: print("rescue error", c, x, flush=True); return False
seen, used, first = fails(), collections.Counter(), True
print("already given up before start:", {c for c, t in names().items() if seen[c] and not os.path.exists(f"out/final/{t}.mp4")}, flush=True)
while not os.path.exists("batch100/STOP"):
    now, Q = fails(), names()
    for c in now:
        new = now[c] > seen[c] or (first and c in Q and not os.path.exists(f"out/final/{Q[c]}.mp4"))
        if new and c in Q and used[c] < 3 and os.path.exists(f"out/tried/{c}"):
            f = f"out/final/{Q[c]}.mp4"
            if os.path.exists(f) and os.path.getmtime(f) > os.path.getmtime(f"out/tried/{c}"): continue   # already saved by hand
            if rescue(c, Q[c]): continue
            used[c] += 1; os.remove(f"out/tried/{c}"); print(time.strftime("%H:%M"), "back in line:", c, flush=True)
    seen, first = now, False; time.sleep(120)
