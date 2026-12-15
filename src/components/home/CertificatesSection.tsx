"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { CertificateCard } from "@/components/certificates/CertificateCard";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal } from "@/components/motion/Reveal";
import { getCertificates } from "@/services";
import type { Certificate } from "@/types/certificate";
import { cn } from "@/lib/utils";

export function CertificatesSection({
  locale,
}: {
  locale: string;
}) {
  const t = useTranslations("home");
  const tc = useTranslations("certificates");
  const isRTL = locale === "fa";
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  useEffect(() => {
    let alive = true;

    getCertificates()
      .then((data) => {
        if (!alive) return;
        setCertificates(data.slice(0, 3));
      })
      .catch(() => {
        if (!alive) return;
        setCertificates([]);
      });

    return () => {
      alive = false;
    };
  }, []);

  if (certificates.length === 0) return null;

  return (
    <section id="certificates" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              <AnimatedText
                text={t("certificates")}
                as="span"
                by="word"
                immediate={false}
              />
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-accent-signal" />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href={`/${locale}/certificates`}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-accent-signal"
            >
              {t("viewAllCertificates")}
              <ArrowRight className={cn("size-4", isRTL && "rotate-180")} />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.id} delay={0.08 * index}>
              <CertificateCard
                certificate={certificate}
                achievementsLabel={tc("achievements")}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
