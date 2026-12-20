"""python tools/voice.py <episode> [--align]: script.txt -> voice.wav (Gemini TTS) -> src/words.json (Groq Whisper timings aligned to the script)."""
import base64, difflib, json, os, re, subprocess, sys, requests, wave
EP="episodes/"+sys.argv[1]; K=os.environ["GEMINI_API_KEY"]; text=" ".join(open(EP+"/script.txt",encoding="utf8").read().split("\n")).strip()
if "--align" not in sys.argv:
    for model in ("gemini-3.1-flash-tts-preview","gemini-2.5-flash-preview-tts","gemini-2.5-pro-preview-tts"):
        r=requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",headers={"x-goog-api-key":K},timeout=240,json={
          "contents":[{"parts":[{"text":"Read this aloud like a witty friend telling a surprising story: lively, warm, quick pace, dry humour, no long pauses:\n\n"+text}]}],
          "generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":"Puck"}}}}})
        print(model,r.status_code,"" if r.ok else r.text[:250])
        if r.ok: break
    else: sys.exit(1)
    pcm=base64.b64decode(r.json()["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    w=wave.open(EP+"/raw.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm); w.close()
    # trim ends, shorten long pauses, speed up slightly if slow
    subprocess.run(["ffmpeg","-y","-v","error","-i",EP+"/raw.wav","-af","silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.32:stop_threshold=-42dB,loudnorm=I=-16:TP=-1.5","-ar","48000","-ac","1",EP+"/voice.wav"],check=True)
g=requests.post("https://api.groq.com/openai/v1/audio/transcriptions",headers={"Authorization":"Bearer "+os.environ["GROQ_API_KEY"]},files={"file":open(EP+"/voice.wav","rb")},data={"model":os.environ.get("WHISPER","whisper-large-v3"),"response_format":"verbose_json","timestamp_granularities[]":"word","language":"en"},timeout=120)
g.raise_for_status(); g=g.json(); hw=g["words"]; print("HEARD:",g["text"]); print("DUR",g["duration"])
n=lambda s:re.sub(r"[^a-z0-9]","",s.lower()); sw=text.split()
m=[None]*len(sw)
for a,b,k in difflib.SequenceMatcher(None,[n(x) for x in sw],[n(x["word"]) for x in hw],autojunk=False).get_matching_blocks():
    for i in range(k): m[a+i]=(hw[b+i]["start"],hw[b+i]["end"])
miss=[sw[i] for i in range(len(sw)) if not m[i]]; print("unmatched:",miss)
i=0
while i<len(sw):
    if m[i]: i+=1; continue
    j=i
    while j<len(sw) and not m[j]: j+=1
    a=m[i-1][1] if i else 0; b=m[j][0] if j<len(sw) else g["duration"]
    for q in range(i,j): m[q]=(a+(b-a)*(q-i)/(j-i),a+(b-a)*(q-i+1)/(j-i))
    i=j
out=[];c=0
for li,l in enumerate(x for x in open(EP+"/script.txt",encoding="utf8").read().split("\n") if x.strip()):
    for t in l.split(): out.append({"w":t,"s":round(m[c][0],3),"e":round(m[c][1],3),"l":li}); c+=1
json.dump({"duration":g["duration"],"words":out},open("src/words.json" if sys.argv[1]=="coffee" else f"src/words-{sys.argv[1]}.json","w"))
for li in range(out[-1]["l"]+1):
    L=[o for o in out if o["l"]==li]; print(li,L[0]["s"],L[-1]["e"]," ".join(o["w"] for o in L))
