import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../services/orderService';
import { useCart } from '../context/CartContext';
import { formatAED } from '../utils/currency';

export default function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    subtotal,
    shipping,
    clearCart,
  } = useCart();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    emirate: 'Dubai',
    address: '',
  });

  const [status, setStatus] = useState('');

  if (!cart.length) {
    return (
      <section className="section">
        <div className="container empty-state">
          Your cart is empty.
        </div>
      </section>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setStatus('Saving order...');

    try {
      const { id } = await createOrder({
        customer: form,
        items: cart,
        subtotal,
        shipping,
        total: subtotal + shipping,
        status: 'pending',
      });

      clearCart();

      navigate('/shop', {
        state: {
          orderId: id,
        },
      });
    } catch {
      setStatus(
        'Unable to place order. Please try again.'
      );
    }
  };

  return (
    <section className="section checkout">
      <div className="container">

        <div className="section-title">
          <span>CHECKOUT</span>
          <h2>Complete your order.</h2>
        </div>

        <form
          onSubmit={submit}
          className="checkout-grid"
        >
          <div className="form-card">

            <div className="form-grid">

              <label>
                Full name
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Phone
                <input
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value,
                    })
                  }
                  placeholder="+971 5X XXX XXXX"
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Emirate
                <select
                  value={form.emirate}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      emirate: e.target.value,
                    })
                  }
                >
                  <option>Dubai</option>
                  <option>Abu Dhabi</option>
                  <option>Sharjah</option>
                  <option>Ajman</option>
                  <option>Ras Al Khaimah</option>
                  <option>Fujairah</option>
                  <option>Umm Al Quwain</option>
                </select>
              </label>

              <label className="full">
                Delivery address
                <textarea
                  required
                  rows="5"
                  value={form.address}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      address: e.target.value,
                    })
                  }
                />
              </label>

            </div>

            <div className="cash-note">
              <strong>Payment</strong>
              <span>
                Cash on delivery / payment method can be
                connected later.
              </span>
            </div>

            {status && (
              <p className="form-status">
                {status}
              </p>
            )}

            <button
              className="btn btn-primary"
              type="submit"
            >
              Place order
            </button>

          </div>

          <aside className="summary">
            <h3>Order summary</h3>

            {cart.map((i) => (
              <div key={i.id}>
                <span>
                  {i.name} × {i.quantity}
                </span>

                <strong>
                  {formatAED(i.price * i.quantity)}
                </strong>
              </div>
            ))}

            <hr />

            <div>
              <span>Shipping</span>

              <strong>
                {shipping
                  ? formatAED(shipping)
                  : 'FREE'}
              </strong>
            </div>

            <div className="summary-total">
              <span>Total</span>

              <strong>
                {formatAED(subtotal + shipping)}
              </strong>
            </div>

          </aside>
        </form>

      </div>
    </section>
  );
}