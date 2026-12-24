import {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import type {Word} from '../types';
import {FPS} from '../timeline';
import {CAPTION_CENTER, ease, SANS, YELLOW} from '../theme';

const MAX_WORDS = 3;
const MAX_CHARS = 18;
const plain = (s: string) => s.replace(/[.,]+$/, '');

/** Up to three words; a comma, a full stop or a wide line starts a new group. */
export const groupWords = (words: Word[]): Word[][] => {
  const groups: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    const wide = [...cur, w].map((x) => plain(x.text)).join(' ').length > MAX_CHARS;
    if (cur.length && (cur.length === MAX_WORDS || wide)) {
      groups.push(cur);
      cur = [];
    }
    cur.push(w);
    if (/[.,]$/.test(w.text)) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);
  return groups;
};

export const KaraokeCaptions: React.FC<{words: Word[]; keywords: string[]}> = ({words, keywords}) => {
  const t = (useCurrentFrame() + 0.5) / FPS;
  const groups = useMemo(() => groupWords(words), [words]);
  const group = groups.findLast((g) => g[0].start <= t) ?? groups[0];
  const active = group.findLastIndex((w) => w.start <= t);
  return (
    <div
      style={{
        position: 'absolute',
        top: CAPTION_CENTER - 60,
        left: 0,
        right: 0,
        height: 120,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: 80,
        letterSpacing: '-0.02em',
      }}
    >
      {group.map((w, i) => {
        const on = i === Math.max(0, active);
        const key = keywords.includes(plain(w.text));
        return (
          <span
            key={w.start}
            style={{
              margin: on && key ? '0 34px' : '0 11px',
              color: on ? YELLOW : 'white',
              WebkitTextStroke: '14px black',
              paintOrder: 'stroke fill',
              textShadow: '0 4px 14px rgba(0,0,0,0.45)',
              scale: on && key ? ease(t * FPS, w.start * FPS, 4, 1, 1.2) : 1,
            }}
          >
            {plain(w.text)}
          </span>
        );
      })}
    </div>
  );
};
