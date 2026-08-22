import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { products as staticProducts } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Shop({ setPage, setSelected }) {
  const [products, setProducts] = useState(staticProducts);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchFirebaseProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const dynamicItems = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (dynamicItems.length > 0) {
          setProducts([...dynamicItems, ...staticProducts]);
        }
      } catch (err) {
        console.error("Error loading products:", err);
      }
    };

    fetchFirebaseProducts();
  }, []);

  return (
    <main className="page">
      <div className="page-intro">
        <span className="kicker">OUR STORE</span>
        <h1>All Products</h1>
      </div>

      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.title} />
            <div className="product-info">
              <h3>{item.title}</h3>
              <p className="price">AED {item.price}</p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button 
                  className="secondary-btn" 
                  onClick={() => { setSelected(item); setPage('details'); }}
                >
                  View
                </button>
                <button 
                  className="primary-btn" 
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}