import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function ServiceCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group relative glass rounded-2xl p-8 overflow-hidden transition-colors duration-300 hover:border-gold-500/40"
    >
      {/* subtle glow that appears on hover */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gold-500/0 group-hover:bg-gold-500/10 blur-3xl transition-all duration-500" />

      <div className="relative flex items-center justify-between mb-6">
        <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-400 group-hover:bg-gold-500/20 transition-colors duration-300">
          <Icon size={22} strokeWidth={1.75} />
        </div>
        <ArrowUpRight
          size={18}
          className="text-muted opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-gold-400 transition-all duration-300"
        />
      </div>

      <h3 className="text-lg font-semibold text-ivory mb-2 font-display">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default ServiceCard;
