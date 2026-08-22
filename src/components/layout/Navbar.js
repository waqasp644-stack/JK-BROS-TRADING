import React, { useState } from 'react'; 
import { Search, ShoppingBag, Menu, X, UserRound, LogOut } from 'lucide-react'; 
import { useCart } from '../../context/CartContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

export default function Navbar({ page, setPage, currentUser }) {
  const { cart } = useCart();
  const [open, setOpen] = useState(false);

  const go = (p) => {
    setPage(p);
    setOpen(false);
    window.scrollTo(0, 0);
  };

  const handleLogout = async () => {
    await signOut(auth);
    go('login');
  };

  // 🔒 STRICT OWNER CHECK: Login Ho + Email Exact Match Ho
  const isOwner = Boolean(
    currentUser &&
    currentUser.email &&
    currentUser.email.trim().toLowerCase() === "jkbrostrading@gmail.com"
  );

  // Nav Items Array with Security Logic
  const navItems = [
    ['home', 'Home'],
    ['shop', 'Shop'],
    ['categories', 'Categories'],
    ...(isOwner ? [['admin', 'Admin']] : []), // Admin TAB SIRF OWNER KO DIKHEGA
    ['about', 'About'],
    ['contact', 'Contact']
  ];

  return (
    <header className='nav-wrap'>
      <div className='nav'>
        {/* Logo Text */}
        <button className='brand' onClick={() => go('home')} style={{ fontSize: '26px', fontWeight: '800' }}>
          JK <span>Bros</span><small style={{ fontSize: '12px', letterSpacing: '1px' }}>TRADING</small>
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([id, l]) => (
            <button key={id} className={page === id ? 'active' : ''} onClick={() => go(id)}>
              {l}
            </button>
          ))}
        </nav>

        <div className='nav-actions'>
          <button className='icon-btn' onClick={() => go('shop')} aria-label='Search'>
            <Search size={20} />
          </button>

          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <button 
                className={`icon-btn desktop-only ${page === 'profile' ? 'active' : ''}`} 
                onClick={() => go('profile')} 
                title="Profile"
              >
                <UserRound size={20} color="#16a34a" />
              </button>
              <button className='icon-btn desktop-only' onClick={handleLogout} title="Logout">
                <LogOut size={18} color="#dc2626" />
              </button>
            </div>
          ) : (
            <button className='icon-btn desktop-only' onClick={() => go('login')}>
              <UserRound size={20} />
            </button>
          )}

          <button className='cart-btn' onClick={() => go('cart')}>
            <ShoppingBag size={19} />
            <span>Cart</span>
            {cart.length > 0 && <b>{cart.reduce((n, x) => n + x.qty, 0)}</b>}
          </button>

          <button className='menu-btn' onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}