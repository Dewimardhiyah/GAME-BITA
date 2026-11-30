import { Link } from 'react-router-dom';
import { games } from '../../data/mockData.js';
import '../pages.css';

export default function Practice() {
  return (
    <div className="page">
      <h1>Latihan</h1>
      <p className="page__lead">Pilih game untuk berlatih.</p>
      {games.map((g) => (
        <article key={g.id} className="pcard">
          <h2>{g.title}</h2>
          <p>{g.desc}</p>
          <p className="pcard__status">Belum terintegrasi</p>
          <Link to={`/game/${g.id}`} className="pcard__btn">Mulai</Link>
        </article>
      ))}
    </div>
  );
}
