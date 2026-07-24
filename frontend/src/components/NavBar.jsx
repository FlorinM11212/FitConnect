import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        FitConnect
      </Link>

      {user && (
        <nav className="navbar__links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/events">Events</Link>
          <Link to="/events/new">+ New Event</Link>
        </nav>
      )}

      <div className="navbar__actions">
        {user ? (
          <>
            <NotificationBell />
            <span className="navbar__user">Hi, {user.name.split(' ')[0]}</span>
            <button type="button" className="btn btn--ghost" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn--ghost">
              Log in
            </Link>
            <Link to="/register" className="btn btn--primary">
              Sign up
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
