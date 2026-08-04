import api from "@/services/api";
import type { ApiResponse } from "@/types/api";
import type { Blog, CreateBlogData, UpdateBlogData } from "@/types/blog";
const BLOGS_ENDPOINT = "/blogs";

export async function getBlogs(): Promise<Blog[]> {
  const response = await api.get<ApiResponse<Blog[]>>(BLOGS_ENDPOINT);
  return response.data.data;
}

export async function getBlogById(id: number | string): Promise<Blog> {
  const response = await api.get<ApiResponse<Blog>>(`${BLOGS_ENDPOINT}/${id}`);
  return response.data.data;
}

export async function addBlog(blogData: CreateBlogData): Promise<Blog> {
  const response = await api.post<ApiResponse<Blog>>(BLOGS_ENDPOINT, blogData);
  return response.data.data;
}

export async function editBlog( id: number | string, blogData: UpdateBlogData ): Promise<Blog> {
  const response = await api.patch<ApiResponse<Blog>>(
    `${BLOGS_ENDPOINT}/${id}`,
    blogData,
  );

  return response.data.data;
}

export async function deleteBlog(id: number | string): Promise<void> {
  await api.delete(`${BLOGS_ENDPOINT}/${id}`);
}
