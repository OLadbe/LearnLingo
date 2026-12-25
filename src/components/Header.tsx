import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../context/app-context';
import { Icon } from './Icon';

export const Header = () => {
  const { user, ready, openAuth, logout } = useApp();

  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-mark" />
        LearnLingo
      </Link>
      <nav aria-label="Main">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/teachers">Teachers</NavLink>
        {user && <NavLink to="/favorites">Favorites</NavLink>}
      </nav>
      <div className="account">
        {!ready ? null : user ? (
          <>
            <span className="account-name">{user.name || user.email}</span>
            <button type="button" className="button button-dark" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="text-button login"
              onClick={() => openAuth('login')}
            >
              <Icon name="login" />
              Log in
            </button>
            <button
              type="button"
              className="button button-dark"
              onClick={() => openAuth('register')}
            >
              Registration
            </button>
          </>
        )}
      </div>
    </header>
  );
};
