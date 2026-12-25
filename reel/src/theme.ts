import {loadFont} from '@remotion/fonts';
import type {CSSProperties} from 'react';
import {Easing, interpolate, staticFile} from 'remotion';

loadFont({family: 'Inter', url: staticFile('fonts/inter-latin-600-normal.woff2'), weight: '600'});
loadFont({family: 'Inter', url: staticFile('fonts/inter-latin-800-normal.woff2'), weight: '800'});
loadFont({family: 'Fraunces', url: staticFile('fonts/fraunces-latin-wght-normal.woff2'), weight: '100 900'});
loadFont({family: 'Instrument Sans', url: staticFile('fonts/instrument-sans-latin-wght-normal.woff2'), weight: '400 700'});

export const CREAM = '#FAF7F2';
export const INK = '#111111';
export const SAGE = '#7A8B6F';
export const MUTED = '#55584F';
export const YELLOW = '#FFD83D';
export const SANS = 'Inter, "Noto Color Emoji", sans-serif';
export const SERIF = 'Fraunces, serif';

/** Layout is authored in 1080x1920 units and scaled 2x to 4K. */
export const DESIGN_W = 1080;
export const DESIGN_H = 1920;
export const CARD_W = 840;
/** Everything sits above the bottom 18%. Without a teaser bar, minimal can sit lower and further from the face. */
export const LAYOUT = {
  full: {cardBottom: 1262, captionCenter: 1356},
  minimal: {cardBottom: 1376, captionCenter: 1484},
} as const;
export const TEASER_TOP = 1450;

export const card: CSSProperties = {
  background: CREAM,
  color: INK,
  borderRadius: 16,
  boxShadow: '0 10px 32px rgba(0,0,0,0.22)',
  fontFamily: SANS,
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = (frame: number, from: number, frames: number, a = 0, b = 1) =>
  interpolate(frame, [from, from + frames], [a, b], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
/** 1 -> 1+amount -> 1 over 10 frames. */
export const popScale = (frame: number, at: number, amount: number) =>
  interpolate(frame, [at, at + 3, at + 10], [1, 1 + amount, 1], clamp);
