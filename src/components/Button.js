import { motion } from "framer-motion";

/**
 * Reusable premium button.
 * variant: "primary" (gold filled) | "ghost" (outline/glass)
 */
function Button({ children, variant = "primary", onClick, type = "button", className = "" }) {
  const base =
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold-500";

  const styles = {
    primary: "bg-gold-gradient text-navy-950 hover:brightness-110 shadow-glow",
    ghost: "glass text-ivory hover:border-gold-500/50 hover:text-gold-300",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export default Button;
