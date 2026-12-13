import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getBlogBySlug, listBlogs } from "@/lib/blogs-store";
import { sectionsToHtml } from "@/lib/html";
import { buildPageMetadata } from "@/lib/seo";
import { BRAND, absoluteUrl, getSiteUrl } from "@/lib/site";

interface Props {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return listBlogs().map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {};
  }

  return buildPageMetadata({
    locale,
    path: `/blogs/${blog.slug}`,
    title: blog.title,
    description: blog.description,
    image: blog.image || BRAND.imagePath,
    type: "article",
  });
}

export default async function BlogDetail({ params }: Props) {
  const { locale, slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const htmlContent =
    blog.contentHtml?.trim() ||
    (blog.content?.length ? sectionsToHtml(blog.content) : "");

  const siteUrl = getSiteUrl();
  const articleUrl = absoluteUrl(`/${locale}/blogs/${blog.slug}`);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: absoluteUrl(blog.image || BRAND.imagePath),
    datePublished: blog.date,
    author: {
      "@type": "Person",
      name: blog.author.name,
      alternateName: [BRAND.nameEn, BRAND.nameFa],
      url: absoluteUrl(`/${locale}`),
    },
    publisher: {
      "@type": "Person",
      name: BRAND.nameEn,
      alternateName: BRAND.nameFa,
      url: siteUrl,
    },
    mainEntityOfPage: articleUrl,
    url: articleUrl,
    inLanguage: locale === "fa" ? "fa-IR" : "en-US",
  };

  return (
    <div className="relative min-h-screen overflow-hidden pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <div className="hero-mesh absolute inset-0 opacity-40" />
      <div className="relative py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 lg:grid-cols-4 md:px-6">
          <article className="rounded-[1.75rem] border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur-sm lg:col-span-3 md:p-8">
            <span className="inline-block rounded-full bg-accent-signal/15 px-4 py-2 text-sm font-medium text-accent-signal">
              {blog.category}
            </span>

            <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {blog.title}
            </h1>

            <p className="mt-4 leading-8 text-muted-foreground">
              {blog.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span>✍ {blog.author.name}</span>
              <span>📅 {blog.date}</span>
              <span>⏱ {blog.readingTime}</span>
            </div>

            <div className="relative mt-8 aspect-[2.2/1] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={blog.image}
                alt={`${blog.title} — ${blog.author.name}`}
                fill
                className="object-cover"
              />
            </div>

            {htmlContent ? (
              <div
                className="blog-editor mt-10 max-w-none"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            ) : (
              <div className="mt-10 space-y-8">
                {blog.content.map((section) => (
                  <section key={section.title}>
                    <h2 className="mb-4 border-s-4 border-accent-signal ps-3 text-2xl font-bold text-foreground">
                      {section.title}
                    </h2>
                    <p className="leading-9 text-muted-foreground">
                      {section.text}
                    </p>
                  </section>
                ))}
              </div>
            )}

            <div className="mt-14">
              <h2 className="mb-6 text-2xl font-bold text-foreground">
                دیدگاه‌ها ({blog.comments.length})
              </h2>
              <div className="space-y-4">
                {blog.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="rounded-xl border border-border/70 bg-background/50 p-5"
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={comment.avatar}
                        alt=""
                        width={45}
                        height={45}
                        className="rounded-full"
                      />
                      <div>
                        <h4 className="font-bold text-foreground">
                          {comment.name}
                        </h4>
                        <span className="text-xs text-muted-foreground">
                          {comment.date}
                        </span>
                      </div>
                    </div>
                    <p className="mt-4 text-muted-foreground">{comment.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <aside className="space-y-5 lg:col-span-1">
            <div className="rounded-[1.75rem] border border-border/70 bg-card/70 p-5">
              <h3 className="mb-5 font-bold text-foreground">فهرست مطالب</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {blog.tableOfContents.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-border/70 bg-card/70 p-5 text-center">
              <h3 className="mb-4 font-bold text-foreground">درباره نویسنده</h3>
              <Image
                src={blog.author.avatar}
                alt={blog.author.name}
                width={80}
                height={80}
                className="mx-auto rounded-full"
              />
              <h4 className="mt-3 font-bold text-foreground">
                {blog.author.name}
              </h4>
              <p className="mt-3 text-sm text-muted-foreground">
                {blog.author.bio}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
