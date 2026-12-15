import {
  createCertificate,
  listCertificates,
} from "@/lib/certificates-store";
import type { CreateCertificateData } from "@/types/certificate";

export async function GET() {
  return Response.json({
    success: true,
    data: await listCertificates(),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title?.toString().trim()) {
      return Response.json(
        {
          success: false,
          message: "عنوان گواهینامه الزامی است",
        },
        { status: 400 },
      );
    }

    if (!body.description?.toString().trim()) {
      return Response.json(
        {
          success: false,
          message: "توضیحات گواهینامه الزامی است",
        },
        { status: 400 },
      );
    }

    if (!body.image?.toString().trim()) {
      return Response.json(
        {
          success: false,
          message: "تصویر گواهینامه الزامی است",
        },
        { status: 400 },
      );
    }

    const achievements = Array.isArray(body.achievements)
      ? body.achievements
          .map((item: unknown) => String(item).trim())
          .filter(Boolean)
      : [];

    const payload: CreateCertificateData = {
      title: body.title.toString().trim(),
      description: body.description.toString().trim(),
      image: body.image.toString().trim(),
      achievements,
    };

    const created = await createCertificate(payload);

    return Response.json(
      {
        success: true,
        message: "گواهینامه با موفقیت ساخته شد",
        data: created,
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
