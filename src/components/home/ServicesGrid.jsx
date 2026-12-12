import Button from "@/src/components/common/Button";
import SectionHeading from "@/src/components/common/SectionHeading";
import ServiceCard from "@/src/components/common/ServiceCard";
import { SERVICES } from "@/src/data/site";

export default function ServicesGrid() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="split-heading">
          <SectionHeading title="End-to-End Digital Solutions. Built Around Your Business." text="Seven focused disciplines, one accountable team." />
          <div data-reveal>
            <Button href="/services" variant="ghost">
              All services
            </Button>
          </div>
        </div>
        <div className="service-grid premium-bento" data-reveal-group>
          {SERVICES.map((s, index) => (
            <ServiceCard key={s.slug} service={s} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
