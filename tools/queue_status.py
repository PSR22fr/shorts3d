"""python tools/queue_status.py LOG TOTAL OUT.json: reads a queue.sh log (never changes it) and writes a statusbar status file."""
import json, re, sys, time
log, total, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
while True:
    t = open(log, encoding="utf8", errors="ignore").read()
    ok = re.findall(r"^(\w+) run \d+ try \d: success", t, re.M); bad = re.findall(r"^FAILED (\w+)", t, re.M)
    st = "finished" if "QUEUE-DONE" in t else "running"
    json.dump({"done": len(ok), "total": total, "state": st, "unit": "videos", "note": "last: " + (ok[-1] if ok else "-") + (f" | failed: {','.join(bad)}" if bad else "")}, open(out, "w"))
    if st != "running": break
    time.sleep(20)
