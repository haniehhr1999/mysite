import { listAllComments } from "@/lib/blogs-store";

export async function GET() {
  return Response.json({
    success: true,
    data: await listAllComments(),
  });
}
