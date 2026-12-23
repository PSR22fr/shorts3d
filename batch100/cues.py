"""python batch100/cues.py <ep...> : writes episodes/<ep>/cues.txt from the picture itself, so every sound lands on what is seen"""
import re,sys,json
SND={"cross":"error","q":"scratch","bang":"slam","tick":"ding","heart":"ding","star":"ding","medal":"ding","clock":"tick","alarmclock":"alarm","tag":"click","bubble":"boing","sign":"click","lock":"insert","lightning":"crash","fire":"whoosh","phone":"tog","smokealarm":"alarm","snail":"slide","knife":"slide","bell":"ding","door":"thud","dooropen":"slide","spin5":"whoosh","bolt":"crash"}
HIT=["crash","hit","thud","hit2","slam"]; MOOD=["bouncy","sneaky","bouncy","club"]
for n,e in enumerate(sys.argv[1:]):
    L=[l for l in open(f"src/ep-{e}.ts",encoding="utf8").read().split("\n") if l.startswith("  [[")]
    W=json.load(open(f"src/words-{e}.json"))["words"]; assert len(L)==W[-1]["l"]+1,(e,len(L))
    t=lambda l,w:[x["s"] for x in W if x["l"]==l and re.sub(r"[^a-z']","",x["w"].lower())==w.split(":")[0]][int((w.split(":")+["0"])[1])]
    seed=sum(map(ord,e)); out=[f"comp {e.capitalize()}",f"music {98+seed%5*4} {MOOD[seed%4]}"]; q=None; h=seed
    for i,l in enumerate(L):
        ev=[]
        for w in re.findall(r'\.hit\("([^"]+)"',l): ev.append((0,w,HIT[h%5])); h+=1
        for w,a in re.findall(r'\.pop\("([^"]+)", "([a-z0-9]+)"',l): ev.append((1,w,SND.get(a,"pop")))
        for w in re.findall(r'\["([^"]+)", c =>',l): ev.append((2,w,"whoosh" if h%2 else "slide")); h+=1
        got=[]
        for p,w,s in sorted(ev,key=lambda x:x[0]):
            if len(got)<3 and all(abs(t(i,w)-g)>.35 for g in got): got.append(t(i,w)); out.append(f"{i} {w} {s}"+(" 0 -5" if s in("whoosh","slide") and p==2 else ""))
        if q is None and i and i<5 and '"q"' in l: q=i
    if q: out.insert(2,f"quiet {q}")
    open(f"episodes/{e}/cues.txt","w",encoding="utf8",newline="\n").write("\n".join(out)+"\n")
