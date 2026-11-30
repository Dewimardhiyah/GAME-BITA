import { useState } from 'react';
import './login.css';

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onLogin(email.trim().toLowerCase());
  }

  return (
    <main className="login">
      <div className="login__brand">
        <img src="./assets/images/bita-logo.png" alt="Logo BITA" />
        <p>Belajar Informatika &amp; Teknologi</p>
      </div>

      <section className="login__card" aria-labelledby="login-title">
        <h1 id="login-title">Masuk ke BITA</h1>
        <p className="login__intro">Gunakan akun email untuk melanjutkan belajar.</p>

        <form className="login__form" onSubmit={handleSubmit}>
          <label htmlFor="student-email">Email</label>
          <input
            id="student-email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="student-password">Kata sandi</label>
          <input
            id="student-password"
            type="password"
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit">Masuk sebagai siswa</button>
        </form>

        <p className="login__notice">Mode demo: akun belum terhubung ke layanan autentikasi.</p>
      </section>
    </main>
  );
}
