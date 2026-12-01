import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { ProjectList } from "@/features/projects/project-list";

interface ProjectsSectionProps {
  featuredOnly?: boolean;
}

export function ProjectsSection({ featuredOnly = false }: ProjectsSectionProps) {
  const projects = featuredOnly
    ? projectsData.filter((project) => project.featured)
    : projectsData;

  return (
    <section id="projects" className="py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          title={featuredOnly ? "Featured Projects" : "Projects"}
          subtitle="Selected work, engineering experiments, and side projects."
          className="mb-0"
        />
        {featuredOnly ? (
          <Link
            href="/projects"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "group rounded-full px-4",
            })}
          >
            <span>All projects</span>
            <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : null}
      </div>
      <ProjectList projects={projects} showFilter={!featuredOnly} />
    </section>
  );
}
