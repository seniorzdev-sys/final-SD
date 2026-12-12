import Button from "./Button";
import SplitHeading from "./SplitHeading";

export default function CtaBanner({ title = "Let's Build Something That Makes a Difference.", text = "Whether you are launching a new product or modernizing an existing platform, we can help you define a practical next step.", cta = "Start Your Project" }) {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-banner" data-reveal>
          <div>
            <SplitHeading as="h2">{title}</SplitHeading>
            <p>{text}</p>
          </div>
          <Button href="/contact">{cta}</Button>
        </div>
      </div>
    </section>
  );
}
