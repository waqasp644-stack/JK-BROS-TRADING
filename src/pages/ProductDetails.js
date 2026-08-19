import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingCart, Star } from 'lucide-react';
import { products } from '../data/products';
import { formatAED } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function ProductDetails() {
  const { id } = useParams();
  const p = products.find((x) => x.id === id);

  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  if (!p) {
    return (
      <section className="section">
        <div className="container empty-state">
          Product not found.
          <Link to="/shop">Back to shop</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section details">
      <div className="container">

        <Link className="back-link" to="/shop">
          <ArrowLeft size={17} />
          Back to shop
        </Link>

        <div className="detail-grid">

          <div className="detail-image">
            <img src={p.image} alt={p.name} />
          </div>

          <div className="detail-copy">

            <span className="product-category">
              {p.category}
            </span>

            <h1>{p.name}</h1>

            <div className="detail-rating">
              <Star size={16} fill="currentColor" />
              {p.rating} · {p.stock} in stock
            </div>

            <p>{p.description}</p>

            <div className="detail-price">
              <strong>{formatAED(p.price)}</strong>
              <del>{formatAED(p.oldPrice)}</del>
            </div>

            <div className="qty-row">

              <div className="qty">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                >
                  <Minus size={16} />
                </button>

                <span>{qty}</span>

                <button
                  onClick={() => setQty(qty + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                className="btn btn-primary"
                onClick={() => addToCart(p, qty)}
              >
                <ShoppingCart size={18} />
                Add to cart
              </button>

            </div>

            <div className="detail-note">
              Secure checkout · UAE delivery · AED pricing
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}