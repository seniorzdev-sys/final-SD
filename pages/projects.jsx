import Link from "next/link";
import CtaBanner from "@/src/components/common/CtaBanner";
import PageHero from "@/src/components/common/PageHero";
import ProjectCard from "@/src/components/common/ProjectCard";
import Seo from "@/src/components/common/Seo";
import Layout from "@/src/components/layout/Layout";
import { PROJECTS } from "@/src/data/site";

export default function Projects() {
  return (
    <Layout>
      <Seo title="Projects" path="/projects" description="Interface concepts from the Seniorz Dev studio. Verified client case studies will be published here." />
      <PageHero
        eyebrow="SELECTED WORK"
        title="From ambitious ideas to purposeful digital experiences."
        text="Explore our studio concepts across business analytics, travel booking and customer-facing websites. Each concept illustrates how clear interfaces and thoughtful product decisions can simplify everyday business and customer workflows."
        image="/images/optimized/hero-projects.webp"
        imageAlt="Illustrative device showcase featuring analytics, travel and restaurant application interfaces"
        primary={{ href: "#project-showcase", label: "Explore Project Concepts" }}
        secondary={{ href: "/contact", label: "Start Your Own Project" }}
        caption="Illustrative product showcase · Not completed client work"
      />
      <section className="section tight page-content-screen" id="project-showcase">
        <div className="container">
          <h2 className="page-content-title" data-reveal>Explore our studio concepts.</h2>
          <p className="lead page-content-lead" data-reveal>These illustrative concepts demonstrate our design approach. They are not completed client projects.</p>
          <div className="project-grid" data-reveal-group>
            {PROJECTS.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="note" data-reveal>
            Want to see relevant experience before we talk? <Link href="/contact">Ask us</Link> and we&apos;ll share what we can.
          </p>
        </div>
      </section>
      <CtaBanner />
    </Layout>
  );
}
