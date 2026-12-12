import ImageReveal from "@/src/components/common/ImageReveal";
import SectionHeading from "@/src/components/common/SectionHeading";
import { PROCESS } from "@/src/data/site";

export default function Process() {
  return (
    <section className="section process">
      <div className="container process-grid">
        <div className="process-heading">
          <SectionHeading title="From Vision to Reality. With Clarity at Every Step." text="From discovery and interactive prototypes to tested software and release planning, our five-stage process keeps decisions visible and delivery focused." />
          <ImageReveal src="/images/optimized/process-workstation.webp" alt="Illustrative software development workstation showing the five product delivery stages, prototypes, code and deployment checks" ratio="4 / 3" sizes="(max-width: 960px) 92vw, 42vw" className="process-media" />
        </div>
        <ol className="process-steps" data-process>
          <span className="process-rail" aria-hidden="true">
            <span className="process-line" data-process-line />
          </span>
          {PROCESS.map((p, i) => (
            <li key={p.title} className="process-step" data-process-step>
              <span className="step-num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
