"""python batch100/verify.py -> technical check of every finished Short in draft.json. Results are cached in out/verify.json."""
import json,os,re,subprocess as sp
V=json.load(open("../studio-uploader/plans/batch100-after-dark/draft.json",encoding="utf8"))["videos"]; K="out/verify.json"; C=json.load(open(K)) if os.path.exists(K) else {}; bad=0; done=0
for v in V:
    f=v["src"]
    if not v["rendered"]: continue
    done+=1; k=v["comp"]+str(int(os.path.getmtime(f)))
    if k not in C:
        p=json.loads(sp.run(["ffprobe","-v","error","-show_entries","stream=codec_type,width,height,duration,r_frame_rate","-of","json",f],capture_output=True,text=True).stdout)["streams"]
        a=[x for x in p if x["codec_type"]=="audio"]; w=[x for x in p if x["codec_type"]=="video"][0]
        e=sp.run(["ffmpeg","-hide_banner","-nostats","-i",f,"-vf","fps=10,scale=270:-1,blackdetect=d=0.3:pix_th=0.06,freezedetect=n=0.0003:d=2","-af","ebur128=peak=true:framelog=quiet,silencedetect=n=-50dB:d=1.5","-f","null","-"],capture_output=True,text=True,errors="replace").stderr
        C[k]=dict(size=f'{w["width"]}x{w["height"]}',fps=w["r_frame_rate"],v=float(w["duration"]),a=float(a[0]["duration"]) if a else 0,I=float((re.findall(r"I:\s+(-?[\d.]+) LUFS",e) or [-99])[-1]),black=len(re.findall("black_start",e)),freeze=len(re.findall("freeze_start",e)),silence=len(re.findall("silence_start",e)))
        json.dump(C,open(K,"w"))
    r=C[k]; why=[n for n,t in dict(size=r["size"] not in("1080x1920","2160x3840"),length=not 20<r["v"]<61,sync=abs(r["v"]-r["a"])>.5,loud=not -17<r["I"]<-12,black=r["black"],freeze=r["freeze"],silence=r["silence"]).items() if t]
    if why: bad+=1; print(v["comp"],why,r)
print("finished",done,"of",len(V),"| with a problem:",bad)
