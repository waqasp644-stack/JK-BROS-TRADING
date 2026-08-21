import { motion } from "framer-motion";

function StatCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="flex flex-col items-start gap-4 p-6"
    >
      <div className="w-11 h-11 rounded-lg bg-gold-500/10 flex items-center justify-center text-gold-400">
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <h3 className="text-base font-semibold text-ivory font-display">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default StatCard;
