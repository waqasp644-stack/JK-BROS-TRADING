import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Services"
          description="A focused set of services built around quality, reliability, and long-term business value."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {services.map((service, i) => (
            <ServiceCard key={service.title} index={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
