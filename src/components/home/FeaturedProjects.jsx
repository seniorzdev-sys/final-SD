import Button from "@/src/components/common/Button";
import ProjectCard from "@/src/components/common/ProjectCard";
import SectionHeading from "@/src/components/common/SectionHeading";
import { PROJECTS } from "@/src/data/site";

export default function FeaturedProjects() {
  return (
    <section className="section">
      <div className="container">
        <div className="split-heading">
          <SectionHeading title="Ideas Transformed Into Digital Experiences." text="Sample designs that show how we approach web and mobile products. Verified client case studies will be added here." />
          <div data-reveal>
            <Button href="/projects" variant="ghost">
              View all
            </Button>
          </div>
        </div>
        <div className="project-grid" data-reveal-group>
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
