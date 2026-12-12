import Link from "next/link";
import Icon from "./Icon";
import ImageReveal from "./ImageReveal";

// Image-led card with a pointer-following spotlight (CSS variables only, no layout work).
export default function ServiceCard({ service, index }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article className="service-card" onPointerMove={onMove} data-reveal-item>
      <ImageReveal src={service.image} alt={service.imageAlt} ratio="16 / 9" sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, (max-width: 1800px) 48vw, 880px" className="card-media" overlay />
      <div className="card-body">
        <div className="service-card-meta">
        {Number.isInteger(index) && <span className="service-index">{String(index + 1).padStart(2, "0")} / DISCIPLINE</span>}
        <div className="service-icon">
          <Icon name={service.icon} size={22} />
        </div>
        </div>
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <ul className="card-tags">
          {service.items.slice(0, 3).map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <Link href={`/services#${service.slug}`} className="card-link" aria-label={`Learn more about ${service.title}`}>
          Learn more <Icon name="ArrowRight" size={16} />
        </Link>
      </div>
    </article>
  );
}
