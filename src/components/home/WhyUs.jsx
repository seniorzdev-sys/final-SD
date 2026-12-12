import ImageReveal from "@/src/components/common/ImageReveal";
import SectionHeading from "@/src/components/common/SectionHeading";
import { WHY_US } from "@/src/data/site";

export default function WhyUs() {
  return (
    <section className="section why">
      <div className="container why-grid">
        <div className="why-heading">
          <SectionHeading title="More Than Developers. Partners in Your Progress." text="Principles we hold ourselves to on every engagement." />
          <ImageReveal src="/images/optimized/why-team.webp" alt="Illustrative engineering team collaborating around a laptop in a meeting room" ratio="4 / 3" sizes="(max-width: 960px) 92vw, 42vw" parallax={0.05} className="why-media" />
        </div>
        <ul className="why-list" data-reveal-group>
          {WHY_US.map((w) => (
            <li key={w.title} data-reveal-item>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
