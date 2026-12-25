import type {Cue, Reel, Role, Transcript} from './types.ts';

export const FPS = 30;
export const STAGGER = 0.15;
export const PAYOFF_DELAY = 0.4;
const COUNT_UP = 0.5;

export type Sfx = 'whoosh' | 'ding' | 'tick';
export type TimedLine = {text: string; frame: number};
export type TimedRole = Omit<Role, 'cue' | 'salaryCue'> & {frame: number; salaryFrame: number};
export type Panel = {from: number; to: number} & (
  | {type: 'hook'; millions: number; sub: string; pop: number | null}
  | {type: 'stat'; label?: string; value: string}
  | {type: 'name'; name: string; lines: TimedLine[]; chips: TimedLine[]}
  | {type: 'funding'; label?: string; millions: number; meta?: string; land: number}
  | {type: 'roles'; roles: TimedRole[]}
  | {type: 'catch'; title: string; items: TimedLine[]}
  | {type: 'cta'; label: string; keyword: string; promise?: TimedLine}
  | {type: 'text'; text: string}
  | {type: 'next'; text: string}
  | {type: 'clear'}
);
export type Step<T> = {frame: number; value: T};
/** One row of the beat map. */
export type Event = {frame: number; what: string; sfx?: Sfx};
export type Timeline = {
  duration: number;
  panels: Panel[];
  zooms: {from: number; to: number}[];
  countdown: Step<number | null>[];
  teaser: Step<string>[];
  events: Event[];
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$]/g, '');

