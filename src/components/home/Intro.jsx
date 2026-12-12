import Link from "next/link";
import ImageReveal from "@/src/components/common/ImageReveal";
import SplitHeading from "@/src/components/common/SplitHeading";
import Icon from "@/src/components/common/Icon";

export default function Intro() {
  return (
    <section className="section intro">
      <div className="container intro-grid">
        <div className="intro-media">
          <ImageReveal src="/images/optimized/intro-team.webp" alt="Illustrative software engineering studio with developers at dual-monitor workstations" ratio="16 / 10" sizes="(max-width: 960px) 92vw, 560px" parallax={0.05} className="media-lg" />
        </div>
        <div className="intro-copy">

          <SplitHeading as="h2">Your Technology Partner for Sustainable Growth.</SplitHeading>
          <p className="lead" data-reveal>
            We help startups and established businesses translate complex requirements into reliable digital products. Our approach brings software engineering, product strategy and design together, with a focus on performance, accessibility and maintainability.
          </p>
          <p data-reveal>We begin by understanding your objectives and users, then define a practical development roadmap that connects every technical decision to business value.</p>
          <Link href="/about" className="text-link" data-reveal>
            More about Seniorz Dev <Icon name="ArrowRight" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
