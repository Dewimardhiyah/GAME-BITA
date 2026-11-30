// Konstanta & data contoh permainan (ganti dengan data backend jika sudah tersedia)
export const TIME_LIMIT = 20;      // detik per soal
export const BASE_POINTS = 100;    // poin dasar jawaban benar
export const BONUS_POINTS = 50;    // bonus maksimal untuk jawaban tercepat
export const LETTERS = ["A", "B", "C", "D"];
export const TILE_COLORS = ["#a5b4fc", "#fdba74", "#5eead4", "#f9a8d4"];

export const BOTS = ["Dimas", "Salsa", "Bima", "Nayla", "Raka"]; // peserta contoh
export const botScore = (i, answered) => {
  let s = 0;
  for (let q = 0; q < answered; q++) if ((i * 7 + q * 13) % 5 > 1) s += 100 + (((i + 1) * (q + 3) * 9) % 70);
  return s;
};

export const TEAMS = [
  { name: "Elang", color: "#3b6bff" },   // tim siswa
  { name: "Harimau", color: "#fb923c" },
  { name: "Rimba", color: "#2dd4bf" },
  { name: "Sakura", color: "#f472b6" },
];
export const GRID_SIZE = 6;
export const seedGrid = () =>
  Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => (i % 7 === 0 || i % 11 === 3 ? (i * 3) % 4 : -1));
