import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";

const STEPS = [
  { number: "01", title: "Connect", description: "Get in touch with us." },
  { number: "02", title: "Understand", description: "We understand your requirements." },
  { number: "03", title: "Source", description: "We identify suitable products or solutions." },
  { number: "04", title: "Deliver", description: "We focus on reliable execution." },
  { number: "05", title: "Grow", description: "We build long-term business relationships." },
];

function Process() {
  return (
    <section className="relative py-24 md:py-32 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="How We Work"
          title="Our Business Process"
          description="A simple, five-step process that keeps every partnership moving forward."
        />

        <div className="relative mt-16">
          {/* connecting line — vertical on mobile, horizontal on desktop */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-white/10 lg:left-0 lg:right-0 lg:top-5 lg:bottom-auto lg:h-px lg:w-auto" />

          <div className="flex flex-col lg:flex-row lg:justify-between gap-10 lg:gap-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-4 lg:text-center lg:max-w-[190px] pl-14 lg:pl-0"
              >
                <span className="absolute left-0 lg:static w-10 h-10 rounded-full bg-navy-900 border border-gold-500/40 flex items-center justify-center text-sm font-bold text-gold-400 font-display shrink-0 z-10">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ivory mb-1.5 font-display">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;
