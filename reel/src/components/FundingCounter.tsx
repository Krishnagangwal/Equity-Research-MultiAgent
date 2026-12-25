import {interpolate, useCurrentFrame} from 'remotion';
import {card, ease, MUTED, popScale, SAGE, SERIF} from '../theme';

const number: React.CSSProperties = {
  fontFamily: SERIF,
  fontWeight: 700,
  letterSpacing: '-0.03em',
  lineHeight: 1,
  fontVariantNumeric: 'lining-nums tabular-nums',
};

export const FundingCounter: React.FC<{label?: string; millions: number; meta?: string; land: number}> = ({
  label,
  millions,
  meta,
  land,
}) => {
  const frame = useCurrentFrame();
  const value = Math.round(
    interpolate(frame, [0, land], [0, millions], {extrapolateRight: 'clamp', easing: (t) => 1 - (1 - t) ** 2}),
  );
  return (
    <div style={{...card, padding: '30px 44px 34px', textAlign: 'center', translate: `0px ${ease(frame, 0, 6, 50, 0)}px`}}>
      {label ? (
        <div style={{display: 'flex', justifyContent: 'center', gap: 22, fontWeight: 600, fontSize: 40, color: MUTED}}>
          <span>{label}</span>
          {meta && frame >= land ? <span style={{color: SAGE, fontWeight: 800}}>{meta}</span> : null}
        </div>
      ) : null}
      <div style={{...number, fontSize: 208, marginTop: label ? 8 : 0, scale: popScale(frame, land, 0.1)}}>${value}M</div>
    </div>
  );
};

/** Frame 1 and the last frames share this card, so the loop is seamless. */
export const HookCard: React.FC<{millions: number; sub: string; pop: number | null}> = ({millions, sub, pop}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card, padding: '12px 40px 22px', textAlign: 'center'}}>
      <div style={{...number, fontSize: 224, scale: pop === null ? 1 : popScale(frame, pop, 0.08)}}>${millions}M</div>
      <div style={{fontWeight: 800, fontSize: 48, lineHeight: 1.1, marginTop: 0}}>{sub}</div>
    </div>
  );
};
