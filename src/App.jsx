import { useEffect, useState } from "react";
import JoinScreen from "./components/JoinScreen.jsx";
import QuizScreen from "./components/QuizScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";
import TerritoryGrid from "./components/TerritoryGrid.jsx";
import SoundToggle from "./components/SoundToggle.jsx";
import { play, setMusicWanted } from "./utils/sound.js";
import { seedGrid } from "./data/game.js";
import { claimCells } from "./utils/grid.js";
import { load, save } from "./utils/storage.js";

const freshQuiz = () => ({ i: 0, score: 0, sel: null, gain: 0, secs: 0, t0: Date.now(), hist: [] });

// Alur: join -> quiz -> hasil (per soal) -> ... -> ringkasan akhir -> grid / main lagi / keluar
export default function App() {
  const [screen, go] = useState("join");
  const [name, setName] = useState(load("bita_name", "Rara"));
  const [room, setRoom] = useState("");
  const [st, setSt] = useState(freshQuiz);
  const [cells, setCells] = useState(seedGrid);

  const enter = (r, n) => {
    setRoom(r);
    if (n) { setName(n); save("bita_name", n); }
    setSt(freshQuiz());
    go("quiz");
  };
  const restart = () => { setSt(freshQuiz()); go("quiz"); };
  // Hubungkan ke halaman Dashboard milikmu di sini (mis. router.push("/dashboard"))
  const exit = () => { setSt(freshQuiz()); go("join"); };
  const onFinish = (score) => { if (score > load("bita_best", 0)) save("bita_best", score); };
  const claim = (ok) => setCells((c) => claimCells(c, ok));

  // Musik latar menyala setelah pemain masuk arena, berhenti di halaman Gabung
  useEffect(() => { setMusicWanted(screen !== "join"); }, [screen]);

  let view;
  if (screen === "join") view = <JoinScreen defaultName={name} onEnter={enter} onGrid={() => go("grid")} />;
  else if (screen === "quiz") view = <QuizScreen key={st.i} name={name} room={room} st={st} setSt={setSt} claim={claim} go={go} />;
  else if (screen === "hasil") view = <ResultScreen name={name} st={st} setSt={setSt} go={go} onRestart={restart} onExit={exit} onFinish={onFinish} />;
  else view = <TerritoryGrid cells={cells} onBack={() => go("join")} onReset={() => setCells(seedGrid())} />;

  // Bunyi "klik" untuk semua tombol, kecuali kotak jawaban (punya bunyi benar/salah sendiri)
  const onClick = (e) => { if (e.target.closest("button:not(.tile):not(.snd)")) play("click"); };

  return (
    <div className="phone" key={screen === "quiz" ? "q" + st.i : screen} onClickCapture={onClick}>
      <SoundToggle />
      {view}
    </div>
  );
}
