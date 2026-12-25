"""python batch100/finish.py [--once] : the last steps without any AI. Waits until every queued Short is rendered (and re-rendered), then technical check, fresh small copies, calendar.
Never uploads to YouTube or TikTok. Safe to run again at any time. Log: out/finish.log ; last line FINISH-DONE or what is still wrong."""
import calendar, json, os, re, subprocess as S, sys, time
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")); P = "../studio-uploader/plans/batch100-after-dark/"
say = lambda *a: print(time.strftime("%d %H:%M"), *a, flush=True)
run = lambda *a: S.run(a, capture_output=True, text=True, encoding="utf8", errors="ignore").stdout
gh = lambda *a: json.loads(run("gh", *a) or "[]")
ts = lambda t: calendar.timegm(time.strptime(t, "%Y-%m-%dT%H:%M:%SZ"))
queue = lambda: dict(l.strip().split("=", 1) for l in open("batch100/queue.txt", encoding="utf8") if "=" in l)
def waiting():
    Q = queue(); W = {c for c in Q if not os.path.exists(f"out/tried/{c}") or not os.path.exists(f"out/final/{Q[c]}.mp4")}
    for l in open("batch100/redone.txt", encoding="utf8"):
        c, t = l.split()
        if c in Q and os.path.exists(f"out/final/{Q[c]}.mp4") and os.path.getmtime(f"out/final/{Q[c]}.mp4") < int(t): W.add(c)
    X = {l.split("=")[0].strip() for l in open("batch100/wave6.txt", encoding="utf8")} if os.path.exists("batch100/wave6.txt") else set()   # extras never hold up the plan
    return W - X
once, last = "--once" in sys.argv, None
while not once:
    w = waiting()
    if not w: break
    if len(w) != last: last = len(w); say("waiting for", len(w), sorted(w)[:12])
    time.sleep(120)
run("python", "batch100/package.py"); say(run("python", "batch100/verify.py").strip()[-900:])
V = [v for v in json.load(open(P + "draft.json", encoding="utf8"))["videos"] if v["rendered"]]
def todo():
    R = {}
    for r in gh("api", "repos/PSR22fr/shorts3d/releases", "--paginate", "--slurp") or []:
        for x in r:
            m = re.match(r"(\w+) \((render-\d+)\)", x["name"] or "")
            for a in x["assets"] if m else []:
                if a["name"] == "short.mp4": R.setdefault(m[1], {})[a["size"]] = (m[2], ts(a["updated_at"]))
    A = {a["name"][:-4]: ts(a["updatedAt"]) for a in gh("release", "view", "small-copies", "--json", "assets")["assets"]}; L = []
    for v in V:
        r = R.get(v["comp"], {}).get(os.path.getsize(v["src"]))
        if not r: say("no matching release for", v["comp"]); continue
        if A.get(v["comp"], 0) < r[1]: L.append(f"{r[0]}:{v['comp']}")
    return L
for go in range(3):
    L = todo(); say("small copies to make:", len(L), " ".join(L)[:600])
    if not L or once: break
    old = gh("run", "list", "-w", "small.yml", "-L", "1", "--json", "databaseId"); run("gh", "workflow", "run", "small.yml", "-f", "list=" + " ".join(L))
    for i in range(30):
        time.sleep(8); new = gh("run", "list", "-w", "small.yml", "-L", "1", "--json", "databaseId")
        if new and new != old: break
    while gh("run", "view", str(new[0]["databaseId"]), "--json", "status").get("status") != "completed": time.sleep(60)
say(run("python", "batch100/getsmall.py").strip()[-900:]); say(run("python", "batch100/calplan.py").strip()[:300])
left = todo(); say("FINISH-DONE" if not left and not once else f"NOT FINISHED, small copies left: {len(left)}")
