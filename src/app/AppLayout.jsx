import { Outlet } from 'react-router-dom';
import BottomNav from '../components/BottomNav.jsx';

export default function AppLayout({ student }) {
  return (
    <>
      <main className="app-content">
        <Outlet context={{ student }} />
      </main>
      <BottomNav />
    </>
  );
}
