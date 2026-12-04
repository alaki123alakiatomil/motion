import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface AtmosphereLayerProps {
  accentHex: string;
  secondaryHex?: string;
}

const SEEDED_BOKEH = Array.from({ length: 18 }, (_, i) => {
  const x = ((i * 73 + 19) % 94) + 3;
  const y = ((i * 47 + 31) % 92) + 4;
  const size = 6 + (i % 5) * 4;
  const speed = 0.22 + (i % 4) * 0.11;
  return { x, y, size, speed, id: i };
});

/**
 * Clean, bright Light-Theme atmospheric backdrop.
 * Zero geometric shapes or grid patterns — purely organic luminous light washes,
 * kinetic diagonal light sweeps, and soft floating bokeh orbs.
 */
export const AtmosphereLayer: React.FC<AtmosphereLayerProps> = ({
  accentHex,
  secondaryHex = '#BAE6FD',
}) => {
  const frame = useCurrentFrame();

  const orb1X = interpolate(Math.sin(frame * 0.025), [-1, 1], [-10, 14]);
  const orb1Y = interpolate(Math.cos(frame * 0.02), [-1, 1], [-8, 12]);
  const sweepPos = ((frame * 1.35) % 220) - 60;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #FFFFFF 0%, #F4F9FF 52%, #EEF6FF 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic soft organic color wash orbs */}
      <div
        style={{
          position: 'absolute',
          inset: '-25%',
          background: `
            radial-gradient(circle at ${28 + orb1X}% ${20 + orb1Y}%, ${accentHex}24 0%, transparent 52%),
            radial-gradient(circle at ${76 - orb1X}% ${78 - orb1Y}%, ${secondaryHex}30 0%, transparent 56%),
            radial-gradient(circle at 50% 50%, rgba(255,255,255,0.75) 0%, transparent 65%)
          `,
        }}
      />

      {/* Dynamic diagonal light sheen sweeping smoothly across canvas */}
      <div
        style={{
          position: 'absolute',
          inset: '-30%',
          background: `linear-gradient(112deg, transparent ${sweepPos - 18}%, rgba(255,255,255,0.65) ${sweepPos}%, transparent ${sweepPos + 16}%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Soft luminous floating bokeh particles */}
      {SEEDED_BOKEH.map((p) => {
        const yPos = ((p.y - frame * p.speed * 0.14) % 100 + 100) % 100;
        const pulse = 0.14 + 0.22 * (0.5 + 0.5 * Math.sin(frame * 0.08 + p.id));
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${yPos}%`,
              width: p.size,
              height: p.size,
              borderRadius: '9999px',
              background:
                p.id % 2 === 0
                  ? `radial-gradient(circle, ${accentHex}55 0%, transparent 72%)`
                  : `radial-gradient(circle, rgba(14,165,233,0.35) 0%, transparent 72%)`,
              opacity: pulse,
              pointerEvents: 'none',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
