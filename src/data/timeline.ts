import scene1Img from '../assets/images/scene-1-pagi.jpg';
import scene2Img from '../assets/images/scene-2-sapa.jpg';
import scene3Img from '../assets/images/scene-3-belajar.jpg';
import scene4Img from '../assets/images/scene-4-bermain.jpg';

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 160;
export const TOTAL_FRAMES = TOTAL_DURATION_SEC * VIDEO_FPS; // 4800 frames
export const SONG_BPM = 108;

export const PALETTE = {
  yellow: '#FFD93D',
  yellowSoft: '#FFF7CC',
  blue: '#2B9DF4',
  blueDark: '#12355B',
  blueSoft: '#E3F4FF',
  green: '#4CD964',
  greenDark: '#1E6F3A',
  greenSoft: '#E5FCEB',
  white: '#FFFFFF',
};

export type SceneItem = {
  id: string;
  image: string;
  startSec: number;
  endSec: number;
  label: string;
  accentColor: string;
  zoomDirection: 'in' | 'out';
};

export const SCENES: SceneItem[] = [
  {
    id: 'intro-pagi',
    image: scene1Img,
    startSec: 0,
    endSec: 35.55,
    label: 'Pagi Ceria di Sekolah',
    accentColor: PALETTE.yellow,
    zoomDirection: 'in',
  },
  {
    id: 'sapa-teman',
    image: scene2Img,
    startSec: 35.55,
    endSec: 53.3,
    label: 'Sapa Teman Baru',
    accentColor: PALETTE.blue,
    zoomDirection: 'out',
  },
  {
    id: 'belajar-bersama',
    image: scene3Img,
    startSec: 53.3,
    endSec: 71.1,
    label: 'Belajar & Tertawa',
    accentColor: PALETTE.green,
    zoomDirection: 'in',
  },
  {
    id: 'bermain-setia',
    image: scene4Img,
    startSec: 71.1,
    endSec: 106.7,
    label: 'Teman Baik & Setia',
    accentColor: PALETTE.yellow,
    zoomDirection: 'out',
  },
  {
    id: 'reff2-belajar',
    image: scene3Img,
    startSec: 106.7,
    endSec: 124.45,
    label: 'Belajar Bersama Lagi!',
    accentColor: PALETTE.blue,
    zoomDirection: 'in',
  },
  {
    id: 'reff2-bermain',
    image: scene4Img,
    startSec: 124.45,
    endSec: 142.2,
    label: 'Sekolahku Menyenangkan',
    accentColor: PALETTE.green,
    zoomDirection: 'out',
  },
  {
    id: 'outro-pagi',
    image: scene1Img,
    startSec: 142.2,
    endSec: 160,
    label: 'Sampai Jumpa Besok!',
    accentColor: PALETTE.yellow,
    zoomDirection: 'in',
  },
];

export type LyricCue = {
  startSec: number;
  endSec: number;
  lines: string[];
  badge?: string;
  isInstrumental?: boolean;
};

export const LYRIC_CUES: LyricCue[] = [
  {
    startSec: 0,
    endSec: 17.8,
    lines: ['Ayo Bernyanyi Bersama!', 'Tema: Persahabatan & Sopan Santun'],
    badge: '🎵 Intro Ceria',
    isInstrumental: true,
  },
  {
    startSec: 17.8,
    endSec: 26.68,
    lines: ['Pagi-pagi aku datang ke sekolah', 'Senyum ramah di wajahku'],
    badge: '🌞 Bait 1',
  },
  {
    startSec: 26.68,
    endSec: 35.55,
    lines: ['Pagi-pagi aku datang ke sekolah', 'Senyum ramah di wajahku', 'Halo! Apa kabar? Sapa teman baru'],
    badge: '😊 Sapa Ramah',
  },
  {
    startSec: 35.55,
    endSec: 44.43,
    lines: ['Senyum ramah di wajahku', 'Halo! Apa kabar? Sapa teman baru', 'Mari bermain bersama'],
    badge: '🤝 Teman Baru',
  },
  {
    startSec: 44.43,
    endSec: 53.3,
    lines: ['Halo! Apa kabar? Sapa teman baru', 'Mari bermain bersama'],
    badge: '🎈 Bermain',
  },
  {
    startSec: 53.3,
    endSec: 62.2,
    lines: ['Bersama-sama kita belajar', 'Bersama-sama kita tertawa'],
    badge: '✏️ Reff',
  },
  {
    startSec: 62.2,
    endSec: 71.1,
    lines: ['Bersama-sama kita belajar', 'Bersama-sama kita tertawa', 'Teman baik, teman setia'],
    badge: '💛 Persahabatan',
  },
  {
    startSec: 71.1,
    endSec: 88.9,
    lines: ['Teman baik, teman setia', 'Sekolahku menyenangkan!'],
    badge: '🏫 Sekolahku',
  },
  {
    startSec: 88.9,
    endSec: 106.7,
    lines: ['♪ Ayo Tepuk Tangan & Bergoyang! ♪', 'Persahabatan itu indah'],
    badge: '🎶 Jeda Musik',
    isInstrumental: true,
  },
  {
    startSec: 106.7,
    endSec: 115.58,
    lines: ['Bersama-sama kita belajar', 'Bersama-sama kita tertawa'],
    badge: '✏️ Reff Lagi!',
  },
  {
    startSec: 115.58,
    endSec: 124.45,
    lines: ['Teman baik, teman setia', 'Sekolahku menyenangkan!'],
    badge: '🌟 Ceria',
  },
  {
    startSec: 124.45,
    endSec: 142.2,
    lines: ['Teman baik, teman setia', 'Sekolahku menyenangkan!'],
    badge: '🎉 Bersama-sama',
  },
  {
    startSec: 142.2,
    endSec: 160.0,
    lines: ['Sekolahku menyenangkan!', 'Terima kasih sudah bernyanyi bersama 💛'],
    badge: '🌈 Penutup',
    isInstrumental: true,
  },
];
