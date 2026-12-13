import { NextResponse } from "next/server";

import {
  getBlogById,
  removeBlog,
  updateBlog,
} from "@/lib/blogs-store";
import {
  estimateReadingTime,
  estimateWordCount,
  extractTableOfContents,
  stripHtml,
} from "@/lib/html";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const blog = await getBlogById(id);

  if (!blog) {
    return NextResponse.json(
      { success: false, message: "مقاله پیدا نشد" },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: blog });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  try {
    const body = await request.json();

    const contentHtml =
      typeof body.contentHtml === "string"
        ? body.contentHtml
        : typeof body.content === "string"
          ? body.content
          : undefined;

    if (contentHtml !== undefined && stripHtml(contentHtml).length < 10) {
      return NextResponse.json(
        { success: false, message: "متن مقاله خیلی کوتاه است" },
        { status: 400 },
      );
    }

    const updated = await updateBlog(id, {
      ...body,
      contentHtml,
      readingTime:
        body.readingTime ??
        (contentHtml ? estimateReadingTime(contentHtml) : undefined),
      words:
        body.words ??
        (contentHtml ? estimateWordCount(contentHtml) : undefined),
      tableOfContents:
        body.tableOfContents ??
        (contentHtml ? extractTableOfContents(contentHtml) : undefined),
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "مقاله پیدا نشد" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "مقاله با موفقیت ویرایش شد",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "اطلاعات ارسال‌شده معتبر نیست" },
      { status: 400 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const ok = await removeBlog(id);

  if (!ok) {
    return NextResponse.json(
      { success: false, message: "مقاله پیدا نشد" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "مقاله حذف شد",
  });
}
