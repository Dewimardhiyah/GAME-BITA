// Efek suara + musik latar memakai Web Audio API (tanpa file audio).
// Status bisu disimpan di localStorage ("bita_muted").
import { load, save } from "./storage.js";

let ctx = null;
let muted = load("bita_muted", false);

const audio = () => {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

const tone = (a, freq, start, dur, type = "sine", vol = 0.18, endFreq, dest) => {
  const o = a.createOscillator();
  const g = a.createGain();
  const t = a.currentTime + start;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(dest || a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
};

/* ---------- Efek suara ---------- */
const SOUNDS = {
  click:   (a) => tone(a, 660, 0, 0.07, "triangle", 0.12),
  correct: (a) => [523, 659, 784].forEach((f, i) => tone(a, f, i * 0.11, 0.22, "triangle", 0.2)),
  wrong:   (a) => { tone(a, 220, 0, 0.2, "sawtooth", 0.12); tone(a, 150, 0.18, 0.35, "sawtooth", 0.12, 90); },
  timeout: (a) => tone(a, 300, 0, 0.5, "square", 0.1, 120),
  finish:  (a) => [523, 659, 784, 1047].forEach((f, i) => tone(a, f, i * 0.13, 0.3, "triangle", 0.2)),
};

export const play = (name) => {
  if (muted) return;
  try { const a = audio(); if (a && SOUNDS[name]) SOUNDS[name](a); } catch { /* abaikan */ }
};

/* ---------- Musik latar (loop 4 birama: C - Am - F - G) ---------- */
const CHORDS = [
  [261.63, 329.63, 392.0],
  [220.0, 261.63, 329.63],
  [174.61, 220.0, 261.63],
  [196.0, 246.94, 293.66],
];
const BASS = [130.81, 110.0, 87.31, 98.0];
const ARP = [0, 1, 2, 1, 0, 1, 2, 1];   // pola arpeggio per birama
const STEP = 0.25;                        // detik per not (tempo ~120 BPM)

let want = false;       // halaman yang sedang tampil menginginkan musik
let timer = null;
let musicGain = null;
let nextTime = 0;
let step = 0;

const schedule = () => {
  const a = audio();
  if (!a) return;
  while (nextTime < a.currentTime + 0.4) {
    const bar = Math.floor(step / 8) % 4;
    const n = step % 8;
    const rel = Math.max(0, nextTime - a.currentTime);
    tone(a, CHORDS[bar][ARP[n]] * 2, rel, 0.22, "triangle", 0.07, undefined, musicGain);
    if (n % 4 === 0) tone(a, BASS[bar], rel, 0.45, "sine", 0.13, undefined, musicGain);
    if (n === 7 && bar % 2 === 1) tone(a, CHORDS[bar][2] * 4, rel, 0.12, "square", 0.025, undefined, musicGain);
    nextTime += STEP;
    step++;
  }
};

const syncMusic = () => {
  const shouldPlay = want && !muted;
  if (shouldPlay && !timer) {
    const a = audio();
    if (!a) return;
    musicGain = a.createGain();
    musicGain.gain.value = 0.55;
    musicGain.connect(a.destination);
    nextTime = a.currentTime + 0.05;
    step = 0;
    timer = setInterval(schedule, 100);
  } else if (!shouldPlay && timer) {
    clearInterval(timer);
    timer = null;
    if (musicGain) { try { musicGain.disconnect(); } catch { /* abaikan */ } musicGain = null; }
  }
};

export const setMusicWanted = (v) => { want = v; syncMusic(); };
export const isMuted = () => muted;
export const setMuted = (m) => { muted = m; save("bita_muted", m); syncMusic(); };

// Jeda otomatis saat tab disembunyikan
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (!muted) ctx.resume();
  });
}
