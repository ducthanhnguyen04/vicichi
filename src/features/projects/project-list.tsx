"use client";

import { useMemo, useState } from "react";
import { FiFolder } from "react-icons/fi";
import type { Project } from "@/types/project";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/features/projects/project-card";

interface ProjectListProps {
  projects: Project[];
  showFilter?: boolean;
}

export function ProjectList({
  projects,
  showFilter = false,
}: ProjectListProps) {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const tags = useMemo(() => {
    const uniqueTags = new Set<string>();
    for (const project of projects) {
      for (const tag of project.tags) {
        uniqueTags.add(tag);
      }
    }
    return ["All", ...Array.from(uniqueTags)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (!showFilter || selectedTag === "All") {
      return projects;
    }
    return projects.filter((project) => project.tags.includes(selectedTag));
  }, [projects, selectedTag, showFilter]);

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 px-6 py-14 text-center dark:border-zinc-800">
        <FiFolder className="mb-3 h-8 w-8 text-zinc-400" />
        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          No projects available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showFilter && tags.length > 1 ? (
        <div
          role="tablist"
          aria-label="Filter projects by technology"
          className="flex flex-wrap items-center gap-2"
        >
          {tags.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTag(tag)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                  isActive
                    ? "bg-foreground text-background shadow-sm"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      ) : null}

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 px-6 py-12 text-center dark:border-zinc-800">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No projects matched &ldquo;{selectedTag}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
