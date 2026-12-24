import {useCurrentFrame} from 'remotion';
import type {TimedRole} from '../timeline';
import {card, ease, MUTED, popScale, SAGE, SERIF} from '../theme';

/** A careers-page style row. `frame` props are relative to the panel. */
export const RoleCard: React.FC<{role: TimedRole}> = ({role}) => {
  const frame = useCurrentFrame();
  const shown = frame >= role.frame;
  const pulseAt = role.salary ? role.salaryFrame : role.frame + 6;
  return (
    <div
      style={{
        ...card,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        minHeight: role.highlight ? 136 : 92,
        padding: '0 32px',
        outline: role.highlight ? `6px solid ${SAGE}` : undefined,
        outlineOffset: -6,
        visibility: shown ? 'visible' : 'hidden',
        translate: `${ease(frame, role.frame, 7, 160, 0)}px 0px`,
        opacity: ease(frame, role.frame, 4),
        scale: role.highlight ? popScale(frame, pulseAt, 0.05) : 1,
      }}
    >
      <div>
        <div style={{fontWeight: 800, fontSize: role.salary ? 37 : 46, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{role.title}</div>
        {role.location ? <div style={{fontWeight: 600, fontSize: 34, color: MUTED, marginTop: 4}}>{role.location}</div> : null}
      </div>
      {role.salary ? (
        <div
          style={{
            fontFamily: SERIF,
            fontWeight: 700,
            fontSize: 46,
            whiteSpace: 'nowrap',
            fontVariantNumeric: 'lining-nums',
            visibility: frame >= role.salaryFrame ? 'visible' : 'hidden',
          }}
        >
          {role.salary}
        </div>
      ) : null}
    </div>
  );
};
