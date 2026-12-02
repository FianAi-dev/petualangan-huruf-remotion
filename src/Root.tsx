import React from 'react';
import { Composition } from 'remotion';
import { PetualanganHuruf } from './PetualanganHuruf';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PetualanganHuruf"
      component={PetualanganHuruf}
      durationInFrames={2700} // 90 detik @ 30fps
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
