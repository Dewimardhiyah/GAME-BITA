// Kode room: validasi format di sisi klien saja.
// TODO(backend): panggil API server untuk memeriksa kode room yang sebenarnya.
export function validateRoomCode(raw) {
  const code = raw.trim().toUpperCase();
  if (!code) return { ok: false, message: 'Kode room belum diisi.' };
  if (!/^[A-Z0-9]+$/.test(code)) return { ok: false, message: 'Kode hanya boleh berisi huruf dan angka.' };
  if (code.length < 4 || code.length > 8) return { ok: false, message: 'Kode room terdiri dari 4–8 karakter.' };
  return { ok: true, code };
}

export async function joinRoom(code) {
  // TODO(backend): ganti dengan request ke server.
  return { ok: false, notConnected: true, code };
}
