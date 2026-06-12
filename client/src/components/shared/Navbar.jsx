import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Navbar.css';

const linkClass = ({ isActive }) => `navbar-link ${isActive ? 'navbar-link-active' : ''}`;

export default function Navbar({ onLoginClick, onRegisterClick }) {
  const { user, logout, token } = useAuth();

  return (
    <header className="navbar border-b border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="navbar-header">
        <div className="navbar-brand">
          <NavLink to="/" className="navbar-logo">
            AI Job Tracker
          </NavLink>
          {token && (
            <nav className="navbar-nav">
              <NavLink to="/board" className={linkClass}>
                Board
              </NavLink>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/profile" className={linkClass}>
                Profile
              </NavLink>
            </nav>
          )}
        </div>
        <div className="navbar-auth">
          {token ? (
            <>
              <span className="navbar-user">
                {user?.name}
              </span>
              <button
                type="button"
                onClick={logout}
                className="navbar-logout"
              >
                Log out
              </button>
            </>
          ) : (
            <div className="navbar-actions">
              <button
                onClick={onLoginClick}
                className="navbar-login"
              >
                Sign in
              </button>
              <button
                onClick={onRegisterClick}
                className="navbar-register"
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
