# BITA — Belajar Informatika & Teknologi

Game edukasi mobile. Stack: **React + Vite + Capacitor** (APK Android).
Dikembangkan oleh Pendidikan Teknologi Informasi — Universitas Nurul Huda.

Isi paket ini: bagian **Irma** (splash, beranda, navigasi, halaman kode room, halaman Latihan/Peringkat/Profil).

## Menjalankan
```bash
npm install
npm run dev        # buka alamat yang tampil (mode HP: DevTools > toggle device)
npm run build      # hasil di dist/
```

## Build APK (dikelola Rizka)
```bash
npm run build
npm run cap:add    # sekali saja, membuat folder android/
npm run cap:sync
npm run cap:open   # buka Android Studio -> Build APK
```
Uji audio dan alur penuh di perangkat Android nyata sebelum membagikan APK.

## Struktur
```
src/app/            entry routing + layout (satu router untuk semua fitur)
src/components/     komponen bersama (BottomNav, SoundToggle, Icons)
src/features/       splash, home, room  (Irma) — game-one/game-two menyusul (Dewi/Alfi)
src/pages/          Practice, Leaderboard, Profile, Game (slot integrasi)
src/services/       sound.js, roomService.js (TODO backend)
src/styles/         tokens.css (warna/radius/jarak), global.css
src/data/           mockData.js — DATA CONTOH
```

## Yang masih placeholder (jujur)
- Validasi kode room hanya format di klien; server room belum ada (`roomService.js`, TODO).
- Peringkat belum terhubung data. Statistik, identitas siswa, dan aktivitas di beranda adalah data contoh.
- Dua game belum ada; slot di route `/game/:id`. Lihat `docs/INTEGRASI.md`.
- Audio: nada pembuka sintetis (WebAudio); belum ada efek game/file final.
- Pemindai QR belum dibuat.
