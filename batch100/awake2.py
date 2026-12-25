"""Keeps Windows from sleeping during the waves. Ends when batch100/STOP exists or after 14 h."""
import ctypes, time, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); t = time.time()
while time.time() - t < 14 * 3600 and not os.path.exists('batch100/STOP'):
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000001); time.sleep(50)
ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
