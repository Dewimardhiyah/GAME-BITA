import { NavLink } from 'react-router-dom';
import { HomeIcon, ListIcon, TrophyIcon, UserIcon } from './Icons.jsx';
import { playTap } from '../services/sound.js';
import './bottomNav.css';

const ITEMS = [
  { to: '/', label: 'Beranda', Icon: HomeIcon, end: true },
  { to: '/latihan', label: 'Latihan', Icon: ListIcon },
  { to: '/peringkat', label: 'Peringkat', Icon: TrophyIcon },
  { to: '/profil', label: 'Profil', Icon: UserIcon },
];

export default function BottomNav() {
  return (
    <nav className="nav" aria-label="Navigasi utama">
      {ITEMS.map(({ to, label, Icon, end }) => (
        <NavLink key={to} to={to} end={end} className="nav__item" onClick={playTap}>
          <Icon />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
