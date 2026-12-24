"""python batch100/puckpitch.py a.wav b.wav ... : length, words a minute, median pitch, pitch spread (liveliness)"""
import sys,subprocess,numpy as np
for f in sys.argv[1:]:
    x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout,np.float32); P=[]
    for i in range(0,len(x)-1024,480):
        s=x[i:i+1024]*np.hanning(1024)
        if np.sqrt((s**2).mean())<0.02: continue
        F=np.fft.rfft(s,2048); a=np.fft.irfft(abs(F)**2)[:400]; k=40+a[40:267].argmax()
        if a[k]>0.45*a[0]: P.append(16000/k)
    P=np.array(P); print(f"{f[-44:]:45} {len(x)/16000:5.1f}s pitch {np.median(P):4.0f}Hz spread {12*np.log2(np.percentile(P,90)/np.percentile(P,10)):4.1f} semitones")
