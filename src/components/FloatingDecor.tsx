import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { PALETTE, SONG_BPM } from '../data/timeline';

const NOTES = [
  { char: '♪', x: 110, y: 340, color: PALETTE.yellow, phase: 0 },
  { char: '♫', x: 930, y: 400, color: PALETTE.blue, phase: 1.5 },
  { char: '★', x: 150, y: 1240, color: PALETTE.green, phase: 2.3 },
  { char: '♪', x: 910, y: 1200, color: PALETTE.yellow, phase: 0.8 },
];

export const FloatingDecor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatsPerSec = SONG_BPM / 60;
  const beatAngle = (frame / fps) * beatsPerSec * Math.PI * 2;
  const beatPulse = 1 + Math.sin(beatAngle) * 0.06;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {NOTES.map((item, idx) => {
        const floatY = Math.sin((frame / fps) * 2 + item.phase) * 16;
        const rotate = Math.sin((frame / fps) * 1.5 + item.phase) * 10;
        const opacity = interpolate(
          Math.sin((frame / fps) * 1.8 + item.phase),
          [-1, 1],
          [0.65, 1]
        );

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: item.x,
              top: item.y + floatY,
              fontSize: 54,
              fontWeight: 900,
              color: item.color,
              textShadow: '0 4px 12px rgba(18, 53, 91, 0.35)',
              transform: `scale(${beatPulse}) rotate(${rotate}deg)`,
              opacity,
              fontFamily: "'Nunito', 'Trebuchet MS', sans-serif",
            }}
          >
            {item.char}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
