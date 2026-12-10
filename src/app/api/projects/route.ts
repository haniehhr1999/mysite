import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { message: "Projects endpoint is not implemented yet." },
    { status: 501 }
  );
}
