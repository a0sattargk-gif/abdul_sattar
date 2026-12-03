import { getFeaturedProjects } from "@/services/projects/getFeaturedProjects";

import ProjectCard from "./ProjectShowcase";
import SelectedWorkHeader from "./SelectedWorkHeader";

export default async function SelectedWorkSection() {
  const projects = await getFeaturedProjects();

  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="relative border-b border-navy-200 bg-navy-50/70"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SelectedWorkHeader />

        <div className="mt-12 space-y-8 lg:space-y-10">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
