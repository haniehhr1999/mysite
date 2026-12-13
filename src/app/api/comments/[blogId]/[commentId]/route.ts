import { NextResponse } from "next/server";

import { removeComment } from "@/lib/blogs-store";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ blogId: string; commentId: string }> },
) {
  const { blogId, commentId } = await context.params;
  const ok = await removeComment(blogId, commentId);

  if (!ok) {
    return NextResponse.json(
      { success: false, message: "کامنت پیدا نشد" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "کامنت حذف شد",
  });
}
