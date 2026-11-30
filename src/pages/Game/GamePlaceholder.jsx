import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from '../../components/Icons.jsx';
import '../pages.css';

// SLOT INTEGRASI: ganti isi file ini (atau route /game/:id di App.jsx) dengan
// komponen Game 1 (Dewi) dan Game 2 (Alfi). Kontrak props ada di docs/INTEGRASI.md.
export default function GamePlaceholder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const owner = id === '1' ? 'Dewi' : id === '2' ? 'Alfi' : 'tim';
  return (
    <main className="page page--full">
      <button type="button" className="room-back" onClick={() => navigate(-1)} aria-label="Kembali"><ArrowLeft /></button>
      <div className="notice">
        <strong>Game {id} belum diintegrasikan.</strong>
        <p>Slot ini disiapkan untuk komponen game buatan {owner}. Lihat docs/INTEGRASI.md.</p>
      </div>
    </main>
  );
}
