import { Resend } from "resend";
import { z } from "zod";

import { createContactMessage } from "@/lib/blogs-store";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        {
          success: false,
          message: "لطفاً همه فیلدها را به‌درستی پر کنید.",
        },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = parsed.data;

    try {
      await createContactMessage({ name, email, subject, message });
    } catch (error) {
      console.error("[contact] Failed to persist message:", error);
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL ?? "hello@frontend.dev";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

    if (!apiKey) {
      console.info("[contact] Message received (RESEND_API_KEY missing):", {
        name,
        email,
        subject,
        message,
      });

      return Response.json(
        {
          success: false,
          message:
            "ارسال ایمیل هنوز پیکربندی نشده است. لطفاً مستقیم ایمیل بزنید.",
        },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:sans-serif;line-height:1.6;color:#111">
          <h2 style="margin:0 0 12px">New contact message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none;border-top:1px solid #ddd;margin:16px 0" />
          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return Response.json(
        {
          success: false,
          message: "ارسال پیام با خطا روبه‌رو شد. لطفاً دوباره تلاش کنید.",
        },
        { status: 502 },
      );
    }

    return Response.json({
      success: true,
      message: "پیام شما با موفقیت ارسال شد.",
    });
  } catch (error) {
    console.error("[contact] Unexpected error:", error);
    return Response.json(
      {
        success: false,
        message: "خطای غیرمنتظره‌ای رخ داد.",
      },
      { status: 500 },
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
