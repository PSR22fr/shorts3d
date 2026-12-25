"""python batch100/calplan.py -> plans/batch100-after-dark/calendar.json. Dates already given never change; Shorts finished later are added at the end."""
import json,os,datetime as dt
P="../studio-uploader/plans/batch100-after-dark/"; V=json.load(open(P+"draft.json",encoding="utf8"))["videos"]; C=P+"calendar.json"
old={v["comp"]:v for v in json.load(open(C,encoding="utf8"))["videos"]} if os.path.exists(C) else {}
S=["5:45 AM","7:45 AM","5:45 PM","7:45 PM"]; T=["4:45 AM","6:45 AM","4:45 PM","6:45 PM"]; slots=[]; d=dt.date(2027,1,4)
while len(slots)<400: slots+=[(d.isoformat(),k) for k in range(4) if not(k==0 and d<=dt.date(2027,1,10))]; d+=dt.timedelta(1)
used={(v["date"],S.index(v["time"])) for v in old.values()}; free=[s for s in slots if s not in used]
X=[l.strip().capitalize() for l in open("batch100/wave6.txt",encoding="utf8")] if os.path.exists("batch100/wave6.txt") else []   # wave 6 is not approved for upload yet
new=[v for v in V if v["rendered"] and v["comp"] not in old and v["comp"] not in X]; G={}
for v in new: G.setdefault(v["day"],[]).append(v)
o=[]
for g,l in G.items():   # spread every topic group evenly over the calendar; stride so one team's five are apart
    n=len(l); st=next(s for s in range(max(2,n*3//8),n*3) if __import__("math").gcd(s,n)==1) if n>2 else 1
    o+=[((i+.5)/n,g,l[i*st%n]) for i in range(n)]
o=[v for _,_,v in sorted(o,key=lambda x:x[:2])]; i=[v["comp"] for v in o]
if "Newbed" in i and "Dolphinsleep" in i and abs(i.index("Newbed")-i.index("Dolphinsleep"))<30: a=i.index("Newbed"); b=(i.index("Dolphinsleep")+len(o)//2)%len(o); o[a],o[b]=o[b],o[a]
for v,(day,k) in zip(o,free): old[v["comp"]]=dict({x:v[x] for x in("comp","file","src","title","description","tiktok")},date=day,time=S[k],tiktok_time=T[k])
by={v["comp"]:v for v in V}
for c,v in old.items(): v.update({x:by[c][x] for x in("file","src","title","description","tiktok")})   # text can change, dates cannot
A=sorted(old.values(),key=lambda v:(v["date"],S.index(v["time"])))
assert len({(v["date"],v["time"]) for v in A})==len(A)==len({v["title"] for v in A}) and all(by[v["comp"]]["rendered"] for v in A)
json.dump({"channel":"After Dark Animated","note":"Not uploaded. Upload only after wave 5 is finished and checked.","videos":A},open(C,"w",encoding="utf8"),indent=1,ensure_ascii=False)
print(len(A),A[0]["date"],"to",A[-1]["date"],A[-1]["time"]); n=[v["comp"] for v in A]; print("newbed/dolphinsleep apart by",abs(n.index("Newbed")-n.index("Dolphinsleep")))
for v in A[:16]: print(v["date"],v["time"],v["title"])
