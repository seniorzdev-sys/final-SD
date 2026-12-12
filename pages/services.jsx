import Link from "next/link";
import ImageReveal from "@/src/components/common/ImageReveal";
import CtaBanner from "@/src/components/common/CtaBanner";
import Icon from "@/src/components/common/Icon";
import PageHero from "@/src/components/common/PageHero";
import Seo from "@/src/components/common/Seo";
import SplitHeading from "@/src/components/common/SplitHeading";
import Layout from "@/src/components/layout/Layout";
import { SERVICES } from "@/src/data/site";
import { SERVICE_OPTIONS } from "@/src/utils/validate";

// Map each service to its matching contact-form option.
const FORM_VALUE = Object.fromEntries(SERVICES.map((s, i) => [s.slug, SERVICE_OPTIONS[i]]));

export default function Services() {
  return (
    <Layout>
      <Seo title="Services" path="/services" description="Web development, mobile apps, AI and automation, cloud and backend engineering, UI/UX design, e-commerce and SEO from Seniorz Dev." />
      <PageHero
        eyebrow="OUR SERVICES"
        title="Engineering solutions for every stage of your business."
        text="Build a stronger digital foundation with custom web platforms, mobile experiences, intelligent automation and scalable infrastructure. We connect product design, engineering and digital growth to deliver solutions shaped around your goals."
        image="/images/optimized/hero-services.webp"
        imageAlt="Illustrative software engineering workstation with a business dashboard, source code and mobile application"
        primary={{ href: "#service-list", label: "Explore Our Capabilities" }}
        secondary={{ href: "/contact", label: "Discuss Your Project" }}
        caption="Digital products · Intelligent systems · Scalable engineering"
      />
      <div className="container" id="service-list">
        {SERVICES.map((s, i) => (
          <section className={`service-detail${i % 2 ? " flip" : ""}`} id={s.slug} key={s.slug}>
            <div className="service-detail-head">
              <div className="service-icon" data-reveal>
                <Icon name={s.icon} size={28} />
              </div>
              <SplitHeading as="h2">{s.title}</SplitHeading>
              <ImageReveal src={s.image} alt={s.imageAlt} ratio="16 / 10" sizes="(max-width: 860px) 92vw, 440px" className="detail-media" />
            </div>
            <div className="service-detail-body">
              <h3 data-reveal>{s.headline}</h3>
              <p className="lead" data-reveal>
                {s.detail}
              </p>
              <h3 data-reveal>Core capabilities</h3>
              <ul className="check-list" data-reveal-group>
                {s.items.map((it) => (
                  <li key={it} data-reveal-item>
                    <Icon name="Check" size={18} />
                    {it}
                  </li>
                ))}
              </ul>
              <h3 data-reveal>Business benefits</h3>
              <ul className="check-list" data-reveal-group>
                {s.benefits.map((benefit) => <li key={benefit} data-reveal-item><Icon name="Check" size={18} />{benefit}</li>)}
              </ul>
              <Link href={{ pathname: "/contact", query: { service: FORM_VALUE[s.slug] } }} className="text-link" data-reveal>
                {s.cta} <Icon name="ArrowRight" size={18} />
              </Link>
            </div>
          </section>
        ))}
      </div>
      <CtaBanner />
    </Layout>
  );
}
