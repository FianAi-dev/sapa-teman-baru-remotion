# Sapa Teman Baru — Proyek Remotion

Proyek video musik anak TK **Sapa Teman Baru** (1080×1920, 30 fps, durasi 160 detik) dengan konsep ilustrasi kartun ceria palet **kuning–biru–hijau** yang tersinkronisasi dengan audio lagu.

## Struktur Proyek

- `src/Root.tsx` — Registrasi komposisi `SapaTemanBaru` (1080×1920, 30 fps, 4800 frame).
- `src/SapaTemanBaru.tsx` — Komposisi utama dengan audio, transisi adegan Ken Burns, header judul, dan progress bar.
- `src/data/timeline.ts` — Palet warna (`#FFD93D`, `#2B9DF4`, `#4CD964`), pembagian 7 segmen adegan, dan timestamp lirik akurat mengikuti lagu.
- `src/components/BouncyLyrics.tsx` — Kartu lirik animasi bergaya karaoke.
- `src/components/FloatingDecor.tsx` — Dekorasi not balok yang berdenyut mengikuti tempo 108 BPM.
- `public/audio/sapa-teman-baru.mp3` — Audio lagu anak TK.
- `public/images/` — 4 ilustrasi kartun ceria (9:16).
- `.github/workflows/render-video.yml` — Workflow GitHub Actions untuk me-render MP4 otomatis di cloud.

## Cara Render di GitHub (GitHub Actions)

1. Buat repository baru di GitHub, lalu unggah seluruh isi folder ini ke branch `main`.
2. Buka tab **Actions** di repository GitHub kamu.
3. Workflow **Render Video Remotion** akan berjalan otomatis saat `push` ke `main`, atau klik **Run workflow** secara manual.
4. Setelah selesai (status hijau), buka hasil run tersebut dan unduh file video pada bagian **Artifacts** (`sapa-teman-baru-video`).

## Menjalankan Lokal (Opsional)

```bash
npm install
npm run dev      # Membuka pratinjau Remotion Studio
npm run render   # Render ke out/sapa-teman-baru.mp4
```
