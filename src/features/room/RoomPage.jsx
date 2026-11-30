import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from '../../components/Icons.jsx';
import { validateRoomCode, joinRoom } from '../../services/roomService.js';
import './room.css';

export default function RoomPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setInfo('');
    const v = validateRoomCode(code);
    if (!v.ok) return setError(v.message);
    setError('');
    setBusy(true);
    const res = await joinRoom(v.code);
    setBusy(false);
    if (res.notConnected) {
      setInfo('Format kode benar, tetapi server room belum terhubung. Fitur ini menunggu backend.');
    }
  };

  return (
    <main className="room">
      <button type="button" className="room__back" onClick={() => navigate(-1)} aria-label="Kembali">
        <ArrowLeft />
      </button>

      <form className="room__form" onSubmit={submit} noValidate>
        <h1>Masukkan kode room</h1>
        <p className="room__lead">Ketik kode yang tampil di smartboard kelasmu.</p>

        <label htmlFor="room-code" className="room__label">Kode room</label>
        <input
          id="room-code"
          className={`room__input${error ? ' is-error' : ''}`}
          value={code}
          onChange={(e) => { setCode(e.target.value.toUpperCase()); setError(''); setInfo(''); }}
          placeholder="Contoh: 482913"
          maxLength={8}
          inputMode="text"
          autoCapitalize="characters"
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby="room-msg"
        />
        <p id="room-msg" className="room__msg" role="status">
          {error && <span className="room__error">{error}</span>}
          {info && <span className="room__info">{info}</span>}
        </p>

        <button type="submit" className="room__submit" disabled={busy}>
          {busy ? 'Memeriksa…' : 'Masuk'}
        </button>
      </form>
    </main>
  );
}
