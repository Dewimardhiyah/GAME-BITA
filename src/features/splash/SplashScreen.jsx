import { useEffect, useState } from 'react';
import SoundToggle from '../../components/SoundToggle.jsx';
import { playIntro } from '../../services/sound.js';
import './splash.css';

const LOAD_MS = 2600; // singkat; sesuaikan bila ada inisialisasi nyata

export default function SplashScreen({ onFinish }) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setStarted(true));
    const timer = setTimeout(onFinish, LOAD_MS + 200);

    // Autoplay bisa diblokir WebView/browser -> coba sekarang, ulangi saat interaksi pertama.
    let played = false;
    const tryPlay = async () => { if (!played) played = await playIntro(); };
    tryPlay();
    const onFirstTouch = () => { tryPlay(); };
    window.addEventListener('pointerdown', onFirstTouch);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener('pointerdown', onFirstTouch);
    };
  }, [onFinish]);

  return (
    <section className="splash" aria-label="Memuat aplikasi BITA">
      <div className="splash__sound"><SoundToggle variant="onblue" /></div>

      <div className="splash__center">
        <img className="splash__logo" src="./assets/images/bita-logo.png" alt="Logo BITA" />
        <p className="splash__meaning">Belajar Informatika &amp; Teknologi</p>
        <div className="splash__track" role="progressbar" aria-label="Memuat" aria-valuemin="0" aria-valuemax="100">
          <div
            className="splash__fill"
            style={{ transform: started ? 'scaleX(1)' : 'scaleX(0)', transitionDuration: `${LOAD_MS}ms` }}
          />
        </div>
      </div>

      <footer className="splash__footer">
        <div className="splash__unuha"><img src="./assets/images/unuha-logo.png" alt="Logo Universitas Nurul Huda" /></div>
        <p>Dikembangkan oleh</p>
        <strong>Pendidikan Teknologi Informasi</strong>
        <strong>Universitas Nurul Huda</strong>
      </footer>
    </section>
  );
}
