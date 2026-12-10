"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import BlogsCard from "@/components/BlogsCard";
import { getBlogs } from "@/services";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import type { Blog } from "@/types/blog";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Reveal } from "@/components/motion/Reveal";

export default function BlogsPage() {
  const t = useTranslations("blogs");
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    getBlogs()
      .then((blogsData) => {
        if (!isMounted) return;
        setBlogs(blogsData);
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
      const blogsData = await getBlogs();
      setBlogs(blogsData);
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
          <div className="mb-14 text-center">
            <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
              <AnimatedText text={t("title")} as="span" by="word" />
            </h1>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent-signal" />
          </div>

          {loading && (
            <div className="flex min-h-72 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 size-10 animate-spin rounded-full border-4 border-border border-t-accent-signal" />
                <p className="text-muted-foreground">{t("loading")}</p>
              </div>
            </div>
          )}

          {!loading && error && (
            <div className="mx-auto max-w-xl rounded-2xl border border-destructive/30 bg-destructive/10 p-6 text-center">
              <p className="mb-4 text-destructive">{error}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-full bg-destructive px-5 py-2.5 font-medium text-white transition hover:brightness-110 disabled:opacity-60"
                disabled={loading}
              >
                {t("retry")}
              </button>
            </div>
          )}

          {!loading && !error && blogs.length === 0 && (
            <Reveal>
              <div className="rounded-[1.75rem] border border-border/70 bg-card/60 px-6 py-16 text-center">
                <h2 className="mb-2 text-xl font-semibold text-foreground">
                  {t("emptyTitle")}
                </h2>
                <p className="text-muted-foreground">{t("emptyBody")}</p>
              </div>
            </Reveal>
          )}

          {!loading && !error && blogs.length > 0 && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog, index) => (
                <Reveal key={blog.id} delay={0.06 * index}>
                  <BlogsCard {...blog} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
