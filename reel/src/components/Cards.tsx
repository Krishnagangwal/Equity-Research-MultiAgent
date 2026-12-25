import {useCurrentFrame} from 'remotion';
import type {TimedLine} from '../timeline';
import {card, ease, MUTED, SAGE, SERIF} from '../theme';

const enter = (frame: number, at: number): React.CSSProperties => ({
  translate: `0px ${ease(frame, at, 7, 40, 0)}px`,
  opacity: ease(frame, at, 4),
});
/** Opens up room for its content, so a card never shows an empty gap. */
const Reveal: React.FC<{at: number; height: number; children: React.ReactNode}> = ({at, height, children}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{height: ease(frame, at, 6, 0, height), opacity: ease(frame, at, 5), overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
      {children}
    </div>
  );
};
const serif: React.CSSProperties = {fontFamily: SERIF, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1};

export const WordmarkCard: React.FC<{name: string; lines: TimedLine[]; chips: TimedLine[]}> = ({name, lines, chips}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card, ...enter(frame, 0), opacity: 1, padding: '28px 40px 32px', textAlign: 'center'}}>
      <div style={{...serif, fontSize: 136}}>{name}</div>
      {lines.map((l) => (
        <Reveal key={l.text} at={l.frame} height={60}>
          <div style={{fontWeight: 600, fontSize: 42, lineHeight: 1.25}}>{l.text}</div>
        </Reveal>
      ))}
      {chips.length ? (
        <Reveal at={chips[0].frame} height={92}>
          <div style={{display: 'flex', justifyContent: 'center', gap: 16}}>
          {chips.map((c) => (
            <div
              key={c.text}
              style={{...enter(frame, c.frame), border: `4px solid ${SAGE}`, borderRadius: 16, padding: '8px 26px', fontWeight: 800, fontSize: 40}}
            >
              {c.text}
            </div>
          ))}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
};

export const StatCard: React.FC<{label?: string; value: string}> = ({label, value}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card, ...enter(frame, 0), opacity: 1, padding: '28px 40px 34px', textAlign: 'center'}}>
      {label ? <div style={{fontWeight: 800, fontSize: 46, marginBottom: 12}}>{label}</div> : null}
      <div style={{...serif, fontSize: 90, whiteSpace: 'nowrap', fontVariantNumeric: 'lining-nums'}}>{value}</div>
    </div>
  );
};

export const TextCard: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card, ...enter(frame, 0), opacity: 1, padding: '30px 44px', fontWeight: 800, fontSize: 58, lineHeight: 1.15, whiteSpace: 'nowrap'}}>
      {text}
    </div>
  );
};

export const CatchCard: React.FC<{title: string; items: TimedLine[]}> = ({title, items}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card, ...enter(frame, 0), opacity: 1, padding: '26px 44px 30px'}}>
      <div style={{...serif, fontSize: 72, marginBottom: 14}}>{title}</div>
      {items.map((l) => (
        <Reveal key={l.text} at={l.frame} height={70}>
          <div style={{fontWeight: 800, fontSize: 44, lineHeight: '70px', paddingLeft: 22, borderLeft: `8px solid ${SAGE}`}}>{l.text}</div>
        </Reveal>
      ))}
    </div>
  );
};

export const CtaCard: React.FC<{label: string; keyword: string; promise?: TimedLine}> = ({label, keyword, promise}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card, ...enter(frame, 0), opacity: 1, padding: '18px 40px 22px', textAlign: 'center'}}>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 24, whiteSpace: 'nowrap'}}>
        <span style={{fontWeight: 800, fontSize: 56}}>{label}</span>
        <span style={{...serif, fontSize: 116}}>{keyword}</span>
      </div>
      {promise ? (
        <Reveal at={promise.frame} height={60}>
          <div style={{fontWeight: 600, fontSize: 42, lineHeight: 1.25, color: MUTED}}>{promise.text}</div>
        </Reveal>
      ) : null}
    </div>
  );
};
