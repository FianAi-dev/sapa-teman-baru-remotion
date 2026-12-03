import React from 'react';
import { Composition } from 'remotion';
import { SapaTemanBaru, SapaTemanBaruProps } from './SapaTemanBaru';
import { TOTAL_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from './data/timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SapaTemanBaru"
      component={SapaTemanBaru}
      durationInFrames={TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      defaultProps={{
        title: 'Sapa Teman Baru',
        subtitle: 'Lagu Anak TK • Persahabatan & Sopan Santun',
      } satisfies SapaTemanBaruProps}
    />
  );
};
