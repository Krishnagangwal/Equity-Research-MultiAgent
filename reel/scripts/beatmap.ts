// usage: node scripts/beatmap.ts part1  -> edits/part1.beatmap.md
// Fails if nothing changes on screen for more than 2 seconds.
import {readFileSync, writeFileSync} from 'node:fs';
import {buildTimeline, FPS} from '../src/timeline.ts';

const id = process.argv[2];
const reel = (await import(`../src/data/${id}.ts`))[id];
const transcript = JSON.parse(readFileSync(`src/data/${id}.words.json`, 'utf8'));
const {events, duration} = buildTimeline(reel, transcript);

const marks = [...new Set([...events.map((e) => e.frame), duration])];
const gaps = marks.slice(1).map((f, i) => ({at: marks[i] / FPS, gap: (f - marks[i]) / FPS}));
const worst = gaps.reduce((a, b) => (b.gap > a.gap ? b : a));

const rows = marks.slice(0, -1).map((f, i) => {
  const now = events.filter((e) => e.frame === f);
  const said = transcript.words
    .filter((w: {start: number}) => {
      const wf = Math.round(w.start * FPS);
      return wf >= f && wf < marks[i + 1];
    })
    .map((w: {text: string}) => w.text)
    .join(' ');
  const sfx = [...new Set(now.flatMap((e) => e.sfx ?? []))].join(', ') || '-';
  return `| ${(f / FPS).toFixed(2)} | ${said || '-'} | ${now.map((e) => e.what).join('; ')} | ${sfx} |`;
});
writeFileSync(
  `edits/${id}.beatmap.md`,
  `# Beat map: ${id}\n\nRuntime ${(duration / FPS).toFixed(2)}s. Longest stretch without a change: ${worst.gap.toFixed(2)}s, at ${worst.at.toFixed(2)}s.\n\n| Time (s) | Spoken | Overlay | SFX |\n|---|---|---|---|\n${rows.join('\n')}\n`,
);
console.log(`runtime ${duration / FPS}s, longest gap ${worst.gap.toFixed(2)}s at ${worst.at.toFixed(2)}s`);
if (worst.gap > 2) process.exitCode = 1;
