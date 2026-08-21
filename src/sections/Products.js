import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function Products() {
  return (
    <section id="products" className="relative py-24 md:py-32 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="Our Range"
          title="Explore Our Products"
          description="A preview of our product categories — full details will be added soon."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
