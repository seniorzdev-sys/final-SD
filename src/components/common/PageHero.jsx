import SplitHeading from "./SplitHeading";
import ImageReveal from "./ImageReveal";
import Button from "./Button";

export default function PageHero({ title, text, children, image, imageAlt, eyebrow, primary, secondary, caption }) {
  return (
    <section className={`page-hero${image ? " page-hero-immersive" : ""}`}>
      <div className={`container${image ? " page-hero-grid" : ""}`}>
        <div className="page-hero-copy">
          {eyebrow && <p className="page-hero-eyebrow" data-reveal>{eyebrow}</p>}
          <SplitHeading as="h1" className="page-title">{title}</SplitHeading>
          {text && <p className="lead page-lead" data-reveal>{text}</p>}
          {(primary || secondary) && <div className="hero-actions page-hero-actions" data-reveal>
            {primary && <Button href={primary.href}>{primary.label}</Button>}
            {secondary && <Button href={secondary.href} variant="ghost">{secondary.label}</Button>}
          </div>}
          {children}
        </div>
        {image && <figure className="page-hero-figure" data-hero-media>
          <ImageReveal src={image} alt={imageAlt} ratio="16 / 10" sizes="(max-width: 860px) 94vw, (max-width: 1250px) 50vw, 650px" priority reveal={false} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>}
      </div>
    </section>
  );
}
