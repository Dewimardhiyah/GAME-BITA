import '../pages.css';

export default function Leaderboard() {
  return (
    <div className="page">
      <h1>Peringkat</h1>
      <p className="page__lead">Peringkat kelas akan tampil di sini.</p>
      <div className="notice">
        <strong>Data peringkat belum terhubung.</strong>
        <p>Halaman ini menunggu sistem penyimpanan/server poin. Setelah tersedia, daftar siswa dan poin akan muncul di sini.</p>
      </div>
    </div>
  );
}
