import { useState } from "react";
import { GRID_SIZE, TEAMS } from "../data/game.js";

export default function TerritoryGrid({ cells, onBack, onReset }) {
  const [board, setBoard] = useState(false); // true = mode smartboard (gelap)
  const scores = TEAMS.map((_, t) => cells.filter((c) => c === t).length);
  const free = cells.filter((c) => c < 0).length;
  const btn = board ? { background: "#1c1c52", color: "#fff", borderColor: "#30306e" } : {};

  return (
    <div className={"screen " + (board ? "dark" : "")}>
      <div className="tg">
        <button className="back" onClick={onBack}>← Kembali</button>
        <h2 style={{ margin: "6px 0 2px" }}>Territory Grid</h2>
        <p style={{ fontSize: 12.5, opacity: 0.7 }}>Jawab benar untuk merebut petak wilayah bagi timmu.</p>
        <div style={{ margin: "10px 0" }}>
          <button className="sm" style={btn} onClick={() => setBoard(!board)}>{board ? "☀ Mode HP" : "📺 Mode Smartboard"}</button>{" "}
          <button className="sm" style={{ marginLeft: 6, ...btn }} onClick={onReset}>Atur ulang</button>
        </div>
        <div className="board" style={{ gridTemplateColumns: `repeat(${GRID_SIZE},1fr)` }}>
          {cells.map((c, i) => <div key={i} className="cell" style={{ background: c < 0 ? (board ? "#1c1c52" : "#e9ecf8") : TEAMS[c].color }} />)}
        </div>
        <div className="teams">
          {TEAMS.map((t, i) => (
            <div key={t.name} className={"tm " + (i === 0 ? "mine" : "")} style={{ background: t.color }}>
              {t.name}{i === 0 ? " (timmu)" : ""}<b>{scores[i]} wilayah</b>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, marginTop: 10, opacity: 0.7 }}>{free} petak masih kosong.</p>
      </div>
    </div>
  );
}
