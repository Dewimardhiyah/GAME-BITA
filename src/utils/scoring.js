import { BASE_POINTS, BONUS_POINTS, TIME_LIMIT, BOTS, botScore } from "../data/game.js";

// Poin = poin dasar + bonus kecepatan (makin cepat makin besar)
export const calcPoints = (secs) =>
  Math.round(BASE_POINTS + ((TIME_LIMIT - Math.min(secs, TIME_LIMIT)) / TIME_LIMIT) * BONUS_POINTS);

// Papan peringkat: siswa + peserta contoh, diurutkan dari poin tertinggi
export const buildBoard = (name, score, answered) =>
  [{ name, points: score, me: true }, ...BOTS.map((b, k) => ({ name: b, points: botScore(k, answered) }))]
    .sort((a, b) => b.points - a.points);

export const rankOf = (board) => board.findIndex((x) => x.me) + 1;
