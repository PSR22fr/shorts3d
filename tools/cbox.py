"""python tools/cbox.py <engine turbo|full> <voice> ep1 ep2 ... : script lines -> out-voice/<ep>.wav with Chatterbox on CPU. Takes are checked with Whisper."""
import sys,re,os,difflib,time,json
import numpy as np, soundfile as sf, torch, torchaudio
from huggingface_hub import snapshot_download
from faster_whisper import WhisperModel
eng,voice,eps=sys.argv[1],sys.argv[2],sys.argv[3:]; ref=f"voices/{voice}.wav"; torch.set_num_threads(os.cpu_count())
if eng=="turbo":
    from chatterbox.tts_turbo import ChatterboxTurboTTS as M
    m=M.from_local(snapshot_download("ResembleAI/chatterbox-turbo",allow_patterns=["*.safetensors","*.json","*.txt","*.pt","*.model"]),"cpu"); kw={}
else:
    from chatterbox.tts import ChatterboxTTS as M
    m=M.from_pretrained("cpu"); kw=dict(exaggeration=0.6,cfg_weight=0.4)
W=WhisperModel("small.en",device="cpu",compute_type="int8"); n=lambda s:re.sub(r"[^a-z0-9 ]","",s.lower().replace("-"," ")).split()
os.makedirs("out-voice",exist_ok=True); m.prepare_conditionals(ref)
def trim(a,sr):
    k=np.where(np.abs(a)>0.012)[0]; return a[max(0,k[0]-int(.03*sr)):k[-1]+int(.08*sr)] if len(k) else a[:1]
for e in eps:
    t0=time.time(); parts=[]; rep=[]
    for i,l in enumerate(x.strip() for x in open(f"episodes/{e}/script.txt",encoding="utf8") if x.strip()):
        best=(-1,None,"")
        for k in range(4):
            torch.manual_seed(100*i+k+7); a=trim(m.generate(l,**kw).squeeze(0).numpy(),m.sr)
            h=" ".join(s.text for s in W.transcribe(torchaudio.functional.resample(torch.tensor(a),m.sr,16000).numpy(),beam_size=1)[0])
            q=difflib.SequenceMatcher(None,n(l),n(h),autojunk=False).ratio(); r=len(n(l))/(len(a)/m.sr)
            q-=0.15 if r<1.6 or r>5.5 else 0
            if q>best[0]: best=(q,a,h)
            if q>=0.97 or (k>=2 and q>=0.88): break
        rep.append([i,round(best[0],2),l,best[2].strip()]) if best[0]<0.97 else None
        parts+=[best[1]/max(1e-6,np.sqrt((best[1]**2).mean()))*0.08,np.zeros(int(.2*m.sr),dtype=np.float32)]
    x=np.concatenate(parts[:-1]); sf.write(f"out-voice/{e}.wav",np.clip(x,-1,1),m.sr,subtype="PCM_16")
    json.dump(rep,open(f"out-voice/{e}.json","w")); print(e,"secs",round(len(x)/m.sr,1),"took",round(time.time()-t0),"low",rep,flush=True)
