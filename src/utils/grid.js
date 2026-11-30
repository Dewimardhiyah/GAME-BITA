const pick = (cells, pred) => {
  const ix = cells.map((v, k) => (pred(v) ? k : -1)).filter((k) => k >= 0);
  return ix.length ? ix[Math.floor(Math.random() * ix.length)] : -1;
};

// Jawaban benar -> Tim Elang (0) merebut satu petak. Tim lain juga merebut satu petak tiap soal.
export const claimCells = (cells, correct) => {
  const c = [...cells];
  if (correct) { const k = pick(c, (v) => v !== 0); if (k >= 0) c[k] = 0; }
  const t = 1 + Math.floor(Math.random() * 3);
  let k = pick(c, (v) => v < 0);
  if (k < 0) k = pick(c, (v) => v !== t);
  if (k >= 0) c[k] = t;
  return c;
};
