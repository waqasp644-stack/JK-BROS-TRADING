import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Headphones, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Home({ setPage }) {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // Navigation Safety Handler
  const handleNavigate = (pageName) => {
    if (typeof setPage === 'function') {
      setPage(pageName);
      window.scrollTo(0, 0);
    } else {
      console.warn('setPage function prop missing! Redirecting via fallback routing...');
    }
  };

  // Fetch Featured Products from Firebase
  useEffect(() => {
    const fetchHomeProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        const items = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setFeaturedProducts(items.slice(0, 8)); // Display top 8 items
      } catch (error) {
        console.error('Error fetching home products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeProducts();
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#1e293b', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      
      {/* 1. Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        color: '#ffffff',
        padding: '80px 20px',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <span style={{
            backgroundColor: 'rgba(22, 163, 74, 0.2)',
            color: '#4ade80',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: 'bold',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '20px'
          }}>
            <Sparkles size={16} /> JK BROS TRADING
          </span>

          <h1 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '16px', lineHeight: '1.2' }}>
            Quality Electronics & Everyday Essentials
          </h1>

          <p style={{ fontSize: '18px', color: '#94a3b8', marginBottom: '32px' }}>
            Discover top-grade appliances, gadgets, and wholesale products at unbeatable prices.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
            {/* View All Products Button */}
            <button
              onClick={() => handleNavigate('shop')}
              style={{
                backgroundColor: '#16a34a',
                color: '#fff',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(22, 163, 74, 0.4)'
              }}
            >
              View All Products <ArrowRight size={18} />
            </button>

            <button
              onClick={() => handleNavigate('categories')}
              style={{
                backgroundColor: 'transparent',
                color: '#fff',
                border: '1px solid #475569',
                padding: '14px 28px',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Browse Categories
            </button>
          </div>
        </div>
      </section>

      {/* 2. Features Info Bar */}
      <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '24px 20px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Truck color="#16a34a" size={28} />
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Fast Delivery</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Quick delivery across UAE</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShieldCheck color="#16a34a" size={28} />
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Genuine Products</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>100% Quality Assurance</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Headphones color="#16a34a" size={28} />
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '14px' }}>24/7 Support</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Dedicated customer support</div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Featured Products Grid */}
      <section style={{ maxWidth: '1100px', margin: '50px auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Featured Products</h2>
            <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0 0 0' }}>Explore our top picks for you</p>
          </div>

          {/* View All Products Secondary Button */}
          <button
            onClick={() => handleNavigate('shop')}
            style={{
              backgroundColor: 'transparent',
              color: '#16a34a',
              border: 'none',
              fontSize: '14px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            View All <ArrowRight size={16} />
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>Loading products...</div>
        ) : featuredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            No products available right now. Check Admin Panel to add items!
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '20px' }}>
            {featuredProducts.map((product) => {
              const img = Array.isArray(product.images) ? product.images[0] : (product.image || 'https://via.placeholder.com/200');

              return (
                <div
                  key={product.id}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justify: 'space-between',
                    transition: 'transform 0.2s',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                  }}
                >
                  <div>
                    <img
                      src={img}
                      alt={product.title}
                      style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }}
                    />
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#16a34a', backgroundColor: '#f0fdf4', padding: '3px 8px', borderRadius: '4px' }}>
                      {product.category || 'General'}
                    </span>
                    <h3 style={{ fontSize: '15px', fontWeight: 'bold', marginTop: '8px', marginBottom: '4px', color: '#0f172a' }}>
                      {product.title}
                    </h3>
                    <div style={{ fontSize: '16px', fontWeight: '800', color: '#16a34a', marginBottom: '14px' }}>
                      AED {product.price}
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart && addToCart(product)}
                    style={{
                      width: '100%',
                      backgroundColor: '#f1f5f9',
                      color: '#0f172a',
                      border: 'none',
                      padding: '10px',
                      borderRadius: '6px',
                      fontWeight: 'bold',
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'center',
                      gap: '6px'
                    }}
                  >
                    <ShoppingBag size={16} /> Add to Cart
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

    </div>
  );
}