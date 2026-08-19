import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatAED } from '../../utils/currency';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">

      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img
          src={product.image}
          alt={product.name}
        />

        <span className="badge">
          {product.badge}
        </span>
      </Link>

      <div className="product-info">

        <div className="product-rating">
          <Star
            size={14}
            fill="currentColor"
          />
          {product.rating}
        </div>

        <div className="product-category">
          {product.category}
        </div>

        <Link to={`/product/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">

          <div>
            <strong>
              {formatAED(product.price)}
            </strong>

            <del>
              {formatAED(product.oldPrice)}
            </del>
          </div>

          <button
            className="add-cart"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={17} />
            Add
          </button>

        </div>

      </div>

    </article>
  );
}