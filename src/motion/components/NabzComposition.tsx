import React from 'react';
import { linearTiming, springTiming, TransitionSeries } from '@remotion/transitions';
import { iris } from '@remotion/transitions/iris';
import { pushCut } from '@remotion/transitions';
import { Audio, Sequence, useVideoConfig } from 'remotion';
import { CAMPAIGN_SCENES, TRANSITION_FRAMES } from '../campaignTimeline';
import { crossZoomBlur, lightLeakWipe, whipSlide } from './CustomTransitions';
import {
  SceneBeat4,
  SceneBeat5,
  SceneBeat9,
  SceneBeats10To11,
  SceneBeats12To14,
  SceneBeats1To3,
  SceneBeats6To7,
  SceneFinale,
  SceneIntro,
  SceneSarmashgh3,
} from './MotionScenes';

export interface NabzCompositionProps {
  aspectRatio: '9:16' | '16:9';
  isMuted?: boolean;
  useBuiltInVoice?: boolean;
}

export const NabzComposition: React.FC<NabzCompositionProps> = ({
  isMuted = false,
  useBuiltInVoice = true,
}) => {
  const { width, height } = useVideoConfig();

  const renderSceneById = (id: string) => {
    switch (id) {
      case 'intro':
        return <SceneIntro />;
      case 'beats-1-3':
        return <SceneBeats1To3 />;
      case 'beat-4':
        return <SceneBeat4 />;
      case 'beat-5':
        return <SceneBeat5 />;
      case 'beats-6-7':
        return <SceneBeats6To7 />;
      case 'sarmashgh-3':
        return <SceneSarmashgh3 />;
      case 'beat-9':
        return <SceneBeat9 />;
      case 'beats-10-11':
        return <SceneBeats10To11 />;
      case 'beats-12-14':
        return <SceneBeats12To14 />;
      case 'finale':
        return <SceneFinale />;
      default:
        return <SceneIntro />;
    }
  };

  const renderTransition = (idx: number, accentHex: string) => {
    switch (idx) {
      case 0:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={crossZoomBlur({ direction: 'in', accentColor: accentHex })}
            timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 16 } })}
          />
        );
      case 1:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={whipSlide({ axis: 'left' })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
        );
      case 2:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={lightLeakWipe({ leakColor: '#F59E0B' })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
        );
      case 3:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={pushCut({ flashColor: '#FFFFFF', flashOpacity: 0.45 })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
        );
      case 4:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={iris({ width, height })}
            timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 16 } })}
          />
        );
      case 5:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={crossZoomBlur({ direction: 'out', accentColor: '#0284C7' })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
        );
      case 6:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={whipSlide({ axis: 'right' })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
        );
      case 7:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={lightLeakWipe({ leakColor: '#EA580C' })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
        );
      default:
        return (
          <TransitionSeries.Transition
            key={`tr-${idx}`}
            presentation={crossZoomBlur({ direction: 'in', accentColor: '#0284C7' })}
            timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 14 } })}
          />
        );
    }
  };

  return (
    <TransitionSeries>
      {CAMPAIGN_SCENES.map((scene, idx) => (
        <React.Fragment key={scene.id}>
          <TransitionSeries.Sequence durationInFrames={scene.durationInFrames}>
            {useBuiltInVoice && scene.voiceAudioSrc && (
              <Sequence from={idx === 0 ? 2 : 5}>
                <Audio src={scene.voiceAudioSrc} volume={isMuted ? 0 : 1} />
              </Sequence>
            )}
            {renderSceneById(scene.id)}
          </TransitionSeries.Sequence>
          {idx < CAMPAIGN_SCENES.length - 1 && renderTransition(idx, scene.accentHex)}
        </React.Fragment>
      ))}
    </TransitionSeries>
  );
};
