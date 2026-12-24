import {useCurrentFrame} from 'remotion';
import {SAGE} from '../theme';

export const ProgressBar: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 12, background: 'rgba(250,247,242,0.55)'}}>
      <div style={{height: '100%', width: `${(frame / (duration - 1)) * 100}%`, background: SAGE}} />
    </div>
  );
};
