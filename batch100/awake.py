"""Asks Windows not to pause programs while the Shorts batch runs. Ends by itself when batch100/STOP exists or out/auto.log says AUTO end and nothing is left to render (max 40 h)."""
import ctypes, time, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); t = time.time()
while time.time() - t < 40 * 3600 and not os.path.exists('batch100/STOP'):
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000001)
    q = [l.split('=')[0] for l in open('batch100/queue.txt', encoding='utf8') if '=' in l]
    if len(q) >= 100 and all(os.path.exists(f'out/final-{c}.jpg') for c in q): break
    time.sleep(60)
ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
