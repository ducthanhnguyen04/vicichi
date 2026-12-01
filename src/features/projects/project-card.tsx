import Link from "next/link";
import { FiArrowUpRight, FiExternalLink, FiGithub } from "react-icons/fi";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { ProjectPreview } from "@/features/projects/components/project-preview";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-950/5 dark:border-zinc-800/80 dark:bg-zinc-950 dark:hover:border-zinc-700 dark:hover:shadow-black/40">
      {/* Visual thumbnail header */}
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} details`}
        className="relative block border-b border-zinc-100 dark:border-zinc-900"
      >
        <ProjectPreview
          image={project.image}
          title={project.title}
          className="h-44 w-full"
        />

        <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
          {project.featured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/85 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 backdrop-blur-md dark:border-zinc-700/80 dark:bg-zinc-900/85 dark:text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-red-500" />
              Featured
            </span>
          ) : (
            <span />
          )}

          <span className="rounded-full border border-zinc-200/80 bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600 backdrop-blur-md dark:border-zinc-700/80 dark:bg-zinc-900/85 dark:text-zinc-300">
            {project.year}
          </span>
        </div>
      </Link>

      {/* Card body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <span>{project.title}</span>
                <FiArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200" />
              </Link>
            </h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded-md border-zinc-200/90 bg-zinc-50/70 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Footer action bar */}
        <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-900">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-zinc-900 transition-colors hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
          >
            <span>Case Study</span>
            <FiArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="Source Code"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                <FiGithub className="h-4 w-4" />
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                title="Live Demo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200/80 text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                <FiExternalLink className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
