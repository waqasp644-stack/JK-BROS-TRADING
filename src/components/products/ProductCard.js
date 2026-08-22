import React from 'react';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product, onView }) {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <article className="product-card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      
      {/* Product Image Section */}
      <div 
        className="product-img" 
        style={{ 
          position: 'relative', 
          backgroundColor: '#f8fafc', 
          height: '220px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '12px'
        }}
      >
        <img 
          src={product.image || product.img} 
          alt={product.name} 
          style={{ 
            maxWidth: '100%', 
            maxHeight: '100%', 
            objectFit: 'contain' // 🟢 Photo poori aayegi, kahin se kategi nahi
          }} 
        />
        
        {product.badge && (
          <span className="badge" style={{ position: 'absolute', top: '12px', left: '12px', background: '#0f172a', color: '#fff', fontSize: '11px', padding: '4px 10px', borderRadius: '20px', fontWeight: '600' }}>
            {product.badge}
          </span>
        )}

        <button 
          aria-label="Favourite" 
          style={{ position: 'absolute', top: '12px', right: '12px', background: '#ffffff', border: 'none', borderRadius: '50%', padding: '8px', cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,0,0,0.08)', display: 'flex' }}
        >
          <Heart size={18} color="#64748b" />
        </button>
      </div>

      {/* Product Info Section */}
      <div className="product-info" style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        
        <div className="product-meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <small style={{ color: '#64748b', fontWeight: '600', fontSize: '12px' }}>{product.category}</small>
          <small style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#eab308', fontWeight: '700', fontSize: '12px' }}>
            <Star size={14} fill="currentColor" /> {product.rating || '4.8'}
          </small>
        </div>

        <h3 style={{ fontSize: '15px', fontWeight: '700', margin: '0 0 12px 0', color: '#0f172a', lineHeight: '1.4' }}>
          {product.name}
        </h3>

        <div className="price-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', marginBottom: '12px' }}>
          <div>
            <strong style={{ fontSize: '16px', color: '#0f172a', display: 'block' }}>AED {product.price}</strong>
            {product.oldPrice && <del style={{ fontSize: '12px', color: '#94a3b8' }}>AED {product.oldPrice}</del>}
          </div>

          <button 
            onClick={() => addToCart(product)} 
            aria-label="Add to cart"
            style={{ backgroundColor: '#064e3b', color: '#ffffff', border: 'none', padding: '10px', borderRadius: '10px', cursor: 'pointer', display: 'flex' }}
          >
            <ShoppingBag size={18} />
          </button>
        </div>

        <button 
          className="text-link" 
          onClick={() => onView(product.id || product)}
          style={{ background: 'none', border: 'none', color: '#064e3b', fontWeight: '700', fontSize: '13px', cursor: 'pointer', textAlign: 'left', padding: 0 }}
        >
          View product →
        </button>

      </div>
    </article>
  );
}