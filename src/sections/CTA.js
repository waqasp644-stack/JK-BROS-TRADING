import { motion } from "framer-motion";
import Button from "../components/Button";

function CTA() {
  return (
    <section className="relative py-24 md:py-28 bg-navy-950 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative max-w-5xl mx-auto px-6 lg:px-10"
      >
        <div className="relative rounded-3xl glass shadow-glow overflow-hidden px-8 py-16 md:px-16 md:py-20 text-center">
          {/* animated ambient background */}
          <motion.div
            className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-gold-500/15 blur-[110px]"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-gold-500/10 blur-[110px]"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          <div className="relative">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-ivory mb-5 leading-tight">
              Let's Build Something{" "}
              <span className="text-gradient-gold">Valuable Together.</span>
            </h2>
            <p className="text-muted text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Have a business requirement or looking for a reliable trading partner?
              Get in touch with JK Bros Trading.
            </p>
            <Button
              variant="primary"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Contact JK Bros Trading
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default CTA;
