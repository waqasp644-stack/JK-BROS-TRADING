import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { categories } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import SectionTitle from '../components/common/SectionTitle';

export default function Shop() {
  const { products, loading, error } = useProducts();

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, category, search]);

  return (
    <section className="section shop-page">
      <div className="container">

        <SectionTitle
          eyebrow="SHOP"
          title="Find what you need."
          text="Browse our current collection. Product management can later be moved fully into Firebase."
        />

        <div className="shop-tools">

          <div className="search-box">
            <Search size={18} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
            />
          </div>

          <div className="filters">
            {categories.map((c) => (
              <button
                className={category === c ? 'active' : ''}
                onClick={() => setCategory(c)}
                key={c}
              >
                {c}
              </button>
            ))}
          </div>

        </div>

        {loading ? (
          <div className="empty-state">
            Loading products...
          </div>
        ) : error ? (
          <div className="empty-state">
            {error}
          </div>
        ) : filtered.length ? (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No products found.
          </div>
        )}

      </div>
    </section>
  );
}