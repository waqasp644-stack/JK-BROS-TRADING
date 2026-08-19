import {
  BriefcaseBusiness,
  Home as HomeIcon,
  Luggage,
  Package,
} from 'lucide-react';

const items = [
  ['Office', BriefcaseBusiness],
  ['Home', HomeIcon],
  ['Travel', Luggage],
  ['Bags', Package],
];

export default function CategoryStrip() {
  return (
    <section className="category-strip">
      <div className="container category-grid">
        {items.map(([name, Icon]) => (
          <a
            href={`/shop?category=${name}`}
            key={name}
          >
            <span>
              <Icon size={21} />
            </span>

            <strong>{name}</strong>

            <small>
              Explore collection
            </small>
          </a>
        ))}
      </div>
    </section>
  );
}