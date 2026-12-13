import api from "@/services/api";
import type { ApiResponse } from "@/types/api";
import type { AdminComment } from "@/types/blog";

const COMMENTS_ENDPOINT = "/comments";

export async function getComments(): Promise<AdminComment[]> {
  const response = await api.get<ApiResponse<AdminComment[]>>(COMMENTS_ENDPOINT);
  return response.data.data;
}

export async function deleteComment(
  blogId: number | string,
  commentId: number | string,
): Promise<void> {
  await api.delete(`${COMMENTS_ENDPOINT}/${blogId}/${commentId}`);
}
