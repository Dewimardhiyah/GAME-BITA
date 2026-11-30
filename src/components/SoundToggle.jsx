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
}
