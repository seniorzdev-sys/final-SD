import ImageReveal from "@/src/components/common/ImageReveal";
import CtaBanner from "@/src/components/common/CtaBanner";
import PageHero from "@/src/components/common/PageHero";
import SectionHeading from "@/src/components/common/SectionHeading";
import Seo from "@/src/components/common/Seo";
import Layout from "@/src/components/layout/Layout";
import Process from "@/src/components/home/Process";
import { VALUES } from "@/src/data/site";

export default function About() {
  return (
    <Layout>
      <Seo title="About" path="/about" description="Learn how Seniorz Dev combines design, engineering and strategy to build reliable digital products for ambitious businesses." />
      <PageHero
        eyebrow="ABOUT SENIORZ DEV"
        title="Technology built with purpose. People behind every solution."
        text="Great software starts with understanding people and business challenges. We bring product thinking, collaborative design and dependable engineering together to turn complex requirements into practical digital experiences."
        image="/images/optimized/hero-about.webp"
        imageAlt="Illustrative engineering team collaborating in a modern software development studio"
        primary={{ href: "#our-approach", label: "Discover Our Approach" }}
        secondary={{ href: "/contact", label: "Meet Your Next Technology Partner" }}
        caption="Illustrative studio scene · Strategy, design and engineering"
      />
      <section className="section tight page-content-screen" id="our-approach">
        <div className="container intro-grid">
          <div className="intro-copy">
            <SectionHeading title="Strategy, design and engineering working together." />
            <p data-reveal>We start by understanding what your business needs to achieve and how people will use your product. Designers and engineers work toward a shared plan, turning requirements into prototypes, technical decisions and maintainable software.</p>
            <p data-reveal>Our mission is to make technology useful, dependable and intuitive. Our vision is to build lasting technology partnerships that help ambitious businesses adapt, innovate and grow.</p>
          </div>
          <div className="intro-media about-media">
            <ImageReveal src="/images/optimized/about-portrait.webp" alt="Illustrative software studio scene with colleagues collaborating on a laptop" ratio="4 / 5" sizes="(max-width: 960px) 80vw, 460px" parallax={0.05} />
          </div>
        </div>
      </section>
      <section className="section tight page-content-screen">
        <div className="container">
          <SectionHeading title="The principles behind our work." />
          <div className="collab-grid four" data-reveal-group>
            {VALUES.map((v) => (
              <div className="collab-item" key={v.title} data-reveal-item>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <CtaBanner />
    </Layout>
  );
}
