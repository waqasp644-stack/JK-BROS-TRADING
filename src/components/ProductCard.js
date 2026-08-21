import { motion } from "framer-motion";

function ProductCard({ product, index = 0 }) {
  const { name, category, description, image } = product;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group glass rounded-2xl overflow-hidden transition-colors duration-300 hover:border-gold-500/40"
    >
      <div className="relative h-52 overflow-hidden bg-navy-800">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full glass text-gold-300">
          {category}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-ivory mb-2 font-display">{name}</h3>
        <p className="text-sm text-muted leading-relaxed mb-5">{description}</p>
        <button className="text-sm font-semibold text-gold-400 hover:text-gold-300 transition-colors duration-300 inline-flex items-center gap-1.5">
          View Details
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </motion.div>
  );
}

export default ProductCard;
