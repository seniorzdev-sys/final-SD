import Link from "next/link";
import Icon from "./Icon";
import ImageReveal from "./ImageReveal";

// Concept previews shown in a browser mockup or a device-style frame.
export default function ProjectCard({ project }) {
  const browser = project.kind === "browser";
  return (
    <article className="project-card" data-reveal-item>
      <div className={`mockup ${browser ? "mockup-browser" : "mockup-device"}`}>
        {browser && (
          <div className="browser-bar" aria-hidden="true">
            <i /> <i /> <i />
            <span className="browser-url" />
          </div>
        )}
        {!browser && (
          <div className="device-bar" aria-hidden="true">
            <span />
          </div>
        )}
        <ImageReveal src={project.image} alt={project.imageAlt} ratio="374 / 245" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 380px" className="mockup-screen" />
      </div>
      <div className="project-meta">
        <span className="badge">Concept preview</span>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <span className="project-cat">{project.category}</span>
        <details className="concept-detail"><summary>Explore the concept</summary><p>{project.approach}</p><Link className="text-link" href="/contact">Discuss a similar project <Icon name="ArrowUpRight" size={16}/></Link></details>
      </div>
    </article>
  );
}
