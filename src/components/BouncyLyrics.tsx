import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { LYRIC_CUES, PALETTE } from '../data/timeline';

export const BouncyLyrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeCue = LYRIC_CUES.find(
    (cue) => currentSec >= cue.startSec && currentSec < cue.endSec
  );

  if (!activeCue) {
    return null;
  }

  const cueStartFrame = Math.round(activeCue.startSec * fps);
  const cueEndFrame = Math.round(activeCue.endSec * fps);
  const localFrame = frame - cueStartFrame;

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 140, mass: 0.8 },
  });

  const exitOpacity = interpolate(
    frame,
    [cueEndFrame - 10, cueEndFrame],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: 240,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity: Math.min(enterSpring, exitOpacity),
      }}
    >
      {activeCue.badge && (
        <div
          style={{
            backgroundColor: activeCue.isInstrumental ? PALETTE.green : PALETTE.yellow,
            color: activeCue.isInstrumental ? PALETTE.white : PALETTE.blueDark,
            fontSize: 28,
            fontWeight: 800,
            padding: '10px 26px',
            borderRadius: 999,
            marginBottom: -18,
            zIndex: 2,
            border: `4px solid ${PALETTE.white}`,
            boxShadow: '0 6px 18px rgba(18, 53, 91, 0.25)',
            fontFamily: "'Nunito', 'Trebuchet MS', sans-serif",
          }}
        >
          {activeCue.badge}
        </div>
      )}

      <div
        style={{
          width: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          borderRadius: 36,
          padding: '42px 36px 34px',
          border: `6px solid ${PALETTE.blue}`,
          boxShadow: '0 16px 40px rgba(18, 53, 91, 0.28)',
          textAlign: 'center',
        }}
      >
        {activeCue.lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontSize: activeCue.lines.length >= 3 ? 40 : 46,
              lineHeight: 1.32,
              fontWeight: 900,
              color: i === activeCue.lines.length - 1 && !activeCue.isInstrumental
                ? PALETTE.blue
                : PALETTE.blueDark,
              marginBottom: i < activeCue.lines.length - 1 ? 10 : 0,
              fontFamily: "'Nunito', 'Trebuchet MS', sans-serif",
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};
