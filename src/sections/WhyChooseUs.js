import { ShieldCheck, Clock, MessageSquareText, Users, BadgeCheck, TrendingUp } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";

const REASONS = [
  { icon: BadgeCheck, title: "Quality Focus", description: "Every product and service is held to a high, consistent standard." },
  { icon: Clock, title: "Reliable Service", description: "Dependable execution our partners can plan around with confidence." },
  { icon: MessageSquareText, title: "Transparent Communication", description: "Clear, honest communication at every stage of a business relationship." },
  { icon: Users, title: "Customer First", description: "Decisions are made with our customers' long-term interests in mind." },
  { icon: ShieldCheck, title: "Professional Approach", description: "A structured, professional way of doing business, every time." },
  { icon: TrendingUp, title: "Long-Term Partnerships", description: "We invest in relationships built to grow over years, not transactions." },
];

function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 md:py-32 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="Why Us"
          title="Why Choose JK Bros Trading?"
          description="What sets our approach apart when it comes to business relationships."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-14">
          {REASONS.map((reason, i) => (
            <StatCard key={reason.title} index={i} {...reason} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
