import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="Three end-to-end applications, each deployed.">
      <div className="space-y-8">
        {projects.map((p) => <ProjectCard key={p.name} project={p} />)}
      </div>
    </Section>
  );
}
