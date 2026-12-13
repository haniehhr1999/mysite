"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal } from "@/components/motion/Reveal";

const skills = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "JavaScript",
  "UI/UX",
];

export default function AboutPage() {
  const t = useTranslations("about");
  const locale = useLocale();

  const stats = [
    { number: "3+", title: t("statYears") },
    { number: "20+", title: t("statProjects") },
    { number: "10+", title: t("statTech") },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden pt-24">
      <div className="hero-mesh absolute inset-0 opacity-70" />
      <div className="hero-grain absolute inset-0 opacity-25" />

      <section className="relative py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 md:px-6">
          <div>
            <Reveal immediate>
              <span className="inline-block rounded-full border border-accent-signal/30 bg-accent-signal/10 px-4 py-1.5 text-sm font-medium text-accent-signal">
                {t("badge")}
              </span>
            </Reveal>

            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl">
              <AnimatedText text={t("title")} as="span" by="word" delay={0.1} />
            </h1>

            <Reveal delay={0.35} immediate>
              <p className="mt-6 max-w-xl text-lg leading-9 text-muted-foreground">
                {t("body")}
              </p>
            </Reveal>

            <Reveal delay={0.45} immediate>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/contact`}
                  className="rounded-full bg-foreground px-7 py-3 text-sm font-semibold text-background transition hover:bg-accent-signal hover:text-ink"
                >
                  {t("contact")}
                </Link>
                <a
                  href="/resume/hanieh-resume.pdf"
                  className="rounded-full border border-border/80 px-7 py-3 text-sm font-semibold text-foreground transition hover:border-accent-signal/50 hover:text-accent-signal"
                >
                  {t("resume")}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} immediate>
            <div className="relative mx-auto flex aspect-[4/5] max-w-md items-end justify-center overflow-hidden rounded-[2rem] border border-border/70 bg-gradient-to-br from-muted via-card to-accent-signal/20 p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.8_0.14_180/0.35),transparent_55%)]" />
              <div className="relative text-center">
                <p className="font-display text-6xl font-bold tracking-tight text-foreground md:text-7xl">
                  H<span className="text-accent-signal">.</span>
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-muted-foreground">
                  Hanieh Rahim
                </p>
                <Link
                  href={`/${locale}`}
                  className="mt-8 inline-block text-sm text-accent-signal underline-offset-4 hover:underline"
                >
                  ← Portfolio
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative pb-16">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-3 md:px-6">
          {stats.map((item, index) => (
            <Reveal key={item.title} delay={0.08 * index}>
              <div className="rounded-[1.75rem] border border-border/70 bg-card/60 p-8 text-center transition hover:-translate-y-1 hover:border-accent-signal/40">
                <h3 className="font-display text-4xl font-black text-accent-signal">
                  {item.number}
                </h3>
                <p className="mt-3 text-muted-foreground">{item.title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative pb-28">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <Reveal>
            <div className="rounded-[2rem] border border-border/70 bg-card/60 p-8 md:p-12">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
                <AnimatedText
                  text={t("skillsTitle")}
                  as="span"
                  by="word"
                  immediate={false}
                />
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border/70 bg-muted/60 px-5 py-3 text-sm font-medium text-foreground transition hover:border-accent-signal/40 hover:text-accent-signal"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
