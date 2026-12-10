import { NextResponse } from "next/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  return NextResponse.json(
    { message: `Project ${id} endpoint is not implemented yet.` },
    { status: 501 }
  );
}
