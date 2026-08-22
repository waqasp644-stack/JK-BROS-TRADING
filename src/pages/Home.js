import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Headphones, ArrowRight, Plus } from 'lucide-react';
import { products } from '../data/products';

export default function Home(props) {
  // Safe Props Extraction
  const setPage = props.setPage;
  const setSelected = props.setSelected;
  const setSelectedProduct = props.setSelectedProduct;

  // Diverse E-Commerce Categories for UAE Market
  const themes = [
    {
      id: 'orange',
      accent: '#f97316',
      overlay: 'linear-gradient(90deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.65) 50%, rgba(15, 23, 42, 0.3) 100%)',
      title: 'Pro Tools & Hardware Supplies',
      desc: 'Top-grade hand tools, screwdrivers, wrenches & power equipment for repair & construction.',
      img: 'https://st.depositphotos.com/1769373/5037/i/600/depositphotos_50373827-stock-photo-work-tools-on-white-background.jpg'
    },
    {
      id: 'purple',
      accent: '#a855f7',
      overlay: 'linear-gradient(90deg, rgba(46, 16, 101, 0.95) 0%, rgba(46, 16, 101, 0.65) 50%, rgba(46, 16, 101, 0.3) 100%)',
      title: 'Headphones & Phone Accessories',
      desc: 'Premium noise-canceling headphones, stylish phone cases, wireless chargers & tech gear.',
      img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=80'
    },
    {
      id: 'pink',
      accent: '#ec4899',
      overlay: 'linear-gradient(90deg, rgba(80, 7, 36, 0.95) 0%, rgba(80, 7, 36, 0.65) 50%, rgba(80, 7, 36, 0.3) 100%)',
      title: 'Trendy Lifestyle & Essentials',
      desc: 'Aesthetic accessories, cute phone covers, home decor & everyday favorites for everyone.',
      img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=80'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredProductId, setHoveredProductId] = useState(null);

  const featuredProducts = products ? products.slice(0, 4) : [];

  // 4 SECOND AUTOMATIC SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % themes.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [themes.length]);

  const activeTheme = themes[currentIndex];

  // 🟢 DIRECT NAVIGATION TO DETAILS PAGE
  const handleProductClick = (product) => {
    if (typeof setSelected === 'function') setSelected(product);
    if (typeof setSelectedProduct === 'function') setSelectedProduct(product);
    if (typeof setPage === 'function') setPage('details'); // Redirects to Full Details Page
  };

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#0f172a', backgroundColor: '#f8fafc' }}>
      
      {/* HERO BANNER */}
      <section style={{
        position: 'relative',
        minHeight: '440px',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        color: '#ffffff',
        padding: '60px 20px'
      }}>
        <motion.div
          key={activeTheme.img}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${activeTheme.img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0
          }}
        />

        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: activeTheme.overlay,
          zIndex: 1,
          transition: 'background 0.8s ease'
        }} />

        <div style={{
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          <div style={{ maxWidth: '650px' }}>
            <motion.h1 
              key={activeTheme.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                fontSize: '42px',
                fontWeight: '800',
                lineHeight: '1.2',
                margin: '0 0 16px 0',
                letterSpacing: '-0.5px'
              }}
            >
              {activeTheme.title}
            </motion.h1>

            <motion.p 
              key={activeTheme.desc}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{ fontSize: '17px', color: '#cbd5e1', margin: '0 0 28px 0', lineHeight: '1.6' }}
            >
              {activeTheme.desc}
            </motion.p>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '600' }}>Explore Categories:</span>
              {themes.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setCurrentIndex(idx)}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: t.accent,
                    border: currentIndex === idx ? '2px solid #ffffff' : 'none',
                    cursor: 'pointer',
                    transform: currentIndex === idx ? 'scale(1.25)' : 'scale(1)',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>

            <button 
              onClick={() => typeof setPage === 'function' && setPage('shop')}
              style={{
                backgroundColor: activeTheme.accent,
                color: '#ffffff',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'background-color 0.5s ease'
              }}
            >
              Shop Collection <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '24px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ color: activeTheme.accent, transition: 'color 0.5s' }}><Truck size={28} /></div>
            <div>
              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>Fast Delivery Across UAE</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748b' }}>Dubai, Abu Dhabi & All Emirates</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ color: activeTheme.accent, transition: 'color 0.5s' }}><ShieldCheck size={28} /></div>
            <div>
              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>100% Quality Assurance</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748b' }}>Original & Verified Products</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ color: activeTheme.accent, transition: 'color 0.5s' }}><Headphones size={28} /></div>
            <div>
              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>24/7 Customer Support</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748b' }}>WhatsApp & Call Assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ padding: '48px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '26px', fontWeight: '700', margin: 0 }}>Featured Products</h2>
            <p style={{ color: '#64748b', margin: '4px 0 0 0', fontSize: '14px' }}>Discover trending items across UAE</p>
          </div>
          <button onClick={() => typeof setPage === 'function' && setPage('shop')} style={{ background: 'none', border: 'none', color: activeTheme.accent, fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', transition: 'color 0.5s' }}>
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {featuredProducts.map(product => {
            const isHovered = hoveredProductId === product.id;

            return (
              <motion.div 
                key={product.id}
                onClick={() => handleProductClick(product)}
                onMouseEnter={() => setHoveredProductId(product.id)}
                onMouseLeave={() => setHoveredProductId(null)}
                animate={{
                  y: isHovered ? -8 : 0,
                  boxShadow: isHovered 
                    ? '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)' 
                    : '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                style={{ 
                  background: '#fff', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '16px', 
                  overflow: 'hidden', 
                  display: 'flex', 
                  flexDirection: 'column',
                  position: 'relative',
                  cursor: 'pointer'
                }}
              >
                <motion.button
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1 : 0.5,
                    y: isHovered ? 0 : -10
                  }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProductClick(product);
                  }}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    color: activeTheme.accent,
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10,
                    cursor: 'pointer'
                  }}
                >
                  <Plus size={20} />
                </motion.button>

                <div style={{ height: '180px', overflow: 'hidden', background: '#f8fafc', position: 'relative' }}>
                  <motion.img 
                    src={product.image} 
                    alt={product.name} 
                    animate={{ scale: isHovered ? 1.08 : 1 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>{product.category}</span>
                  <h3 style={{ fontSize: '15px', fontWeight: '600', margin: '4px 0 10px 0', color: '#0f172a' }}>{product.name}</h3>
                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '17px', fontWeight: '700', color: activeTheme.accent, transition: 'color 0.5s' }}>AED {product.price}</span>
                    <button style={{ padding: '6px 12px', background: '#f1f5f9', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>View</button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

    </div>
  );
}