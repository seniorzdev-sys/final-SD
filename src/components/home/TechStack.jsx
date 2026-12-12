import ImageReveal from "@/src/components/common/ImageReveal";
import SectionHeading from "@/src/components/common/SectionHeading";
import { TECH } from "@/src/data/site";

export default function TechStack() {
  return (
    <section className="section tech">
      <div className="container">
        <SectionHeading title="Modern Technologies. Meaningful Solutions." text="Potential technology options, selected according to product requirements, performance expectations and project scope." />
        <ImageReveal src="/images/optimized/tech-banner.webp" alt="Seniorz Dev website on a laptop surrounded by floating labels for mobile, UI/UX, cloud and support services" ratio="3.6 / 1" sizes="(max-width: 1240px) 92vw, 1200px" parallax={0.06} className="tech-banner" overlay />
        <div className="tech-table" data-reveal-group>
          {TECH.map((t) => (
            <div className="tech-row" key={t.group} data-reveal-item>
              <h3>{t.group}</h3>
              <ul>
                {t.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
