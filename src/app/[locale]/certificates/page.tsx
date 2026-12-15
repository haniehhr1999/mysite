"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { CertificateCard } from "@/components/certificates/CertificateCard";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal } from "@/components/motion/Reveal";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { getCertificates } from "@/services";
import type { Certificate } from "@/types/certificate";

export default function CertificatesPage() {
  const t = useTranslations("certificates");
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    getCertificates()
      .then((data) => {
        if (!isMounted) return;
        setCertificates(data);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        setError(getApiErrorMessage(err));
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRetry = async () => {
    try {
      setLoading(true);
      setError("");
      setCertificates(await getCertificates());
    } catch (err: unknown) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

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

          {loading ? (
            <div className="flex min-h-72 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 size-10 animate-spin rounded-full border-4 border-border border-t-accent-signal" />
                <p className="text-muted-foreground">{t("loading")}</p>
              </div>
            </div>
          ) : null}

          {!loading && error ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-destructive/30 bg-destructive/10 p-6 text-center">
              <p className="mb-4 text-destructive">{error}</p>
              <button
                type="button"
                onClick={() => void handleRetry()}
                className="rounded-full bg-destructive px-5 py-2.5 font-medium text-white transition hover:brightness-110 disabled:opacity-60"
                disabled={loading}
              >
                {t("retry")}
              </button>
            </div>
          ) : null}

          {!loading && !error && certificates.length === 0 ? (
            <Reveal>
              <div className="rounded-[1.75rem] border border-border/70 bg-card/60 px-6 py-16 text-center">
                <h2 className="mb-2 text-xl font-semibold text-foreground">
                  {t("emptyTitle")}
                </h2>
                <p className="text-muted-foreground">{t("emptyBody")}</p>
              </div>
            </Reveal>
          ) : null}

          {!loading && !error && certificates.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate, index) => (
                <Reveal key={certificate.id} delay={0.06 * index}>
                  <CertificateCard
                    certificate={certificate}
                    achievementsLabel={t("achievements")}
                  />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
