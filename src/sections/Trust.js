import { Sparkles, ShieldCheck, Users, TrendingUp } from "lucide-react";
import StatCard from "../components/StatCard";

// Principle-based cards — deliberately no invented numeric stats (e.g. "10,000+ customers")
const TRUST_POINTS = [
  { icon: Sparkles, title: "Quality First", description: "Committed to maintaining high standards." },
  { icon: ShieldCheck, title: "Reliable Service", description: "Focused on dependable business relationships." },
  { icon: Users, title: "Customer Focused", description: "We prioritize long-term customer satisfaction." },
  { icon: TrendingUp, title: "Growth Mindset", description: "Always looking for better opportunities." },
];

function Trust() {
  return (
    <section className="relative py-16 md:py-20 bg-navy-950 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {TRUST_POINTS.map((point, i) => (
            <StatCard key={point.title} index={i} {...point} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trust;
