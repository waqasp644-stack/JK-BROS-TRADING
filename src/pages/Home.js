import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, ShieldCheck, Headphones, ArrowRight } from 'lucide-react';
import { products } from '../data/products';

export default function Home({ setPage }) {
  // Theme options (Backgrounds & Images)
  const themes = [
    {
      id: 'orange',
      bg: 'linear-gradient(135deg, #2b1000 0%, #0f172a 100%)',
      accent: '#f97316',
      glow: 'rgba(249, 115, 22, 0.3)',
      title: 'Chroma Electronics & Sound',
      img: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'green',
      bg: 'linear-gradient(135deg, #022c22 0%, #0f172a 100%)',
      accent: '#10b981',
      glow: 'rgba(16, 185, 129, 0.3)',
      title: 'Eco Gadgets & Smart Home',
      img: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'purple',
      bg: 'linear-gradient(135deg, #2e1065 0%, #0f172a 100%)',
      accent: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.3)',
      title: 'Premium Wholesale Tech',
      img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const [activeTheme, setActiveTheme] = useState(themes[0]);
  const featuredProducts = products ? products.slice(0, 4) : [];

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#0f172a', backgroundColor: '#f8fafc' }}>
      
      {/* 🟢 ANIMATED HERO BANNER */}
      <section style={{
        background: activeTheme.bg,
        color: '#ffffff',
        padding: '70px 20px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.8s ease'
      }}>
        {/* Glow effect behind image */}
        <div style={{
          position: 'absolute',
          top: '50%',
          right: '15%',
          transform: 'translate(50%, -50%)',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: activeTheme.glow,
          filter: 'blur(90px)',
          pointerEvents: 'none',
          transition: 'background 0.8s ease'
        }} />

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap-reverse',
          gap: '40px',
          position: 'relative',
          zIndex: 2
        }}>
          
          {/* Left Text Box */}
          <div style={{ flex: '1 1 500px' }}>
            <motion.h1 
              key={activeTheme.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                fontSize: '46px',
                fontWeight: '800',
                lineHeight: '1.2',
                margin: '0 0 16px 0',
                letterSpacing: '-0.5px'
              }}
            >
              {activeTheme.title}
            </motion.h1>

            <p style={{ fontSize: '18px', color: '#94a3b8', margin: '0 0 28px 0', lineHeight: '1.5' }}>
              Discover top-grade appliances, gadgets, and wholesale products at unbeatable prices.
            </p>

            {/* Theme Color Switcher Buttons */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '30px', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: '600' }}>Select Theme:</span>
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTheme(t)}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: t.accent,
                    border: activeTheme.id === t.id ? '2px solid #ffffff' : 'none',
                    cursor: 'pointer',
                    transform: activeTheme.id === t.id ? 'scale(1.2)' : 'scale(1)',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setPage('shop')}
                style={{
                  backgroundColor: activeTheme.accent,
                  color: '#ffffff',
                  border: 'none',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  fontSize: '15px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'background-color 0.5s ease'
                }}
              >
                View All Products <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Right Sliding Product Image */}
          <div style={{ flex: '1 1 400px', textAlign: 'center' }}>
            <AnimatePresence mode='wait'>
              <motion.img 
                key={activeTheme.img}
                src={activeTheme.img} 
                alt="Product Showcase" 
                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, scale: 0.9 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                  width: '100%',
                  maxHeight: '380px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  boxShadow: '0 20px 30px -10px rgba(0, 0, 0, 0.7)'
                }}
              />
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 🟢 FEATURES BAR */}
      <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '24px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ color: activeTheme.accent }}><Truck size={28} /></div>
            <div>
              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>Fast Delivery</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748b' }}>Quick delivery across UAE</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ color: activeTheme.accent }}><ShieldCheck size={28} /></div>
            <div>
              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>Genuine Products</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748b' }}>100% Quality Assurance</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ color: activeTheme.accent }}><Headphones size={28} /></div>
            <div>
              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>24/7 Support</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748b' }}>Dedicated customer support</p>
            </div>
          </div>
        </div>
      </section>

      {/* 🟢 FEATURED PRODUCTS */}
      <section style={{ padding: '48px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '26px', fontWeight: '700', margin: 0 }}>Featured Products</h2>
            <p style={{ color: '#64748b', margin: '4px 0 0 0', fontSize: '14px' }}>Explore our top picks for you</p>
          </div>
          <button onClick={() => setPage('shop')} style={{ background: 'none', border: 'none', color: activeTheme.accent, fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px' }}>
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {featuredProducts.map(product => (
            <div key={product.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '180px', overflow: 'hidden', background: '#f8fafc' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>{product.category}</span>
                <h3 style={{ fontSize: '15px', fontWeight: '600', margin: '4px 0 10px 0', color: '#0f172a' }}>{product.name}</h3>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '17px', fontWeight: '700', color: activeTheme.accent }}>AED {product.price}</span>
                  <button onClick={() => setPage('shop')} style={{ padding: '6px 12px', background: '#f1f5f9', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>View</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}