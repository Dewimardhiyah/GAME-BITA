# BITA - Belajar Informatika dan Teknologi

Aplikasi web kuis interaktif untuk siswa SMP, dipakai dalam pembelajaran dan kompetisi antartim.
Dibangun dengan **React 18 + Vite**. Bagian yang dibuat di proyek ini adalah alur **mulai dari halaman Gabung Arena**
(Splash dan Dashboard dibuat terpisah).

Dikembangkan oleh Pendidikan Teknologi Informasi, Universitas Nurul Huda.

## Fitur
- **Gabung Arena (ASALink Arena)**: input kode room (6 digit, otomatis diformat `000 000`), input nama panggilan, tombol simulasi Pindai QR, validasi kode kosong / kurang dari 6 digit.
- **Kuis interaktif**: 10 soal informatika, 4 pilihan (A-D) berbentuk kotak besar berwarna, progress bar, penghitung waktu 20 detik, jawaban terkunci setelah dipilih (tidak bisa memilih dua kali).
- **Penilaian otomatis**: poin = 100 + bonus kecepatan (maks. 50). Waktu habis = 0 poin.
- **Hasil per soal**: notifikasi "Benar!" / "Belum Tepat", poin didapat, peringkat, total poin, pembahasan.
- **Ringkasan akhir**: jumlah benar, peringkat akhir, papan skor, rekor terbaik (disimpan di localStorage).
- **Territory Grid (bonus)**: papan wilayah 6x6, 4 tim berwarna, skor wilayah tiap tim, mode HP dan mode smartboard.
- **Efek suara & musik latar** (Web Audio, tanpa file audio): bunyi benar, salah, waktu habis, selesai, klik tombol, serta musik ceria yang berputar otomatis setelah masuk arena. Tombol 🔊/🔇 di pojok kanan atas untuk menyalakan/mematikan semuanya (tersimpan).
- Tampilan responsif (HP, tablet, laptop, smartboard) dan seluruh teks berbahasa Indonesia.

## Cara menjalankan di localhost
1. Install **Node.js 18 atau lebih baru** (https://nodejs.org).
2. Buka terminal di folder proyek ini, lalu jalankan:
   ```bash
   npm install
   npm run dev
   ```
3. Buka **http://localhost:5173** di browser.
4. Untuk mencoba di HP, buka alamat **Network** yang tampil di terminal (HP dan laptop harus satu Wi-Fi).

Perintah lain:
```bash
npm run build     # hasil produksi ke folder dist/
npm run preview   # mencoba hasil build
```

## Cara mencoba
1. Di halaman Gabung, ketik kode room 6 digit apa saja (contoh `482913`) atau tekan **Pindai QR**.
2. Isi nama panggilan (boleh dikosongkan), tekan **Masuk Arena**.
3. Jawab soal, lalu lihat hasil dan pembahasan. Setelah soal ke-10 muncul ringkasan, lalu buka **Territory Grid**.

## Struktur folder
```
bita-app/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx                 # titik masuk
    ├── App.jsx                  # state utama & navigasi antarhalaman
    ├── styles.css               # seluruh tampilan
    ├── components/
    │   ├── JoinScreen.jsx       # gabung arena
    │   ├── QuizScreen.jsx       # kuis, timer, penguncian jawaban
    │   ├── ResultScreen.jsx     # hasil per soal + ringkasan akhir
    │   ├── TerritoryGrid.jsx    # papan wilayah antartim
    │   └── SoundToggle.jsx      # tombol suara nyala/mati
    ├── data/
    │   ├── questions.js         # BANK SOAL (edit di sini)
    │   └── game.js              # konstanta, tim, peserta contoh
    └── utils/
        ├── scoring.js           # rumus poin & peringkat
        ├── grid.js              # logika rebut wilayah
        ├── sound.js             # efek suara (Web Audio API)
        └── storage.js           # pembungkus localStorage
```

## Mengubah soal
Edit `src/data/questions.js`. Setiap soal:
```js
{ q: "Pertanyaan ....", o: ["A", "B", "C", "D"], a: 1, e: "Pembahasan" }
```
`a` adalah indeks jawaban benar (0 = A, 1 = B, 2 = C, 3 = D). Jumlah soal otomatis mengikuti panjang array.

## Pengaturan permainan
Di `src/data/game.js`: `TIME_LIMIT` (detik), `BASE_POINTS`, `BONUS_POINTS`, daftar `TEAMS`, `GRID_SIZE`.

## Menyambungkan ke Dashboard / backend
- Tombol **Kembali ke dashboard** memanggil fungsi `exit` di `src/App.jsx`. Ganti isinya dengan navigasi ke halaman Dashboard kamu.
- Peserta lain dan tim lawan saat ini data contoh (`BOTS`, `claimCells`). Jika backend sudah ada, ganti dengan data dari API/WebSocket.
- Kode room sekarang menerima 6 digit apa saja; validasi ke server dapat ditambahkan di `JoinScreen.jsx` (fungsi `submit`).
- localStorage yang dipakai: `bita_name` (nama), `bita_best` (rekor poin), `bita_muted` (suara mati/nyala).
- Mengubah nada: edit objek `SOUNDS` (efek) di `src/utils/sound.js`. Untuk musik latar, ubah `CHORDS`, `BASS`, `ARP`, dan `STEP` (kecepatan) di file yang sama; volume musik ada di `musicGain.gain.value`. Browser baru mengizinkan suara setelah pengguna mengetuk layar (aman karena kuis dimulai dari klik).

## Pemecahan masalah
- `npm: command not found` -> Node.js belum terpasang.
- Port 5173 terpakai -> Vite otomatis memakai port lain, lihat alamat di terminal.
- Tampilan tidak berubah setelah edit -> simpan file dan muat ulang browser (Ctrl+Shift+R).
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
