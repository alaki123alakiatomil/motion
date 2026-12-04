import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ecgWaveformY } from '../campaignTimeline';

interface EcgPulseSvgProps {
  width: number;
  height: number;
  color?: string;
  cycles?: number;
  speed?: number;
  glow?: boolean;
}

export const EcgPulseSvg: React.FC<EcgPulseSvgProps> = ({
  width,
  height,
  color = '#38BDF8',
  cycles = 2.5,
  speed = 0.018,
  glow = true,
}) => {
  const frame = useCurrentFrame();
  const phaseOffset = frame * speed;

  const samples = 140;
  const midY = height * 0.55;
  const amp = height * 0.42;

  const points: string[] = [];
  let headX = 0;
  let headY = midY;

  const reveal = interpolate(frame, [0, 26], [0.38, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeCount = Math.max(2, Math.floor(samples * reveal));

  for (let i = 0; i <= activeCount; i++) {
    const u = i / samples;
    const x = u * width;
    const y = midY - ecgWaveformY(u * cycles - phaseOffset) * amp;
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    if (i === activeCount) {
      headX = x;
      headY = y;
    }
  }

  const pathData = points.join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={`ecgGrad-${color.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0.1" />
          <stop offset="50%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
      </defs>
      {glow && (
        <path
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth={8}
          strokeOpacity={0.22}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <path
        d={pathData}
        fill="none"
        stroke={`url(#ecgGrad-${color.replace('#', '')})`}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={headX} cy={headY} r={5.5} fill="#FFFFFF" />
      <circle cx={headX} cy={headY} r={13} fill={color} fillOpacity={0.32} />
    </svg>
  );
};
