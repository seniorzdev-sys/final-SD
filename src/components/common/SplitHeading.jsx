import { Fragment } from "react";

// Headline whose words are individually masked so GSAP can reveal them.
// The full text stays available to assistive tech via a visually hidden copy.
export default function SplitHeading({ as: Tag = "h2", children, className = "" }) {
  const text = String(children);
  const words = text.split(" ");
  return (
    <Tag className={className} data-split>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={`${w}-${i}`}>
            <span className="word">
              <span className="word-inner">{w}</span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
