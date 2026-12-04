import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { toPersianDigits } from '../campaignTimeline';

interface AnimatedProgressRingProps {
  targetPercent: number;
  size: number;
  strokeWidth?: number;
  accentColor: string;
  label: string;
  startFrame?: number;
}

export const AnimatedProgressRing: React.FC<AnimatedProgressRingProps> = ({
  targetPercent,
  size,
  strokeWidth = 14,
  accentColor,
  label,
  startFrame = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 12, stiffness: 135, mass: 0.8 },
  });

  const sweepProgress = interpolate(frame - startFrame, [0, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const easedSweep = 1 - Math.pow(1 - sweepProgress, 3);
  const currentPercent = Math.round(targetPercent * easedSweep);

  const pulseHalo = targetPercent === 100 && currentPercent === 100
    ? 1 + 0.04 * Math.sin((frame - startFrame) * 0.22)
    : 1;

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - currentPercent / 100);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        transform: `scale(${interpolate(entrance, [0, 1], [0.72, 1]) * pulseHalo})`,
        opacity: interpolate(entrance, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
      }}
    >
      <div
        style={{
          position: 'relative',
          width: size,
          height: size,
          borderRadius: '9999px',
          backgroundColor: 'rgba(255,255,255,0.92)',
          boxShadow: `0 12px 30px ${accentColor}26`,
        }}
      >
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(15,23,42,0.09)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        <div
          dir="rtl"
          className="font-display-fa tabular-nums"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: size * 0.27,
            color: '#0F172A',
            fontWeight: 800,
          }}
        >
          {toPersianDigits(currentPercent)}٪
        </div>
      </div>
      <div
        dir="rtl"
        style={{
          fontSize: Math.max(18, size * 0.14),
          fontWeight: 800,
          color: '#1E293B',
          textAlign: 'center',
        }}
      >
        {label}
      </div>
    </div>
  );
};
