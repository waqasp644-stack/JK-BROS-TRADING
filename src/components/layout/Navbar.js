import { Link, NavLink } from 'react-router-dom';
import {
  Menu,
  ShoppingBag,
  X,
  LogOut,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { useCart } from '../../context/CartContext';
import { auth } from '../../firebase';
import { logoutUser } from '../../services/authService';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const { items } = useCart();

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      setOpen(false);
    } catch (err) {
      console.error(err.message);
    }
  };

  const links = [
    ['/', 'Home'],
    ['/shop', 'Shop'],
    ['/about', 'About'],
    ['/contact', 'Contact'],
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">

        <Link
          className="brand"
          to="/"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            JK
          </span>

          <span>
            <strong>JK Bros</strong>
            <small>Trading · UAE</small>
          </span>
        </Link>

        <nav
          className={`nav-links ${
            open ? 'open' : ''
          }`}
        >
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? 'active' : ''
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          {user ? (
            <button 
              className="logout-btn" 
              onClick={handleLogout}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontWeight: '500'
              }}
            >
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}

          <Link
            className="cart-link"
            to="/cart"
          >
            <ShoppingBag size={19} />
            <span>Cart</span>
            <b>{items}</b>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>

      </div>
    </header>
  );
}