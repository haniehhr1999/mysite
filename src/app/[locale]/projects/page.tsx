"use client";

import { useLocale, useTranslations } from "next-intl";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { portfolioProjects } from "@/data/projects";

export default function ProjectsPage() {
  const t = useTranslations("projects");
  const locale = useLocale();

  return (
    <div className="relative min-h-screen overflow-hidden pt-24">
      <div className="hero-mesh absolute inset-0 opacity-50" />
      <section className="relative py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <div className="mb-6 max-w-3xl">
            <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
              <AnimatedText text={t("title")} as="span" by="word" />
            </h1>
            <div className="mt-4 h-1 w-16 rounded-full bg-accent-signal" />
          </div>

          <Reveal delay={0.15} immediate>
            <p className="mb-14 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {t("subtitle")}
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {portfolioProjects.map((project, index) => (
              <Reveal key={project.slug} delay={0.08 * index}>
                <ProjectCard
                  project={project}
                  locale={locale}
                  labels={{
                    viewDemo: t("viewDemo"),
                    viewCode: t("viewCode"),
                  }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
