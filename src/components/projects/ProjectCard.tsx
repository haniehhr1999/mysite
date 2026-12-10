"use client";

import Link from "next/link";
import { ExternalLink, Layout } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { PortfolioProject } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: PortfolioProject;
  locale: string;
  labels: {
    viewDemo: string;
    viewCode: string;
  };
  className?: string;
};

export function ProjectCard({
  project,
  locale,
  labels,
  className,
}: ProjectCardProps) {
  const isFa = locale === "fa";
  const title = isFa ? project.title.fa : project.title.en;
  const description = isFa ? project.description.fa : project.description.en;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/60 transition duration-500 hover:-translate-y-1 hover:border-accent-signal/40",
        className
      )}
    >
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-muted via-background to-accent-signal/10">
        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,oklch(0.78_0.14_180/0.25),transparent_50%)]" />
        <Layout className="relative size-12 text-accent-signal/70 transition duration-500 group-hover:scale-110" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-foreground transition group-hover:text-accent-signal">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground/80"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.demoUrl && (
            <Link
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:bg-accent-signal hover:text-ink"
            >
              <ExternalLink className="size-4" />
              {labels.viewDemo}
            </Link>
          )}
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-accent-signal/50 hover:text-accent-signal"
          >
            <FaGithub className="size-4" />
            {labels.viewCode}
          </Link>
        </div>
      </div>
    </article>
  );
}
