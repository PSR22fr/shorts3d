"""Copies the newest GitHub render's real progress into out/status.json for /statusbar. Counts finished jobs (12 chunks + join)."""
import json, os, subprocess, time
def gh(*a): return json.loads(subprocess.run(["gh", *a], capture_output=True, text=True, encoding="utf8", check=True).stdout)
run = str(gh("run", "list", "-w", "render.yml", "-L", "1", "--json", "databaseId")[0]["databaseId"])
while True:
    try:
        r = gh("run", "view", run, "--json", "status,conclusion,jobs")
        jobs = [j for j in r["jobs"] if j["name"] != "prepare"]
        done = [j for j in jobs if j["conclusion"] == "success"]
        active = {}
        for j in jobs:
            for s in j["steps"]:
                if s["status"] == "in_progress": active[s["name"]] = active.get(s["name"], 0) + 1
        over = r["status"] == "completed"
        st = {"done": len(done), "total": 13, "unit": "jobs", "state": "running" if not over else "finished" if r["conclusion"] == "success" else "failed",
              "note": ", ".join(f"{n}x {k}" for k, n in active.items()) or (r["conclusion"] if over else "waiting for GitHub")}
        with open("out/status.tmp", "w", encoding="utf8") as f: json.dump(st, f)
        os.replace("out/status.tmp", "out/status.json")
        if over: break
    except Exception as e: print(e)
    time.sleep(15)
