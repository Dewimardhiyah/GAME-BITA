# Kontrak integrasi game (usulan — sepakati dulu dengan Rizka)

Game diekspor sebagai komponen React, **tanpa** membuat root baru. Aplikasi induk memasangnya di route `/game/:id` (lihat `src/app/App.jsx`).

```jsx
// src/features/game-one/GameOne.jsx  (Dewi)  |  src/features/game-two/GameTwo.jsx  (Alfi)
export default function GameOne({ player, onExit, onFinish }) { ... }
```

- `player`: `{ name, grade, school }`
- `onExit()`: kembali ke aplikasi induk tanpa hasil
- `onFinish(result)`: selesai; `result` usulan `{ gameId, score, correct, total, durationSec }`

Gunakan prefix class CSS per fitur (mis. `g1-`) atau CSS module, dan token dari `src/styles/tokens.css`.
Untuk memasang: ganti elemen route `/game/:id` atau tambahkan `/game/1` dan `/game/2` di `App.jsx` (koordinasi dengan Rizka).
