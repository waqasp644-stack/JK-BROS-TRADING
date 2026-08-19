import Hero from '../components/home/Hero';
import CategoryStrip from '../components/home/CategoryStrip';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import ProductCard from '../components/products/ProductCard';
import WhyUs from '../components/home/WhyUs';
import { products } from '../data/products';

export default function Home() {
  return (
    <>
      <Hero />

      <CategoryStrip />

      <section className="section">
        <div className="container">

          <div className="section-row">
            <SectionTitle
              eyebrow="FEATURED PRODUCTS"
              title="Popular picks for UAE customers."
              text="Sample products are included now. Later, the same cards can be loaded directly from Firebase."
            />

            <Button to="/shop" variant="secondary">
              View all products
            </Button>
          </div>

          <div className="product-grid">
            {products.slice(0, 3).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
              />
            ))}
          </div>

        </div>
      </section>

      <WhyUs />

      <section className="section promo">
        <div className="container promo-card">

          <div>
            <span className="eyebrow">
              SIMPLE & TRANSPARENT
            </span>

            <h2>
              Free delivery on orders above <em>د.إ 250</em>
            </h2>

            <p>
              Make the shopping experience easy from product
              discovery to checkout.
            </p>
          </div>

          <Button to="/shop">
            Start Shopping
          </Button>

        </div>
      </section>
    </>
  );
}