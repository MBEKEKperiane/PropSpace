import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-xl font-700 tracking-tight text-ink">
          PropSpace<span className="text-brass">.</span>
        </Link>

        <nav className="flex items-center gap-6 font-body text-sm">
          <Link to="/" className="text-ink/70 hover:text-ink">
            Browse
          </Link>

          {user ? (
            <>
              <Link to="/my-listings" className="text-ink/70 hover:text-ink">
                My Listings
              </Link>
              <Link to="/properties/new" className="text-ink/70 hover:text-ink">
                New Listing
              </Link>
              <Link to="/profile" className="text-ink/70 hover:text-ink">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-card border border-line px-3 py-1.5 text-ink hover:border-danger hover:text-danger"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-ink/70 hover:text-ink">
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-card bg-signal px-3 py-1.5 text-white hover:bg-signal/90"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