export const buildTimeline = (reel: Reel, transcript: Transcript): Timeline => {
  const {words, durationInFrames: duration} = transcript;
  const full = reel.layout === 'full';
  const spoken = words.map((w) => norm(w.text));

  /** Frame of a phrase at or after `after`. Throws, so a bad cue can't ship. */
  const at = (cue: Cue, after: number): number => {
    const [phrase, offset] = Array.isArray(cue) ? cue : [cue, 0];
    const want = phrase.split(' ').map(norm);
    const i = words.findIndex(
      (w, k) => Math.round(w.start * FPS) >= after && want.every((p, j) => spoken[k + j] === p),
    );
    if (i < 0) throw new Error(`Cue "${phrase}" is not spoken after frame ${after}`);
    return Math.round((words[i].start + offset) * FPS);
  };

  const panels: Panel[] = [];
  const zooms: Timeline['zooms'] = [];
  const countdown: Timeline['countdown'] = [];
  const teaser: Timeline['teaser'] = [];
  const events: Event[] = [];
  const log = (frame: number, what: string, sfx?: Sfx) => events.push({frame, what, sfx});
  const zoom = (from: number, to: number) => {
    zooms.push({from, to});
    log(from, 'Zoom in to 108%');
    log(to, 'Zoom back to 100%');
  };
  const lines = (items: {text: string; cue: Cue}[], from: number) => {
    let after = from;
    return items.map(({text, cue}) => {
      after = at(cue, after);
      log(after, `"${text}" slides in`, 'whoosh');
      return {text, frame: after};
    });
  };

  const {hook, cta} = reel;
  const pop = at(hook.pop, 0);
  const second = at(hook.second.cue, 0);
  panels.push({type: 'hook', from: 0, to: 0, millions: hook.millions, sub: hook.sub, pop});
  log(0, `Hook card already on screen: $${hook.millions}M, "${hook.sub}"`);
  log(pop, `$${hook.millions}M scale pop`, 'ding');
  zoom(at(hook.zoom.cue, 0), at(hook.zoom.until, 0));
  panels.push({type: 'stat', from: second, to: 0, label: hook.second.label, value: hook.second.value});
  log(second, `Card: "${[hook.second.label, hook.second.value].filter(Boolean).join(' ')}"`, 'whoosh');
  if (full && hook.teaser) teaser.push({frame: 0, value: hook.teaser});

  let cursor = 0;
  for (const c of reel.companies) {
    const start = at(c.start, cursor);
    cursor = start;
    if (full) countdown.push({frame: countdown.length ? start : 0, value: c.countdown});
    if (countdown.length > 1) log(start, `Countdown ticks to ${c.countdown}`, 'tick');
    if (full && c.teaser && teaser.at(-1)?.value !== c.teaser) {
      teaser.push({frame: start, value: c.teaser});
      log(start, `Teaser: "${c.teaser}"`);
    }
    log(start, 'Cards clear, face only');
    panels.push({type: 'clear', from: start, to: 0});

    for (const b of c.beats) {
      const from = at(b.cue, cursor);
      cursor = from;
      if (b.type === 'zoom') {
        zoom(from, at(b.until, from));
      } else if (b.type === 'name') {
        log(from, `Wordmark card: ${c.name}`, 'whoosh');
        const l = lines(b.lines ?? [], from);
        panels.push({type: 'name', from, to: 0, name: c.name, lines: l, chips: lines(b.chips ?? [], from)});
      } else if (b.type === 'funding') {
        const land = from + COUNT_UP * FPS;
        log(from, `Counter $0 to $${b.millions}M${b.label ? ` ("${b.label}")` : ''}`);
        log(land, `$${b.millions}M lands with a pop${b.meta ? `, "${b.meta}" appears` : ''}`, 'ding');
        panels.push({type: 'funding', from, to: 0, label: b.label, millions: b.millions, meta: b.meta, land});
      } else if (b.type === 'roles') {
        let prev = from;
        const roles = b.roles.map(({cue, salaryCue, ...role}, i): TimedRole => {
          const last = i > 0 && i === b.roles.length - 1;
          const frame = cue
            ? at(cue, from)
            : i === 0
              ? from
              : Math.round(prev + (STAGGER + (last ? PAYOFF_DELAY : 0)) * FPS);
          prev = frame;
          const salaryFrame = salaryCue ? at(salaryCue, frame) : frame;
          log(frame, `Role card: ${[role.title, role.location].filter(Boolean).join(', ')}${role.highlight ? ' (highlight pulse)' : ''}`, 'whoosh');
          if (role.salary) log(salaryFrame, `Salary reveal: ${role.salary} (highlight pulse)`, 'ding');
          return {...role, frame, salaryFrame};
        });
        panels.push({type: 'roles', from, to: 0, roles});
      } else if (b.type === 'catch') {
        log(from, `"${b.title}" card`, 'whoosh');
        panels.push({type: 'catch', from, to: 0, title: b.title, items: lines(b.items, from)});
      } else if (b.type === 'text') {
        log(from, `Box: "${b.text}"`, 'whoosh');
        panels.push({type: 'text', from, to: 0, text: b.text});
      } else if (b.type === 'stat') {
        log(from, `Box: "${[b.label, b.value].filter(Boolean).join(' ')}"`, 'ding');
        panels.push({type: 'stat', from, to: 0, label: b.label, value: b.value});
      } else {
        log(from, 'Cards clear, face only');
        panels.push({type: 'clear', from, to: 0});
      }
    }
  }

  const ctaAt = at(cta.cue, cursor);
  log(ctaAt, `CTA card: ${cta.label} ${cta.keyword}`, 'whoosh');
  const [promise] = lines(cta.promise ? [cta.promise] : [], ctaAt);
  panels.push({type: 'cta', from: ctaAt, to: 0, label: cta.label, keyword: cta.keyword, promise});
  if (full) countdown.push({frame: ctaAt, value: null});
  if (full && cta.teaser && teaser.at(-1)?.value !== cta.teaser) teaser.push({frame: ctaAt, value: cta.teaser});
  const nextAt = at(cta.next.cue, ctaAt);
  log(nextAt, `Card: "${cta.next.text}"`, 'whoosh');
  panels.push({type: 'next', from: nextAt, to: 0, text: cta.next.text});
  const loop = at(cta.loop, nextAt);
  log(loop, `Hook composition returns${full ? ' with a 108% punch-in' : ''}, then a hard cut to frame 1`);
  panels.push({type: 'hook', from: loop, to: 0, millions: hook.millions, sub: hook.sub, pop: null});
  if (full) countdown.push({frame: loop, value: reel.companies[0].countdown});

  for (const c of transcript.cuts ?? []) log(Math.round(c * FPS), 'Camera cut in the footage');

  // Each panel stays up until the next one replaces it.
  panels.forEach((p, i) => (p.to = panels[i + 1]?.from ?? duration));
  events.sort((a, b) => a.frame - b.frame);
  return {duration, panels, zooms, countdown, teaser, events};
};

/** The step that applies at `frame`. */
export const stepAt = <T>(steps: Step<T>[], frame: number): Step<T> =>
  steps.reduce((cur, s) => (s.frame <= frame ? s : cur), steps[0]);
