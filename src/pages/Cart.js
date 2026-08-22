import React, { useState } from 'react';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useCart } from '../context/CartContext';

export default function Cart({ setPage }) {
  const { cart, total, updateQty, remove, clearCart } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Dubai');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!cart || !cart.length) return;

    setIsSubmitting(true);

    try {
      const orderPayload = {
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: `${address.trim()}, ${city}`,
        items: cart.map((item) => ({
          id: item.id || '',
          title: item.name || item.title || 'Product',
          price: Number(item.price || 0),
          qty: Number(item.qty || 1),
          image: item.image || ''
        })),
        totalAmount: Number(total || 0),
        status: 'Pending',
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'orders'), orderPayload);

      if (typeof clearCart === 'function') clearCart();
      setIsSubmitting(false);
      setOrderSubmitted(true);
    } catch (error) {
      console.error('Firebase Order Error:', error);
      alert('Order submit error: ' + error.message);
      setIsSubmitting(false);
    }
  };

  if (orderSubmitted) {
    return (
      <main className="page empty">
        <CheckCircle2 size={56} color="#143e2b" />
        <h1>Order request received!</h1>
        <p>Thank you for shopping with JK Bros Trading. We will confirm your order details soon.</p>
        <button 
          className="primary-btn" 
          onClick={() => {
            setOrderSubmitted(false);
            if (typeof setPage === 'function') setPage('home');
          }}
        >
          Back to home
        </button>
      </main>
    );
  }

  if (!cart.length)
    return (
      <main className="page empty">
        <ShoppingBag size={48} />
        <h1>Your cart is empty.</h1>
        <p>Explore our collection and add products you like.</p>
        <button className="primary-btn" onClick={() => setPage('shop')}>
          Start shopping
        </button>
      </main>
    );

  return (
    <main className="page">
      <div className="page-intro compact">
        <span className="kicker">YOUR BAG</span>
        <h1>Shopping cart.</h1>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((i) => (
            <article className="cart-item" key={i.id}>
              {/* Image Size Fixed to 120px with original classes */}
              <img 
                src={i.image} 
                alt={i.name} 
                style={{ width: '120px', height: '120px', minWidth: '120px', objectFit: 'cover', borderRadius: '12px' }} 
              />
              <div className="cart-main">
                <small>{i.category}</small>
                <h3>{i.name}</h3>
                <strong>AED {i.price}</strong>
              </div>
              <div className="qty-control">
                <button onClick={() => updateQty(i.id, i.qty - 1)}>
                  <Minus size={15} />
                </button>
                <b>{i.qty}</b>
                <button onClick={() => updateQty(i.id, i.qty + 1)}>
                  <Plus size={15} />
                </button>
              </div>
              <button className="remove-btn" onClick={() => remove(i.id)}>
                <Trash2 size={18} />
              </button>
            </article>
          ))}
        </div>
        
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div>
            <span>Subtotal</span>
            <b>AED {total}</b>
          </div>
          <div>
            <span>Delivery</span>
            <span>Free / Standard</span>
          </div>
          <hr />
          <div className="total">
            <strong>Total</strong>
            <strong>AED {total}</strong>
          </div>

          {/* Form inside your original layout */}
          <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px' }}
            />
            <input
              type="text"
              required
              placeholder="Phone Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px' }}
            />
            <textarea
              required
              rows="2"
              placeholder="Delivery Address *"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px' }}
            ></textarea>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', backgroundColor: '#fff' }}
            >
              <option value="Dubai">Dubai</option>
              <option value="Abu Dhabi">Abu Dhabi</option>
              <option value="Sharjah">Sharjah</option>
              <option value="Ajman">Ajman</option>
              <option value="Ras Al Khaimah">Ras Al Khaimah</option>
            </select>

            <button type="submit" disabled={isSubmitting} className="primary-btn wide" style={{ marginTop: '8px' }}>
              {isSubmitting ? 'Placing Order...' : 'Confirm & Place Order'} <ArrowRight size={18} />
            </button>
          </form>

          <button className="text-link" onClick={() => setPage('shop')} style={{ marginTop: '12px' }}>
            Continue shopping
          </button>
        </aside>
      </div>
    </main>
  );
}