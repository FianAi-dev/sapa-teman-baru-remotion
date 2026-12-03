import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import songAudio from './assets/audio/sapa-teman-baru.mp3';
import { BouncyLyrics } from './components/BouncyLyrics';
import { FloatingDecor } from './components/FloatingDecor';
import { PALETTE, SCENES, TOTAL_FRAMES } from './data/timeline';

export type SapaTemanBaruProps = {
  title: string;
  subtitle: string;
};

export const SapaTemanBaru: React.FC<SapaTemanBaruProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const fadeOut = interpolate(
    frame,
    [TOTAL_FRAMES - 30, TOTAL_FRAMES],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.blueSoft }}>
      {/* Audio utama lagu anak TK */}
      <Audio src={songAudio} />

      {/* Lapisan ilustrasi kartun dengan transisi halus & gerakan Ken Burns */}
      {SCENES.map((scene) => {
        const startFrame = Math.round(scene.startSec * fps);
        const endFrame = Math.round(scene.endSec * fps);
        const fadeFrames = 18;

        const opacity = interpolate(
          frame,
          [startFrame, startFrame + fadeFrames, endFrame - fadeFrames, endFrame],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        if (opacity <= 0.01) {
          return null;
        }

        const scale = interpolate(
          frame,
          [startFrame, endFrame],
          scene.zoomDirection === 'in' ? [1.0, 1.1] : [1.1, 1.0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        return (
          <AbsoluteFill key={scene.id} style={{ opacity }}>
            <Img
              src={scene.image}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${scale})`,
              }}
            />
          </AbsoluteFill>
        );
      })}

      {/* Gradasi lembut di atas dan bawah agar teks tetap kontras */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,53,91,0.48) 0%, rgba(18,53,91,0.0) 26%, rgba(18,53,91,0.0) 62%, rgba(18,53,91,0.58) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Dekorasi not balok & bintang berdenyut mengikuti 108 BPM */}
      <FloatingDecor />

      {/* Header judul di area aman atas (turun 120px) */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-40, 0])}px)`,
          opacity: Math.min(headerSpring, fadeOut),
        }}
      >
        <div
          style={{
            backgroundColor: PALETTE.yellow,
            color: PALETTE.blueDark,
            fontSize: 54,
            fontWeight: 900,
            padding: '16px 42px',
            borderRadius: 999,
            border: `6px solid ${PALETTE.white}`,
            boxShadow: '0 10px 28px rgba(18, 53, 91, 0.3)',
            fontFamily: "'Nunito', 'Trebuchet MS', sans-serif",
            textAlign: 'center',
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 14,
            backgroundColor: PALETTE.green,
            color: PALETTE.white,
            fontSize: 28,
            fontWeight: 800,
            padding: '8px 26px',
            borderRadius: 999,
            border: `4px solid ${PALETTE.white}`,
            boxShadow: '0 6px 16px rgba(18, 53, 91, 0.25)',
            fontFamily: "'Nunito', 'Trebuchet MS', sans-serif",
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Lirik animasi sinkron dengan musik */}
      <BouncyLyrics />

      {/* Progress bar ceria di bagian bawah aman */}
      <div
        style={{
          position: 'absolute',
          left: 90,
          right: 90,
          bottom: 160,
          height: 16,
          backgroundColor: 'rgba(255, 255, 255, 0.45)',
          borderRadius: 999,
          overflow: 'hidden',
          border: `3px solid ${PALETTE.white}`,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(frame / TOTAL_FRAMES) * 100}%`,
            background: `linear-gradient(90deg, ${PALETTE.yellow}, ${PALETTE.green}, ${PALETTE.blue})`,
            borderRadius: 999,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
