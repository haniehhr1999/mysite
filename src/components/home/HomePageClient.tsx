"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Monitor,
  Users,
  CheckCircle,
  Layout,
  Star,
  Mail,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  skillsData,
  projectsData,
  experiencesData,
  testimonialsData,
} from "@/data/homeData";
import ExperienceCard from "@/components/ExperienceCard";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal } from "@/components/motion/Reveal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const stats = [
  { value: "+3", labelKey: "statYears" as const, icon: Code2 },
  { value: "+50", labelKey: "statProjects" as const, icon: Monitor },
  { value: "+30", labelKey: "statClients" as const, icon: Users },
  { value: "100%", labelKey: "statSatisfaction" as const, icon: CheckCircle },
];

export default function HomePageClient({ locale }: { locale: string }) {
  const t = useTranslations("home");
  const isRTL = locale === "fa";
  const reduce = useReducedMotion();

  return (
    <div className={cn("min-h-screen", isRTL ? "rtl" : "ltr")}>
      {/* Hero — full-bleed portrait plane */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden md:items-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hanieh.png"
            alt={t("name")}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_20%] md:object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10 dark:from-background dark:via-background/65 dark:to-background/20" />
        <div
          className={cn(
            "absolute inset-0",
            isRTL
              ? "bg-gradient-to-l from-background/70 via-background/25 to-transparent dark:from-background/75 dark:via-background/30"
              : "bg-gradient-to-r from-background/70 via-background/25 to-transparent dark:from-background/75 dark:via-background/30"
          )}
        />
        <div className="hero-grain absolute inset-0 opacity-[0.14] dark:opacity-[0.12]" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pb-28 md:pt-32">
          <div
            className={cn(
              "max-w-2xl rounded-3xl bg-background/25 p-5 backdrop-blur-[2px] md:bg-transparent md:p-0 md:backdrop-blur-none",
              isRTL ? "md:ms-auto md:text-right" : "md:text-left"
            )}
          >
            <motion.p
              className="mb-5 text-sm font-medium tracking-[0.2em] text-accent-signal md:text-base"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {t("greeting")}
            </motion.p>

            <h1 className="font-display text-[clamp(2.75rem,8vw,5.75rem)] font-bold leading-[1.05] tracking-tight text-foreground drop-shadow-sm">
              <AnimatedText text={t("name")} as="span" by="word" delay={0.12} />
            </h1>

            <p className="mt-4 font-display text-[clamp(1.35rem,3.8vw,2.5rem)] font-semibold leading-snug tracking-tight text-accent-signal">
              <AnimatedText text={t("role")} as="span" by="word" delay={0.35} />
            </p>

            <div className="mt-7 max-w-xl">
              <AnimatedText
                text={t("description")}
                as="p"
                by="word"
                delay={0.55}
                className="text-base leading-relaxed text-foreground/80 md:text-xl md:leading-relaxed"
              />
            </div>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-3"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            >
              <Link
                href={`/${locale}#projects`}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:bg-accent-signal hover:text-ink"
              >
                {t("viewWork")}
                <ArrowRight
                  className={cn(
                    "size-4 transition-transform group-hover:translate-x-0.5",
                    isRTL && "rotate-180 group-hover:-translate-x-0.5"
                  )}
                />
              </Link>
              <a
                href="/resume/hanieh-resume.pdf"
                download
                className="inline-flex h-12 items-center rounded-full border border-border/80 bg-background/50 px-6 text-sm font-semibold text-foreground backdrop-blur-md transition hover:border-accent-signal/50 hover:text-accent-signal"
              >
                {t("downloadCV")}
              </a>
            </motion.div>

            <motion.div
              className="mt-8 flex items-center gap-3"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              {[
                { href: "https://github.com", icon: FaGithub, label: "GitHub" },
                {
                  href: "https://linkedin.com",
                  icon: FaLinkedin,
                  label: "LinkedIn",
                },
                {
                  href: "mailto:hello@frontend.dev",
                  icon: Mail,
                  label: "Email",
                },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  aria-label={item.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-background/40 text-muted-foreground backdrop-blur-md transition hover:border-accent-signal/50 hover:text-accent-signal"
                >
                  <item.icon className="size-5" />
                </Link>
              ))}
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border/80 bg-background/30 p-1.5 backdrop-blur-sm">
            <motion.span
              className="block h-2 w-1 rounded-full bg-accent-signal"
              animate={{ y: [0, 10, 0], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="relative py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-2 md:px-6">
          <div>
            <Reveal>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent-signal">
                {t("aboutMe")}
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl">
                <AnimatedText
                  text={t("aboutMe")}
                  as="span"
                  by="word"
                  immediate={false}
                />
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-accent-signal" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">
                {t("aboutText")}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                href={`/${locale}/about`}
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition hover:text-accent-signal"
              >
                {t("moreAboutMe")}
                <ArrowRight
                  className={cn(
                    "size-4 transition-transform group-hover:translate-x-0.5",
                    isRTL && "rotate-180"
                  )}
                />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.labelKey} delay={0.08 * index}>
                  <div className="group rounded-3xl border border-border/70 bg-card/60 p-6 shadow-[0_0_0_1px_transparent] backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-accent-signal/40 hover:shadow-[0_20px_50px_-30px_var(--accent-signal)]">
                    <div className="mb-5 inline-flex size-11 items-center justify-center rounded-2xl bg-accent-signal/10 text-accent-signal transition group-hover:bg-accent-signal/20">
                      <Icon className="size-5" />
                    </div>
                    <p className="font-display text-3xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t(stat.labelKey)}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.75_0.12_180/0.08),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,oklch(0.7_0.14_180/0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-5 md:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                <AnimatedText
                  text={t("mySkills")}
                  as="span"
                  by="word"
                  immediate={false}
                />
              </h2>
              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-signal" />
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {skillsData.map((skill, index) => (
              <Reveal key={skill.name} delay={0.05 * index}>
                <div className="group h-full rounded-3xl border border-border/70 bg-card/50 p-6 text-center transition duration-500 hover:-translate-y-1 hover:border-accent-signal/40">
                  <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted text-lg font-bold text-accent-signal transition group-hover:bg-accent-signal/15">
                    {skill.icon}
                  </div>
                  <h3 className="font-semibold text-foreground">{skill.name}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                <AnimatedText
                  text={t("featuredProjects")}
                  as="span"
                  by="word"
                  immediate={false}
                />
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-accent-signal" />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href={`/${locale}#projects`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-accent-signal"
              >
                {t("viewAllProjects")}
                <ArrowRight
                  className={cn("size-4", isRTL && "rotate-180")}
                />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projectsData.map((project, index) => (
              <Reveal key={project.slug} delay={0.08 * index}>
                <article className="group relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/60 transition duration-500 hover:-translate-y-1 hover:border-accent-signal/40">
                  <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-muted via-background to-accent-signal/10">
                    <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,oklch(0.78_0.14_180/0.25),transparent_50%)]" />
                    <Layout className="relative size-12 text-accent-signal/70 transition duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-foreground transition group-hover:text-accent-signal">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {project.tech}
                    </p>
                    <Link
                      href={`/${locale}#projects`}
                      className="mt-5 inline-flex text-sm font-semibold text-foreground underline-offset-4 transition hover:text-accent-signal hover:underline"
                    >
                      {t("viewWork")}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 bg-muted/40 dark:bg-muted/20" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,oklch(0.75_0.12_180/0.06)_50%,transparent_100%)]" />
        <div className="relative mx-auto max-w-6xl px-5 md:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                <AnimatedText
                  text={t("experience")}
                  as="span"
                  by="word"
                  immediate={false}
                />
              </h2>
              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-signal" />
            </Reveal>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {experiencesData.map((exp, index) => (
              <Reveal key={`${exp.company}-${index}`} delay={0.06 * index}>
                <ExperienceCard experience={exp} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                <AnimatedText
                  text={t("whatClientsSay")}
                  as="span"
                  by="word"
                  immediate={false}
                />
              </h2>
              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-signal" />
            </Reveal>
          </div>

          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            {testimonialsData.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={0.08 * index}>
                <blockquote className="h-full rounded-[1.75rem] border border-border/70 bg-card/60 p-6 transition hover:border-accent-signal/35">
                  <div className="flex items-start gap-4">
                    <Avatar className="size-12 border border-accent-signal/30">
                      <AvatarFallback className="bg-accent-signal/15 font-semibold text-accent-signal">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="mb-2 flex gap-0.5 text-accent-signal">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="size-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm italic leading-7 text-muted-foreground">
                        “{testimonial.text}”
                      </p>
                      <p className="mt-3 font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="pb-28 pt-8 md:pb-36">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 px-8 py-16 text-center md:px-16">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,oklch(0.78_0.14_180/0.18),transparent_55%)]" />
              <div className="absolute inset-0 hero-grain opacity-20" />
              <div className="relative">
                <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                  <AnimatedText
                    text={t("letsWork")}
                    as="span"
                    by="word"
                    immediate={false}
                  />
                </h2>
                <p className="mx-auto mt-5 max-w-md text-muted-foreground md:text-lg">
                  {t("letsWorkText")}
                </p>
                <a
                  href="mailto:hello@frontend.dev"
                  className="mt-8 inline-flex h-12 items-center rounded-full bg-accent-signal px-7 text-sm font-semibold text-ink transition hover:brightness-110"
                >
                  {t("contact")}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
