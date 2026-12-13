import { NextResponse } from "next/server";

import {
  ADMIN_COOKIE,
  adminCookieOptions,
  getAdminSessionToken,
  isValidAdminPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const password = body.password?.trim() ?? "";

    if (!isValidAdminPassword(password)) {
      return NextResponse.json(
        { success: false, message: "رمز عبور نادرست است" },
        { status: 401 },
      );
    }

    const response = NextResponse.json({
      success: true,
      message: "ورود موفق",
    });

    response.cookies.set(
      ADMIN_COOKIE,
      getAdminSessionToken(),
      adminCookieOptions(),
    );

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "درخواست نامعتبر است" },
      { status: 400 },
    );
  }
}
