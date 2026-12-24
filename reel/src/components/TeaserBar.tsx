import {useCurrentFrame} from 'remotion';
import type {Step} from '../timeline';
import {stepAt} from '../timeline';
import {card, popScale, TEASER_TOP} from '../theme';

export const TeaserBar: React.FC<{steps: Step<string>[]}> = ({steps}) => {
  const frame = useCurrentFrame();
  const {value, frame: since} = stepAt(steps, frame);
  return (
    <div style={{position: 'absolute', top: TEASER_TOP, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          ...card,
          padding: '20px 36px',
          fontWeight: 800,
          fontSize: 44,
          lineHeight: 1.2,
          scale: since === 0 ? 1 : popScale(frame, since, 0.1),
        }}
      >
        {value}
      </div>
    </div>
  );
};
