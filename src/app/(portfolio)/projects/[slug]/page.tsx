import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { projectsData } from "@/data/projects";
import { createMetadata } from "@/lib/metadata";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ProjectPreview } from "@/features/projects/components/project-preview";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return createMetadata({ title: "Project Not Found", path: `/projects/${slug}` });
  }

  return createMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-8 py-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <FiArrowLeft className="h-4 w-4" />
        <span>Back to Projects</span>
      </Link>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <span className="rounded-full border border-zinc-200 px-3 py-0.5 font-mono text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
            {project.year}
          </span>
        </div>
        <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80">
        <ProjectPreview
          image={project.image}
          title={project.title}
          priority
          className="h-64 w-full sm:h-80"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="rounded-md px-2.5 py-1">
            {tag}
          </Badge>
        ))}
      </div>

      {project.longDescription ? (
        <div className="max-w-3xl space-y-2 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
          <h2 className="text-base font-semibold">Overview</h2>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.longDescription}
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-2">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "primary" })}
          >
            <FiExternalLink className="h-4 w-4" />
            <span>Live Demo</span>
          </a>
        ) : null}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            <FiGithub className="h-4 w-4" />
            <span>Source Code</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
