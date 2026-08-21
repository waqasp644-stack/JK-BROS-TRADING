import { motion } from "framer-motion";
import Button from "../components/Button";

// Fixed node positions for the "connections" network graphic —
// deliberately abstract, representing trade/business links (the brand's core idea)
const NODES = [
  { x: 60, y: 40 }, { x: 200, y: 90 }, { x: 340, y: 30 },
  { x: 120, y: 180 }, { x: 300, y: 200 }, { x: 220, y: 300 },
  { x: 80, y: 320 }, { x: 360, y: 340 },
];

const LINES = [
  [0, 1], [1, 2], [1, 3], [3, 4], [4, 2], [3, 5], [5, 6], [4, 7], [5, 7],
];

function NetworkGraphic() {
  return (
    <motion.svg
      viewBox="0 0 420 420"
      className="w-full h-full"
      initial="hidden"
      animate="visible"
    >
      {/* connecting lines draw themselves on load */}
      {LINES.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={NODES[a].x}
          y1={NODES[a].y}
          x2={NODES[b].x}
          y2={NODES[b].y}
          stroke="url(#lineGradient)"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 1.2, delay: 0.5 + i * 0.08, ease: "easeInOut" }}
        />
      ))}

      {/* glowing nodes float gently forever */}
      {NODES.map((node, i) => (
        <motion.circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={i % 3 === 0 ? 6 : 4}
          fill={i % 3 === 0 ? "#e3c667" : "#c9a227"}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { duration: 0.5, delay: i * 0.1 },
            scale: { duration: 0.5, delay: i * 0.1 },
            y: { duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
          }}
        />
      ))}

      <defs>
        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e3c667" />
          <stop offset="100%" stopColor="#c9a227" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-navy-900"
    >
      {/* grid background */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_20%,transparent_100%)]" />

      {/* ambient gradient blobs */}
      <motion.div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-gold-500/10 blur-[120px]"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold-500/5 blur-[120px]"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Text column */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.25em] text-gold-500 uppercase mb-6"
          >
            JK Bros Trading
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] text-ivory mb-6"
          >
            Building Connections.{" "}
            <span className="text-gradient-gold">Creating Opportunities.</span>{" "}
            Growing Together.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-muted text-lg leading-relaxed max-w-xl mb-10"
          >
            JK Bros Trading connects quality products, reliable services, and
            trusted business relationships to create long-term value.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              variant="primary"
              onClick={() =>
                document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Our Business
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact Us
            </Button>
          </motion.div>
        </div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="relative h-[380px] md:h-[440px] hidden lg:block"
        >
          <div className="absolute inset-0 glass rounded-3xl shadow-card" />
          <div className="relative w-full h-full p-8">
            <NetworkGraphic />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
