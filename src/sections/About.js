import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const POINTS = ["Quality", "Reliability", "Transparency", "Customer Satisfaction", "Long-Term Relationships"];

function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Visual card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative h-[340px] md:h-[420px] rounded-3xl glass shadow-card overflow-hidden order-2 lg:order-1"
        >
          <div className="absolute inset-0 bg-gold-gradient opacity-[0.06]" />
          <div className="absolute -bottom-10 -right-10 w-56 h-56 rounded-full bg-gold-500/10 blur-3xl" />
          <div className="relative h-full flex flex-col justify-end p-10">
            <span className="text-6xl font-display font-bold text-gradient-gold mb-2">JK</span>
            <p className="text-sm text-muted max-w-xs">
              A trading company built on quality relationships and dependable execution.
            </p>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <span className="text-xs font-semibold tracking-[0.25em] text-gold-500 uppercase mb-4 block">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-ivory mb-6 leading-tight">
            About JK Bros Trading
          </h2>
          <p className="text-muted leading-relaxed mb-6">
            JK Bros Trading is focused on creating reliable business opportunities
            through quality products, professional service, and strong customer
            relationships. We work closely with our partners to understand their
            needs and deliver dependable outcomes, every time.
          </p>
          <p className="text-muted leading-relaxed mb-8">
            Our approach is simple: build trust through consistency, communicate
            with transparency, and treat every partnership as a long-term
            relationship rather than a single transaction.
          </p>

          <ul className="grid grid-cols-2 gap-4">
            {POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-ivory/90">
                <CheckCircle2 size={18} className="text-gold-400 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
