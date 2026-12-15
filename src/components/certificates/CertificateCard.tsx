"use client";

import Image from "next/image";
import { Award } from "lucide-react";
import type { Certificate } from "@/types/certificate";
import { cn } from "@/lib/utils";

type CertificateCardProps = {
  certificate: Certificate;
  achievementsLabel: string;
  className?: string;
};

export function CertificateCard({
  certificate,
  achievementsLabel,
  className,
}: CertificateCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/60 transition duration-500 hover:-translate-y-1 hover:border-accent-signal/40",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {certificate.image ? (
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-muted via-background to-accent-signal/10">
            <Award className="size-12 text-accent-signal/70" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-80" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-foreground transition group-hover:text-accent-signal">
          {certificate.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
          {certificate.description}
        </p>

        {certificate.achievements.length > 0 ? (
          <div className="mt-5">
            <p className="mb-2 text-xs font-medium tracking-wide text-accent-signal">
              {achievementsLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {certificate.achievements.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
