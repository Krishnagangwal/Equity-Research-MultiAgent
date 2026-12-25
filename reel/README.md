# Startup hiring reel

Remotion composition for the 4K (2160x3840, 30fps) reel series. Overlays are timed to spoken phrases, not fixed seconds.

## Make a new part

1. Transcribe the raw cut to `edits/partN.transcript.json`: a list of `{t, s, e}` (word, start, end).
2. Copy `edits/part1.json` to `edits/partN.json` and set the cuts. Then run
   `python scripts/prep.py RAW.mp4 edits/partN.json edits/partN.transcript.json partN` (needs numpy and ffmpeg).
3. Copy `src/data/part1.ts` to `src/data/partN.ts` and swap the data. A `cue` is a phrase you actually say; an unspoken cue stops the build.
4. Add a `<Composition>` for it in `src/Root.tsx`.
5. `node scripts/beatmap.ts partN` writes the beat map and fails if nothing changes on screen for over 2 seconds.

## Preview and render

    npm install
    npx remotion studio
    npx remotion render Part1 out/part1.mp4 --crf=17
    npx remotion render Part1 out/mix.wav --codec=wav
    ffmpeg -i out/part1.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart out/part1-final.mp4

The last two steps matter: the audio in the direct MP4 render starts 43ms late.

Footage and voice files in `public/` are not committed.
