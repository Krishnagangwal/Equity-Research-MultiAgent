"""Tighten the raw cut and retime its transcript.

usage: prep.py RAW.mp4 edits/partN.json edits/partN.transcript.json partN [--words-only]
writes public/partN.mp4 (4K, 30fps, silent), public/partN.wav, src/data/partN.words.json
"""
import json, subprocess as sp, sys, wave
import numpy as np

raw, edit, transcript, name = sys.argv[1:5]
E = json.load(open(edit)); SPEED = E["speed"]; SR = 48000; FPS = 30
segs = E["segments"]; holds = {int(k): v for k, v in E["holdAfterSegment"].items()}

def remap(t):
    out = 0.0
    for i, (a, b) in enumerate(segs):
        if t < b: return (out + max(0, t - a)) / SPEED
        out += b - a + holds.get(i, 0)
    return out / SPEED

total = sum(b - a for a, b in segs) + sum(holds.values())
frames = int(total / SPEED * FPS)

# --- words
W = json.load(open(transcript)); out = []; i = 0
for w in W:
    fix = E["startFixes"].get(f"{w['t']}@{w['s']}")
    if fix: w["s"] = fix
while i < len(W):
    for m in E["merge"]:
        n = len(m["words"])
        if [x["t"] for x in W[i:i + n]] == m["words"]:
            out.append((m["text"], W[i]["s"], W[i + n - 1]["e"])); i += n; break
    else:
        out.append((E["replace"].get(W[i]["t"], W[i]["t"]), W[i]["s"], W[i]["e"])); i += 1
words = [dict(text=t, start=round(remap(s), 3), end=round(remap(e), 3), source=s) for t, s, e in out]
cuts = [round(remap(t), 3) for t in E.get("cameraCuts", [])]
json.dump(dict(durationInFrames=frames, cuts=cuts, words=words), open(f"src/data/{name}.words.json", "w"), indent=1)
print("frames", frames, "sec", frames / FPS)

if "--words-only" in sys.argv: sys.exit()

# --- audio: joins get 5 ms fades, the hold is filled with real room tone
pcm = np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", raw, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                           check=True, capture_output=True).stdout, np.float32)
def cut(a, b):
    x = pcm[int(a * SR):int(b * SR)].copy(); f = int(.005 * SR); r = np.linspace(0, 1, f)
    x[:f] *= r; x[-f:] *= r[::-1]; return x
parts = []
for i, (a, b) in enumerate(segs):
    parts.append(cut(a, b))
    if i in holds: parts.append(cut(E["roomTone"][0], E["roomTone"][0] + holds[i]))
x = np.concatenate(parts).astype(np.float32).tobytes()
def loud(extra, *o):
    return sp.run(["ffmpeg", "-hide_banner", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                   "-af", f"atempo={SPEED},loudnorm=I=-14:TP=-1.5:LRA=11{extra}", *o], input=x, check=True, capture_output=True).stderr.decode()
r = loud(":print_format=json", "-f", "null", "-"); m = json.loads(r[r.rindex("{"):])
loud(f":linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']},volume={E['gainDb']}dB",
     "-ar", str(SR), "-ac", "2", f"public/{name}.wav")

# --- video
f = []
for i, (a, b) in enumerate(segs):
    pad = f",tpad=stop_mode=clone:stop_duration={holds[i]}" if i in holds else ""
    f.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS{pad}[v{i}]")
f.append("".join(f"[v{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=1,setpts=PTS/{SPEED},fps={FPS},"
         "scale=2160:3840:flags=lanczos:in_range=pc:out_range=tv,unsharp=5:5:0.5:5:5:0,format=yuv420p[v]")
sp.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-filter_complex", ";".join(f), "-map", "[v]", "-frames:v", str(frames),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "15", "-g", "15", "-color_range", "tv", "-colorspace", "bt709",
        "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", f"public/{name}.mp4"], check=True)
