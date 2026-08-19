import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatAED } from '../utils/currency';
import Button from '../components/common/Button';

export default function Cart() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    shipping,
  } = useCart();

  const total = subtotal + shipping;

  return (
    <section className="section cart-page">
      <div className="container">

        <div className="section-title">
          <span>YOUR CART</span>
          <h2>Review your order.</h2>
        </div>

        {!cart.length ? (
          <div className="empty-state">
            <h3>Your cart is empty.</h3>

            <p>
              Add a few products and come back here.
            </p>

            <Button to="/shop">
              Continue shopping
              <ArrowRight size={17} />
            </Button>
          </div>
        ) : (
          <div className="cart-layout">

            <div className="cart-items">
              {cart.map((item) => (
                <div
                  className="cart-item"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt=""
                  />

                  <div className="cart-item-main">

                    <Link to={`/product/${item.id}`}>
                      <h3>{item.name}</h3>
                    </Link>

                    <span>
                      {item.category}
                    </span>

                    <div className="qty">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1
                          )
                        }
                      >
                        <Minus size={15} />
                      </button>

                      <b>{item.quantity}</b>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1
                          )
                        }
                      >
                        <Plus size={15} />
                      </button>

                    </div>
                  </div>

                  <strong>
                    {formatAED(
                      item.price * item.quantity
                    )}
                  </strong>

                  <button
                    className="remove"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                    aria-label="Remove"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <aside className="summary">
              <h3>Order summary</h3>

              <div>
                <span>Subtotal</span>
                <strong>
                  {formatAED(subtotal)}
                </strong>
              </div>

              <div>
                <span>Shipping</span>
                <strong>
                  {shipping === 0
                    ? 'FREE'
                    : formatAED(shipping)}
                </strong>
              </div>

              <hr />

              <div className="summary-total">
                <span>Total</span>
                <strong>
                  {formatAED(total)}
                </strong>
              </div>

              <Button to="/checkout">
                Proceed to checkout
                <ArrowRight size={17} />
              </Button>

              <small>
                Free delivery above د.إ 250.
              </small>
            </aside>

          </div>
        )}

      </div>
    </section>
  );
}