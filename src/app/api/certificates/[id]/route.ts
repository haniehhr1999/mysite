import { NextResponse } from "next/server";

import {
  getCertificateById,
  removeCertificate,
  updateCertificate,
} from "@/lib/certificates-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const certificate = await getCertificateById(id);

  if (!certificate) {
    return NextResponse.json(
      { success: false, message: "گواهینامه پیدا نشد" },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: certificate });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  try {
    const body = await request.json();

    const achievements = Array.isArray(body.achievements)
      ? body.achievements
          .map((item: unknown) => String(item).trim())
          .filter(Boolean)
      : undefined;

    const updated = await updateCertificate(id, {
      title:
        body.title !== undefined ? body.title.toString().trim() : undefined,
      description:
        body.description !== undefined
          ? body.description.toString().trim()
          : undefined,
      image:
        body.image !== undefined ? body.image.toString().trim() : undefined,
      achievements,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "گواهینامه پیدا نشد" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "گواهینامه با موفقیت ویرایش شد",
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
  const ok = await removeCertificate(id);

  if (!ok) {
    return NextResponse.json(
      { success: false, message: "گواهینامه پیدا نشد" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "گواهینامه حذف شد",
  });
}
