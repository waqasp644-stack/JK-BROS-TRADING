import { motion } from "framer-motion";

/**
 * Consistent section heading used across the site.
 * eyebrow: small label above the heading (e.g. "WHAT WE DO")
 */
function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col gap-4 max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span className="text-xs font-semibold tracking-[0.25em] text-gold-500 uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight text-ivory">
        {title}
      </h2>
      {description && (
        <p className="text-muted text-base md:text-lg leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
