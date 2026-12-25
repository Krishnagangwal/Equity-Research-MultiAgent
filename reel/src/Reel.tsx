import {Audio, Video} from '@remotion/media';
import {useMemo} from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CatchCard, CtaCard, StatCard, TextCard, WordmarkCard} from './components/Cards';
import {Countdown} from './components/Countdown';
import {FundingCounter, HookCard} from './components/FundingCounter';
import {KaraokeCaptions, PlainCaptions} from './components/KaraokeCaptions';
import {ProgressBar} from './components/ProgressBar';
import {RoleCard} from './components/RoleCard';
import {TeaserBar} from './components/TeaserBar';
import {CARD_W, DESIGN_H, DESIGN_W, ease, LAYOUT} from './theme';
import type {Panel, Sfx} from './timeline';
import {buildTimeline} from './timeline';
import type {Reel as ReelData, Transcript} from './types';

const SFX_VOLUME: Record<Sfx, number> = {whoosh: 0.1, ding: 0.14, tick: 0.3};

const PanelView: React.FC<{panel: Panel}> = ({panel}) => {
  // Children read frames relative to the panel's Sequence.
  const rel = <T extends {frame: number}>(items: T[]) => items.map((i) => ({...i, frame: i.frame - panel.from}));
  switch (panel.type) {
    case 'hook':
      return <HookCard {...panel} />;
    case 'stat':
      return <StatCard {...panel} />;
    case 'name':
      return <WordmarkCard name={panel.name} lines={rel(panel.lines)} chips={rel(panel.chips)} />;
    case 'funding':
      return <FundingCounter {...panel} land={panel.land - panel.from} />;
    case 'roles':
      return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          {rel(panel.roles).map((r) => (
            <RoleCard key={r.title} role={{...r, salaryFrame: r.salaryFrame - panel.from}} />
          ))}
        </div>
      );
    case 'catch':
      return <CatchCard title={panel.title} items={rel(panel.items)} />;
    case 'cta':
      return <CtaCard {...panel} promise={panel.promise ? rel([panel.promise])[0] : undefined} />;
    case 'text':
      return <TextCard text={panel.text} />;
    case 'next':
      return <StatCard value={panel.text} />;
    case 'clear':
      return null;
  }
};

export const Reel: React.FC<{reel: ReelData; transcript: Transcript}> = ({reel, transcript}) => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();
  const timeline = useMemo(() => buildTimeline(reel, transcript), [reel, transcript]);
  const zoom = timeline.zooms.reduce(
    (s, z) => s + ease(frame, z.from, 5, 0, 0.08) - ease(frame, z.to, 5, 0, 0.08),
    1,
  );
  // The speaker leans in at the end. In the full layout, punching in from the bottom edge lifts the chin clear of the closing hook card.
  const full = reel.layout === 'full';
  const {cardBottom, captionCenter} = LAYOUT[reel.layout];
  const closing = full ? timeline.panels.at(-1)!.from : Infinity;
  return (
    <AbsoluteFill style={{background: 'black'}}>
      <Video
        muted
        src={staticFile(`${reel.id}.mp4`)}
        style={{width: '100%', height: '100%', scale: frame >= closing ? 1.08 : zoom, transformOrigin: frame >= closing ? '50% 100%' : '50% 30%'}}
      />
      <Audio src={staticFile(`${reel.id}.wav`)} />
      {timeline.events.map((e, i) =>
        e.sfx ? (
          <Sequence key={i} name={e.sfx} from={e.frame} durationInFrames={12} layout="none">
            <Audio src={staticFile(`sfx/${e.sfx}.wav`)} volume={SFX_VOLUME[e.sfx]} />
          </Sequence>
        ) : null,
      )}
      <div
        style={{
          position: 'absolute',
          width: DESIGN_W,
          height: DESIGN_H,
          transformOrigin: '0 0',
          scale: width / DESIGN_W,
        }}
      >
        {timeline.panels.map((panel) =>
          panel.type === 'clear' ? null : (
            <Sequence key={panel.from} name={panel.type} from={panel.from} durationInFrames={panel.to - panel.from} layout="none">
              <div
                style={{
                  position: 'absolute',
                  left: (DESIGN_W - CARD_W) / 2,
                  width: CARD_W,
                  bottom: DESIGN_H - cardBottom,
                  // One small box in minimal, so it hugs its text.
                  ...(full ? {} : {display: 'flex', justifyContent: 'center'}),
                }}
              >
                <PanelView panel={panel} />
              </div>
            </Sequence>
          ),
        )}
        {timeline.countdown.length ? <Countdown steps={timeline.countdown} /> : null}
        {full ? (
          <KaraokeCaptions words={transcript.words} keywords={reel.keywords} center={captionCenter} />
        ) : (
          <PlainCaptions words={transcript.words} center={captionCenter} />
        )}
        {timeline.teaser.length ? <TeaserBar steps={timeline.teaser} /> : null}
        <ProgressBar duration={timeline.duration} />
      </div>
    </AbsoluteFill>
  );
};
