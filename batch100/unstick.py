"""Every 5 min cancels a render of ours that has been running over 40 min (a frozen GitHub machine; normal is 5-15). The render lane then tries again. Ends with batch100/STOP or when finish.log says FINISH-DONE."""
import calendar, json, os, subprocess as S, time
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
while not os.path.exists("batch100/STOP") and "FINISH-DONE" not in open("out/finish.log", encoding="utf8", errors="ignore").read():
    try:
        for r in json.loads(S.run(["gh", "run", "list", "-w", "render.yml", "-L", "30", "--json", "databaseId,number,status"], capture_output=True, text=True).stdout):
            if r["status"] != "in_progress": continue
            J = json.loads(S.run(["gh", "run", "view", str(r["databaseId"]), "--json", "jobs"], capture_output=True, text=True, encoding="utf8").stdout)["jobs"]
            old = [j["name"] for j in J if j["status"] == "in_progress" and time.time() - calendar.timegm(time.strptime(j["startedAt"], "%Y-%m-%dT%H:%M:%SZ")) > 2400]
            if old: S.run(["gh", "run", "cancel", str(r["databaseId"])], capture_output=True); print(time.strftime("%H:%M"), "cancelled frozen render", r["number"], old, flush=True)
    except Exception as x: print(x, flush=True)
    time.sleep(300)
