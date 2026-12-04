import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface KineticWordLineProps {
  text: string;
  startFrame?: number;
  staggerFrames?: number;
  className?: string;
  style?: React.CSSProperties;
  highlightWords?: string[];
  highlightColor?: string;
}

/**
 * Word-level kinetic RTL typography component.
 * Never splits connected Persian/Arabic characters across inline-block boxes,
 * keeping every ligature crisp and natural while animating each word with spring physics.
 */
export const KineticWordLine: React.FC<KineticWordLineProps> = ({
  text,
  startFrame = 0,
  staggerFrames = 4,
  className = '',
  style,
  highlightWords = [],
  highlightColor = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.trim().split(/\s+/);

  return (
    <div
      dir="rtl"
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'baseline',
        gap: '0.26em',
        textAlign: 'center',
        ...style,
      }}
    >
      {words.map((word, idx) => {
        const delay = startFrame + idx * staggerFrames;
        const progress = spring({
          frame: frame - delay,
          fps,
          config: { damping: 14, stiffness: 180, mass: 0.7 },
        });
        const translateY = interpolate(progress, [0, 1], [38, 0]);
        const scale = interpolate(progress, [0, 1], [0.84, 1]);
        const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const isHighlighted = highlightWords.some((hw) => word.includes(hw));

        return (
          <span
            key={`${idx}-${word}`}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
              color: isHighlighted ? highlightColor : undefined,
              willChange: 'transform, opacity',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
