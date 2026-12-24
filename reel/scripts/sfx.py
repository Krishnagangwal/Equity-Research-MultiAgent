"""Synthesise the three quiet UI sounds. usage: sfx.py (writes public/sfx/*.wav)"""
import numpy as np, wave
SR = 48000; rng = np.random.default_rng(7)
def save(n, x, peak):
    x = x / np.abs(x).max() * peak
    w = wave.open(f"public/sfx/{n}.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
t = np.arange(int(.26 * SR)) / SR
# whoosh: noise through a one-pole low-pass that opens then closes
n = rng.standard_normal(len(t)); y = np.zeros_like(n); s = 0.
env = np.sin(np.pi * t / t[-1]) ** 2
for i in range(len(n)):
    s += (0.02 + 0.16 * env[i]) * (n[i] - s); y[i] = s
save("whoosh", (y - np.convolve(y, np.ones(300) / 300, "same")) * env, .5)
t = np.arange(int(.35 * SR)) / SR
save("ding", (np.sin(2*np.pi*1320*t) + .35*np.sin(2*np.pi*2640*t)) * np.exp(-t*16) * np.minimum(1, t/.002), .5)
t = np.arange(int(.05 * SR)) / SR
save("tick", np.sin(2*np.pi*1900*t) * np.exp(-t*140) * np.minimum(1, t/.0006), .5)
