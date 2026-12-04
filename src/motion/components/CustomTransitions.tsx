import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';

type ZoomBlurProps = {
  [key: string]: unknown;
  direction?: 'in' | 'out';
  accentColor?: string;
};

const ZoomBlurComponent: React.FC<TransitionPresentationComponentProps<ZoomBlurProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const dir = passedProps.direction ?? 'in';

  const style = useMemo<React.CSSProperties>(() => {
    if (isEntering) {
      const scale =
        dir === 'in'
          ? interpolate(presentationProgress, [0, 1], [1.32, 1])
          : interpolate(presentationProgress, [0, 1], [0.74, 1]);
      const blur = interpolate(presentationProgress, [0, 0.55, 1], [14, 3, 0]);
      const opacity = interpolate(presentationProgress, [0, 0.45, 1], [0, 0.94, 1]);
      return {
        transform: `scale(${scale})`,
        filter: `blur(${blur}px)`,
        opacity,
      };
    }

    const scale =
      dir === 'in'
        ? interpolate(presentationProgress, [0, 1], [1, 0.8])
        : interpolate(presentationProgress, [0, 1], [1, 1.26]);
    const blur = interpolate(presentationProgress, [0, 0.5, 1], [0, 4, 12]);
    const opacity = interpolate(presentationProgress, [0, 0.7, 1], [1, 0.75, 0]);
    return {
      transform: `scale(${scale})`,
      filter: `blur(${blur}px)`,
      opacity,
    };
  }, [isEntering, presentationProgress, dir]);

  const flashOpacity = isEntering
    ? interpolate(presentationProgress, [0, 0.35, 0.85, 1], [0.42, 0.2, 0, 0])
    : 0;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {flashOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 50%, #FFFFFF 0%, ${
              passedProps.accentColor ?? '#38BDF8'
            }55 48%, transparent 78%)`,
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const crossZoomBlur = (
  props: ZoomBlurProps = {}
): TransitionPresentation<ZoomBlurProps> => ({
  component: ZoomBlurComponent,
  props,
});

type WhipRotateProps = {
  [key: string]: unknown;
  axis?: 'left' | 'right';
};

const WhipRotateComponent: React.FC<TransitionPresentationComponentProps<WhipRotateProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === 'entering';
  const sign = (passedProps.axis ?? 'right') === 'right' ? 1 : -1;

  const style = useMemo<React.CSSProperties>(() => {
    const t =
      presentationProgress < 0.5
        ? 4 * Math.pow(presentationProgress, 3)
        : 1 - Math.pow(-2 * presentationProgress + 2, 3) / 2;

    if (isEntering) {
      const tx = interpolate(t, [0, 1], [100 * sign, 0]);
      const skew = interpolate(presentationProgress, [0, 0.4, 1], [14 * sign, 6 * sign, 0]);
      const scale = interpolate(t, [0, 0.5, 1], [0.9, 0.96, 1]);
      return {
        transform: `translateX(${tx}%) skewX(${skew}deg) scale(${scale})`,
      };
    }

    const tx = interpolate(t, [0, 1], [0, -100 * sign]);
    const skew = interpolate(presentationProgress, [0, 0.5, 1], [0, -11 * sign, -6 * sign]);
    const scale = interpolate(t, [0, 0.5, 1], [1, 0.93, 0.88]);
    return {
      transform: `translateX(${tx}%) skewX(${skew}deg) scale(${scale})`,
    };
  }, [isEntering, presentationProgress, sign]);

  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

export const whipSlide = (
  props: WhipRotateProps = {}
): TransitionPresentation<WhipRotateProps> => ({
  component: WhipRotateComponent,
  props,
});

type LightLeakWipeProps = {
  [key: string]: unknown;
  leakColor?: string;
};

const LightLeakWipeComponent: React.FC<
  TransitionPresentationComponentProps<LightLeakWipeProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const isEntering = presentationDirection === 'entering';
  const color = passedProps.leakColor ?? '#0EA5E9';

  if (!isEntering) {
    return (
      <AbsoluteFill
        style={{
          transform: `scale(${interpolate(presentationProgress, [0, 1], [1, 1.08])})`,
          opacity: interpolate(presentationProgress, [0, 0.8, 1], [1, 0.85, 0.15]),
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const sweep = interpolate(presentationProgress, [0, 1], [0, 100]);
  const leakAlpha = interpolate(presentationProgress, [0, 0.45, 1], [0.12, 0.55, 0]);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `inset(0 ${100 - sweep}% 0 0)`,
          transform: `scale(${interpolate(presentationProgress, [0, 1], [1.08, 1])})`,
        }}
      >
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(105deg, transparent ${Math.max(
            0,
            sweep - 26
          )}%, ${color}AA ${sweep}%, rgba(255,255,255,0.85) ${Math.min(
            100,
            sweep + 6
          )}%, transparent ${Math.min(100, sweep + 20)}%)`,
          opacity: leakAlpha,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export const lightLeakWipe = (
  props: LightLeakWipeProps = {}
): TransitionPresentation<LightLeakWipeProps> => ({
  component: LightLeakWipeComponent,
  props,
});
