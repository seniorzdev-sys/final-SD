import SplitHeading from "./SplitHeading";

export default function SectionHeading({ title, text, align = "left", as = "h2" }) {
  return (
    <div className={`section-heading align-${align}`}>
      <SplitHeading as={as}>{title}</SplitHeading>
      {text && (
        <p className="lead" data-reveal>
          {text}
        </p>
      )}
    </div>
  );
}
