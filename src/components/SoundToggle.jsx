import { useState } from "react";
import { isMuted, setMuted, play } from "../utils/sound.js";

export default function SoundToggle() {
  const [off, setOff] = useState(isMuted());
  const toggle = () => {
    setMuted(!off);
    setOff(!off);
    if (off) setTimeout(() => play("click"), 0); // bunyi konfirmasi saat suara dinyalakan
  };
  return <button className="snd" onClick={toggle} aria-label={off ? "Nyalakan suara dan musik" : "Matikan suara dan musik"}>{off ? "🔇" : "🔊"}</button>;
import { useState } from 'react';
import { VolumeOn, VolumeOff } from './Icons.jsx';
import { isMuted, setMuted } from '../services/sound.js';
import './soundToggle.css';

/** variant: 'light' (di atas latar putih) | 'onblue' (di atas latar biru) */
export default function SoundToggle({ variant = 'light', onChange }) {
  const [muted, setState] = useState(isMuted());
  const toggle = () => {
    const next = !muted;
    setMuted(next);
    setState(next);
    onChange?.(next);
  };
  return (
    <button
      type="button"
      className={`sound sound--${variant}`}
      onClick={toggle}
      aria-pressed={muted}
      aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
    >
      {muted ? <VolumeOff /> : <VolumeOn />}
    </button>
  );
}
