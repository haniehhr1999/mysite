"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

interface BlogsCardProps {
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
}

const BlogsCard = ({
  title,
  description,
  image,
  date,
  slug,
}: BlogsCardProps) => {
  const locale = useLocale();
  const t = useTranslations("blogs");

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/70 shadow-sm transition duration-500 hover:-translate-y-1.5 hover:border-accent-signal/40 hover:shadow-[0_24px_60px_-36px_var(--accent-signal)]">
      <div className="relative h-52 overflow-hidden bg-muted">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80" />
      </div>

      <div className="p-5">
        <div className="mb-3 text-sm font-medium text-accent-signal">{date}</div>
        <h2 className="mb-3 line-clamp-2 text-xl font-bold text-foreground transition group-hover:text-accent-signal">
          {title}
        </h2>
        <p className="mb-5 line-clamp-3 text-sm leading-7 text-muted-foreground">
          {description}
        </p>
        <Link
          href={`/${locale}/blogs/${slug}`}
          className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:bg-accent-signal hover:text-ink"
        >
          {t("readMore")}
        </Link>
      </div>
    </article>
  );
};

export default BlogsCard;
