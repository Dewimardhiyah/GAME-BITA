import { useState } from 'react';
import SoundToggle from '../../components/SoundToggle.jsx';
import '../pages.css';

export default function Profile({ student, onSave, onLogout }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: student.name, grade: student.grade, school: student.school });

  function handleSave(event) {
    event.preventDefault();
    onSave({
      ...student,
      name: form.name.trim(),
      grade: form.grade.trim(),
      school: form.school.trim(),
    });
    setEditing(false);
  }

  return (
    <div className="page">
      <div className="prof">
        <div className="prof__avatar" aria-hidden="true">{student.name[0]}</div>
        <h1>{student.name}</h1>
        <p className="page__lead">Kelas {student.grade} • {student.school}</p>
      </div>

      {editing ? (
        <form className="profile-edit" onSubmit={handleSave}>
          <label htmlFor="profile-name">Nama</label>
          <input id="profile-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <label htmlFor="profile-grade">Kelas</label>
          <input id="profile-grade" value={form.grade} onChange={(event) => setForm({ ...form, grade: event.target.value })} required />
          <label htmlFor="profile-school">Sekolah</label>
          <input id="profile-school" value={form.school} onChange={(event) => setForm({ ...form, school: event.target.value })} required />
          <div className="profile-edit__actions">
            <button type="button" className="profile-edit__cancel" onClick={() => {
              setForm({ name: student.name, grade: student.grade, school: student.school });
              setEditing(false);
            }}>Batal</button>
            <button type="submit" className="profile-edit__save">Simpan perubahan</button>
          </div>
        </form>
      ) : (
        <>
          <section className="plist" aria-label="Identitas">
            <div><span>Nama</span><strong>{student.name}</strong></div>
            <div><span>Email</span><strong>{student.email}</strong></div>
            <div><span>Kelas</span><strong>{student.grade}</strong></div>
            <div><span>Sekolah</span><strong>{student.school}</strong></div>
          </section>
          <button type="button" className="profile-edit__trigger" onClick={() => setEditing(true)}>Edit profil</button>
        </>
      )}

      <section className="plist" aria-label="Pengaturan">
        <div>
          <span>Suara</span>
          <SoundToggle />
        </div>
      </section>
      <button type="button" className="profile-edit__logout" onClick={onLogout}>Keluar dari akun</button>
    </div>
  );
}
