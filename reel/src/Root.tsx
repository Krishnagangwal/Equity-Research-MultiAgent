import {Composition} from 'remotion';
import {part1} from './data/part1';
import words1 from './data/part1.words.json';
import {part1b} from './data/part1b';
import words1b from './data/part1b.words.json';
import {Reel} from './Reel';
import {FPS} from './timeline';

export const Root: React.FC = () => (
  <>
    <Composition
      id="Part1"
      component={Reel}
      width={2160}
      height={3840}
      fps={FPS}
      durationInFrames={words1.durationInFrames}
      defaultProps={{reel: part1, transcript: words1}}
    />
    <Composition
      id="Part1b"
      component={Reel}
      width={2160}
      height={3840}
      fps={FPS}
      durationInFrames={words1b.durationInFrames}
      defaultProps={{reel: part1b, transcript: words1b}}
    />
  </>
);
