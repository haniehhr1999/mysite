import {
  createBlog,
  listBlogs,
} from "@/lib/blogs-store";
import {
  estimateReadingTime,
  estimateWordCount,
  extractTableOfContents,
  stripHtml,
} from "@/lib/html";
import type { CreateBlogData } from "@/types/blog";

const DEFAULT_AUTHOR = {
  name: "حانیه رحیم",
  avatar: "/images/hanieh.png",
  bio: "حانیه رحیم — توسعه‌دهنده فرانت‌اند متخصص React، Next.js و TypeScript.",
};

export async function GET() {
  return Response.json({
    success: true,
    data: await listBlogs(),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title) {
      return Response.json(
        {
          success: false,
          message: "عنوان مقاله الزامی است",
        },
        { status: 400 },
      );
    }

    const contentHtml =
      typeof body.contentHtml === "string"
        ? body.contentHtml
        : typeof body.content === "string"
          ? body.content
          : "";

    if (stripHtml(contentHtml).length < 10) {
      return Response.json(
        {
          success: false,
          message: "متن مقاله خیلی کوتاه است",
        },
        { status: 400 },
      );
    }

    const slug =
      body.slug?.trim() ||
      body.title
        .toString()
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w\u0600-\u06FF-]/g, "") ||
      `blog-${Date.now()}`;

    const payload: CreateBlogData = {
      title: body.title,
      description:
        body.description ??
        stripHtml(contentHtml).slice(0, 160),
      image: body.image ?? "/images/hanieh.png",
      date: body.date ?? new Date().toLocaleDateString("fa-IR"),
      slug,
      category: body.category ?? "عمومی",
      author: body.author ?? DEFAULT_AUTHOR,
      readingTime: body.readingTime ?? estimateReadingTime(contentHtml),
      words: body.words ?? estimateWordCount(contentHtml),
      content: Array.isArray(body.content) ? body.content : [],
      contentHtml,
      tableOfContents:
        body.tableOfContents ?? extractTableOfContents(contentHtml),
      status: body.status ?? "published",
    };

    const newBlog = await createBlog(payload);

    return Response.json(
      {
        success: true,
        message: "مقاله با موفقیت ساخته شد",
        data: newBlog,
      },
      { status: 201 },
    );
  } catch {
    return Response.json(
      {
        success: false,
        message: "اطلاعات ارسال‌شده معتبر نیست",
      },
      { status: 400 },
    );
  }
}
