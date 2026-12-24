"""python batch100/listen.py ref.wav a.wav b.wav ... : Gemini listens and compares narrators (blind letters)."""
import sys,os,base64,subprocess,requests
P=[{"text":"You are a strict audio director for funny, fast YouTube science Shorts. Clip A is the current narrator. Listen to every clip. For each clip give: naturalness 1-10, liveliness 1-10, clarity 1-10, any glitches (odd noises, cut words, wrong accent changes, mumbling, repeated words) with the time, and for the others how close the voice is to A 1-10. End with a ranking of the clips other than A. Be brief."}]
for i,f in enumerate(sys.argv[1:]):
    b=subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","24000","-b:a","64k","-f","mp3","-"],capture_output=True).stdout
    P+=[{"text":f"Clip {chr(65+i)}:"},{"inlineData":{"mimeType":"audio/mp3","data":base64.b64encode(b).decode()}}]
for m in ("gemini-flash-latest","gemini-2.5-flash","gemini-flash-lite-latest"):
    r=requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",headers={"x-goog-api-key":os.environ["GEMINI_API_KEY"]},json={"contents":[{"parts":P}]},timeout=100)
    print(m,r.status_code)
    if r.ok: print(r.json()["candidates"][0]["content"]["parts"][0]["text"]); break
