import SectionHeading from "@/src/components/common/SectionHeading";
import { COLLABORATION } from "@/src/data/site";

export default function Collaboration() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading title="Flexible partnerships for every stage of growth." text="Choose a delivery model aligned with your business objectives, timeline and technical needs." />
        <div className="collab-grid" data-reveal-group>
          {COLLABORATION.map((c) => (
            <div className="collab-item" key={c.title} data-reveal-item>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
