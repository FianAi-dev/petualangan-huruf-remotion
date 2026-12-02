import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface HurufItem {
  huruf: string;
  kata: string;
  warna: string;
  startSec: number;
  durationSec: number;
}

const DAFTAR_HURUF: HurufItem[] = [
  { huruf: 'A', kata: 'Ayo kita mulai', warna: '#FF595E', startSec: 12.5, durationSec: 3.3 },
  { huruf: 'B', kata: 'Belajar bersama ceria', warna: '#FF924C', startSec: 15.8, durationSec: 3.3 },
  { huruf: 'C', kata: 'Coba tebak ini', warna: '#FFCA3A', startSec: 19.1, durationSec: 3.4 },
  { huruf: 'D', kata: 'Duduk yang manis', warna: '#8AC926', startSec: 22.5, durationSec: 3.5 },
  { huruf: 'A - G', kata: 'A B C D E F G', warna: '#1982C4', startSec: 26.0, durationSec: 3.5 },
  { huruf: 'H - M', kata: 'H I J K L M', warna: '#6A4C93', startSec: 29.5, durationSec: 3.5 },
  { huruf: 'E', kata: 'Ekor gajah lucu', warna: '#FF595E', startSec: 46.0, durationSec: 3.3 },
  { huruf: 'F', kata: 'Foto bersama seru', warna: '#FF924C', startSec: 49.3, durationSec: 3.4 },
  { huruf: 'G', kata: 'Gigi putih bersih', warna: '#8AC926', startSec: 52.7, durationSec: 4.5 },
  { huruf: 'I', kata: 'Ikan berenang lari', warna: '#1982C4', startSec: 59.5, durationSec: 3.3 },
  { huruf: 'J', kata: 'Jari menunjuk ke sini', warna: '#6A4C93', startSec: 62.8, durationSec: 3.4 },
  { huruf: 'K', kata: 'Kaki melangkah pasti', warna: '#FF595E', startSec: 66.2, durationSec: 3.3 },
  { huruf: 'L', kata: 'Lampu bersinar terang', warna: '#FFCA3A', startSec: 69.5, durationSec: 4.5 },
  { huruf: 'M', kata: 'Matahari bersinar sayang', warna: '#FF924C', startSec: 75.5, durationSec: 4.5 },
];

export const PetualanganHuruf: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const bgScale = interpolate(
    Math.sin(frame / 25),
    [-1, 1],
    [1.02, 1.07]
  );

  const aktifItem = DAFTAR_HURUF.find(
    (item) =>
      currentTime >= item.startSec &&
      currentTime < item.startSec + item.durationSec
  );

  const introOpacity = interpolate(currentTime, [0, 1, 10, 11.5], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#87CEEB', overflow: 'hidden' }}>
      <Audio src={staticFile('petualangan_huruf_ceria.mp3')} />

      <AbsoluteFill
        style={{
          transform: `scale(${bgScale})`,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Img
          src={staticFile('bg-karakter.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {introOpacity > 0 && (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: 180,
            opacity: introOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              padding: '32px 48px',
              borderRadius: 40,
              border: '8px solid #FFCA3A',
              boxShadow: '0 14px 30px rgba(0,0,0,0.2)',
              textAlign: 'center',
              maxWidth: '85%',
            }}
          >
            <h1
              style={{
                fontFamily: 'sans-serif',
                fontSize: 64,
                fontWeight: 900,
                color: '#FF595E',
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              Petualangan Huruf Ceria!
            </h1>
          </div>
        </AbsoluteFill>
      )}

      {aktifItem && (
        <KartuHuruf
          key={aktifItem.huruf + aktifItem.startSec}
          item={aktifItem}
          frame={frame}
          fps={fps}
        />
      )}
    </AbsoluteFill>
  );
};

const KartuHuruf: React.FC<{
  item: HurufItem;
  frame: number;
  fps: number;
}> = ({ item, frame, fps }) => {
  const startFrame = item.startSec * fps;
  const localFrame = Math.max(0, frame - startFrame);

  const scale = spring({
    frame: localFrame,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 150,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderRadius: 48,
          padding: '28px 56px',
          border: `10px solid ${item.warna}`,
          boxShadow: '0 16px 35px rgba(0, 0, 0, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minWidth: 420,
        }}
      >
        <span
          style={{
            fontFamily: 'sans-serif',
            fontSize: 150,
            fontWeight: 900,
            color: item.warna,
            lineHeight: 1,
            textShadow: '4px 4px 0px rgba(0,0,0,0.1)',
          }}
        >
          {item.huruf}
        </span>
        <span
          style={{
            fontFamily: 'sans-serif',
            fontSize: 44,
            fontWeight: 800,
            color: '#2B2D42',
            marginTop: 12,
            textAlign: 'center',
          }}
        >
          {item.kata}
        </span>
      </div>
    </AbsoluteFill>
  );
};
