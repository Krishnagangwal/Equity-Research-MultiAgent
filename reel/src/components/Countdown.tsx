import {useCurrentFrame} from 'remotion';
import type {Step} from '../timeline';
import {stepAt} from '../timeline';
import {card, popScale, SERIF} from '../theme';

export const Countdown: React.FC<{steps: Step<number | null>[]}> = ({steps}) => {
  const frame = useCurrentFrame();
  const {value, frame: since} = stepAt(steps, frame);
  if (value === null) return null;
  return (
    <div
      style={{
        ...card,
        position: 'absolute',
        top: 240,
        right: 56,
        width: 116,
        height: 116,
        display: 'grid',
        placeItems: 'center',
        fontFamily: SERIF,
        fontWeight: 700,
        fontSize: 84,
        lineHeight: 1,
        fontVariantNumeric: 'lining-nums',
        scale: since === 0 ? 1 : popScale(frame, since, 0.22),
      }}
    >
      {value}
    </div>
  );
};
