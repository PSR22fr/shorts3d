"""python batch100/package.py -> ../studio-uploader/plans/batch100-after-dark/draft.json : titles + descriptions for the 100 and the 40 extras. No dates: nothing is scheduled until the user says so."""
import sys,re,json,os
sys.path.insert(0,"batch100"); import day1,day2,day3,day4,day5
Q=dict(l.strip().split("=",1) for l in open("batch100/queue.txt",encoding="utf8") if "=" in l); out=[]
X="astrofloat bananaclone beedance broccolicousin candybugs cashewshell chickenhead deadbug flytrap mountaincold nosehide rainbowmine rubberhand shrimpsnap spacecry antfall blindspot blueeyes caterpillar clockfreeze cloudheavy cutgrass decaf eyebrows figwasp forgetname giraffefaint gluebottle grapespark humnose noisecancel nosmile sausagephone sodaburn stinkcheese tallmorning wasabi wheelback wombatpoop wrongpipe".split()   # the 40 extras, "day" 6
B=[list(d.S) for d in (day1,day2,day3,day4,day5)]+[X]; W=[c.lower() for c in Q if c.lower() not in sum(B,[])]   # later waves: everything else in the queue, "day" 7
for n,d in enumerate(B+[W],1):
    for e in d:
        c=e.capitalize(); t=open(f"src/ep-{e}.ts",encoding="utf8").readline()[3:].strip()
        t=Q.get(c) or " ".join(w[:1].upper()+w[1:] for w in t.split()).replace("?","").replace(":","")
        s=re.split(r"(?<=[.?!])\s+",open(f"episodes/{e}/script.txt",encoding="utf8").read().strip().replace("\n"," ")); h=""
        for x in s:
            if len(h)>70: break
            h=(h+" "+x).strip()
        p=f"episodes/{e}/sources.md"; u=re.findall(r"https?://[^\s)>\]]+",open(p,encoding="utf8").read()) if os.path.exists(p) else []
        f=f"out/final/{t}.mp4"
        out.append(dict(day=n,comp=c,file=t+".mp4",src=os.path.abspath(f),rendered=os.path.exists(f) and os.path.exists(f"out/final-{c}.jpg"),title=t,description=h+("\n\nSources:\n"+"\n".join(u[:4]) if u else "")+"\n\nNarration: AI voice. Animation made in 3D.\n\n#science #shorts",tiktok=h.lower().rstrip(".")+" #science #learnontiktok #fyp"))
O=json.load(open("batch100/overrides.json",encoding="utf8"))   # better titles/first lines, checked by hand
for v in out:
    x=O.get(v["comp"],{}); v["title"]=x.get("title",v["title"]); v["tiktok"]=x.get("tiktok",v["tiktok"])
    if "description" in x: v["description"]="\n\n".join([x["description"]]+v["description"].split("\n\n")[1:])
P="../studio-uploader/plans/batch100-after-dark"; os.makedirs(P,exist_ok=True)
json.dump({"channel":"After Dark Animated","note":"DRAFT, no dates, not approved for upload","videos":out},open(P+"/draft.json","w",encoding="utf8"),indent=1,ensure_ascii=False)
T=[v["title"] for v in out]; print(len(out),"rendered",sum(v["rendered"] for v in out),"dupes",len(T)-len(set(T)),"long",[t for t in T if len(t)>70],"no sources",[v["comp"] for v in out if "Sources" not in v["description"]])
old=set(os.listdir("out/final")); print("same name as older file:",[v["file"] for v in out if v["file"] in old and not v["rendered"]])
for v in out[::12]: print(v["title"],"|",v["description"][:130].replace("\n"," / "))
