// Layanan suara sederhana (WebAudio, tanpa file audio -> tidak ada masalah lisensi/ukuran).
// Ganti dengan file audio final bila tim sudah menetapkan; catat lisensinya di ATTRIBUTION.md.
const KEY = 'bita.muted';
let ctx = null;

function read() { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } }
let muted = read();

export const isMuted = () => muted;
export function setMuted(value) {
  muted = value;
  try { localStorage.setItem(KEY, value ? '1' : '0'); } catch { /* abaikan */ }
}

function getCtx() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  return ctx;
}

function tone(c, freq, start, dur, vol) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = 'sine';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(c.destination);
  o.start(start);
  o.stop(start + dur + 0.05);
}

/** Nada pembuka singkat. Return false bila diblokir autoplay / mute. */
export async function playIntro() {
  if (muted) return false;
  const c = getCtx();
  if (!c) return false;
  if (c.state === 'suspended') { try { await c.resume(); } catch { return false; } }
  if (c.state !== 'running') return false;
  const t = c.currentTime;
  [523.25, 659.25, 783.99].forEach((f, i) => tone(c, f, t + i * 0.16, 0.5, 0.1));
  return true;
}

/** Efek tap pendek. */
export async function playTap() {
  if (muted) return;
  const c = getCtx();
  if (!c) return;
  if (c.state === 'suspended') { try { await c.resume(); } catch { return; } }
  tone(c, 660, c.currentTime, 0.08, 0.05);
}
