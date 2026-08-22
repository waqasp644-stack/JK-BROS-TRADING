import React, { useState } from 'react';
import { ArrowLeft, Star, ShieldCheck, Truck, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductDetails({ product, setPage }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <main className="page details" style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      {/* Back Button */}
      <button 
        className="back-btn" 
        onClick={() => setPage('shop')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'none',
          border: 'none',
          color: '#64748b',
          fontWeight: '600',
          cursor: 'pointer',
          marginBottom: '24px',
          fontSize: '15px'
        }}
      >
        <ArrowLeft size={18} /> Back to shop
      </button>

      <div className="details-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', alignItems: 'center' }}>
        
        {/* Image Container (Fixed Scaling) */}
        <div 
          className="details-image" 
          style={{
            backgroundColor: '#f8fafc',
            borderRadius: '20px',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #e2e8f0',
            height: '420px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <img 
            src={product.image || product.img} 
            alt={product.name || product.title} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain', // 🟢 Image Crop nahi hogi, Pura View aayega
              borderRadius: '12px'
            }}
          />
          {product.badge && (
            <span style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              backgroundColor: '#ffffff',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '700',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              {product.badge}
            </span>
          )}
        </div>

        {/* Details Content */}
        <div className="details-copy">
          <small className="category-label" style={{ fontSize: '13px', color: '#16a34a', fontWeight: '700', textTransform: 'uppercase' }}>
            {product.category}
          </small>

          <h1 style={{ fontSize: '32px', fontWeight: '800', margin: '8px 0 16px 0', color: '#0f172a' }}>
            {product.name || product.title}
          </h1>

          <div className="rating" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px', color: '#eab308' }}>
            <Star size={17} fill="currentColor" /> 
            <span style={{ fontWeight: '700', color: '#0f172a' }}>{product.rating || '4.8'}</span> 
            <span style={{ color: '#64748b', fontSize: '14px', marginLeft: '4px' }}>Trusted product selection</span>
          </div>

          <div className="detail-price" style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '20px', fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>
            AED {product.price}
            {product.oldPrice && <del style={{ fontSize: '18px', color: '#94a3b8', fontWeight: '400' }}>AED {product.oldPrice}</del>}
          </div>

          <p style={{ fontSize: '15px', color: '#64748b', lineHeight: '1.6', marginBottom: '28px' }}>
            {product.description || 'High-quality item engineered for performance and reliability across everyday use.'}
          </p>

          <div className="quantity" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#475569' }}>Quantity</span>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #cbd5e1', borderRadius: '8px' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '8px 14px', background: 'none', border: 'none', cursor: 'pointer' }}>
                <Minus size={16} />
              </button>
              <b style={{ padding: '0 10px' }}>{qty}</b>
              <button onClick={() => setQty(qty + 1)} style={{ padding: '8px 14px', background: 'none', border: 'none', cursor: 'pointer' }}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          <button 
            className="primary-btn wide" 
            onClick={() => {
              for (let i = 0; i < qty; i++) addToCart(product);
              setPage('cart');
            }}
            style={{
              width: '100%',
              backgroundColor: '#064e3b',
              color: '#ffffff',
              border: 'none',
              padding: '16px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              marginBottom: '24px'
            }}
          >
            Add to cart
          </button>

          <div className="detail-perks" style={{ display: 'flex', gap: '20px', fontSize: '13px', color: '#64748b' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Truck size={18} /> UAE delivery options</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><ShieldCheck size={18} /> Secure checkout</span>
          </div>
        </div>

      </div>
    </main>
  );
}