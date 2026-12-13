"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Mail, MapPin, Clock3 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { BRAND } from "@/lib/site";

export default function ContactPage() {
  const t = useTranslations("contact");

  const channels = [
    {
      icon: Mail,
      label: t("emailLabel"),
      value: BRAND.email,
      href: `mailto:${BRAND.email}`,
    },
    {
      icon: MapPin,
      label: t("locationLabel"),
      value: t("locationValue"),
    },
    {
      icon: Clock3,
      label: t("availabilityLabel"),
      value: t("availabilityValue"),
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden pt-24">
      <div className="hero-mesh absolute inset-0 opacity-60" />
      <div className="hero-grain absolute inset-0 opacity-20" />

      <section className="relative py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <div className="mb-12 max-w-2xl">
            <Reveal immediate>
              <span className="inline-block rounded-full border border-accent-signal/30 bg-accent-signal/10 px-4 py-1.5 text-sm font-medium text-accent-signal">
                {t("badge")}
              </span>
            </Reveal>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              <AnimatedText text={t("title")} as="span" by="word" delay={0.1} />
            </h1>

            <Reveal delay={0.3} immediate>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
                {t("subtitle")}
              </p>
            </Reveal>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal delay={0.15} immediate>
              <aside className="space-y-6">
                <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/60 p-7 md:p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,oklch(0.78_0.14_180/0.16),transparent_55%)]" />
                  <div className="relative space-y-6">
                    <div>
                      <h2 className="font-display text-2xl font-bold tracking-tight">
                        {t("infoTitle")}
                      </h2>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {t("infoBody")}
                      </p>
                    </div>

                    <ul className="space-y-4">
                      {channels.map((item) => (
                        <li key={item.label} className="flex gap-3">
                          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border/70 bg-background/50 text-accent-signal">
                            <item.icon className="size-4" />
                          </span>
                          <div>
                            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                              {item.label}
                            </p>
                            {item.href ? (
                              <a
                                href={item.href}
                                className="mt-1 inline-block text-sm font-medium text-foreground transition hover:text-accent-signal"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="mt-1 text-sm font-medium text-foreground">
                                {item.value}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-3 pt-2">
                      <Link
                        href={BRAND.github}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Hanieh Rahim on GitHub"
                        className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:border-accent-signal/50 hover:text-accent-signal"
                      >
                        <FaGithub className="size-4" />
                      </Link>
                      <Link
                        href={BRAND.linkedin}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Hanieh Rahim on LinkedIn"
                        className="inline-flex size-11 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:border-accent-signal/50 hover:text-accent-signal"
                      >
                        <FaLinkedin className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>
            </Reveal>

            <Reveal delay={0.25} immediate>
              <div className="rounded-[2rem] border border-border/70 bg-card/70 p-7 md:p-10">
                <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                  {t("formTitle")}
                </h2>
                <p className="mt-2 mb-8 text-sm text-muted-foreground md:text-base">
                  {t("formSubtitle")}
                </p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
