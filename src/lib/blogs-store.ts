import "server-only";

import fs from "fs";
import path from "path";

import { blogs as seedBlogs } from "@/data/blog";
import type {
  AdminComment,
  Blog,
  CreateBlogData,
  UpdateBlogData,
} from "@/types/blog";

export type { AdminComment };

const STORE_PATH = path.join(process.cwd(), "data", "blogs.json");

function ensureStore() {
  const dir = path.dirname(STORE_PATH);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(seedBlogs, null, 2), "utf8");
  }
}

function readBlogs(): Blog[] {
  ensureStore();
  const raw = fs.readFileSync(STORE_PATH, "utf8");
  return JSON.parse(raw) as Blog[];
}

function writeBlogs(blogs: Blog[]) {
  ensureStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(blogs, null, 2), "utf8");
}

export function listBlogs(): Blog[] {
  return readBlogs().sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogById(id: number | string): Blog | null {
  const numericId = Number(id);
  return readBlogs().find((blog) => blog.id === numericId) ?? null;
}

export function getBlogBySlug(slug: string): Blog | null {
  return readBlogs().find((blog) => blog.slug === slug) ?? null;
}

export function createBlog(input: CreateBlogData): Blog {
  const blogs = readBlogs();

  const newBlog: Blog = {
    id: Date.now(),
    title: input.title,
    description: input.description,
    image: input.image,
    date: input.date,
    slug: input.slug,
    category: input.category,
    author: input.author,
    readingTime: input.readingTime,
    words: input.words,
    content: input.content ?? [],
    contentHtml: input.contentHtml ?? "",
    tableOfContents: input.tableOfContents ?? [],
    comments: [],
    status: input.status ?? "published",
  };

  blogs.unshift(newBlog);
  writeBlogs(blogs);
  return newBlog;
}

export function updateBlog(
  id: number | string,
  input: UpdateBlogData,
): Blog | null {
  const blogs = readBlogs();
  const numericId = Number(id);
  const index = blogs.findIndex((blog) => blog.id === numericId);

  if (index === -1) return null;

  const updated: Blog = {
    ...blogs[index],
    ...input,
    id: blogs[index].id,
    author: input.author ?? blogs[index].author,
    content: input.content ?? blogs[index].content,
    contentHtml: input.contentHtml ?? blogs[index].contentHtml,
    tableOfContents: input.tableOfContents ?? blogs[index].tableOfContents,
    comments: blogs[index].comments,
  };

  blogs[index] = updated;
  writeBlogs(blogs);
  return updated;
}

export function removeBlog(id: number | string): boolean {
  const blogs = readBlogs();
  const numericId = Number(id);
  const next = blogs.filter((blog) => blog.id !== numericId);

  if (next.length === blogs.length) return false;

  writeBlogs(next);
  return true;
}

export function listAllComments(): AdminComment[] {
  return listBlogs().flatMap((blog) =>
    (blog.comments ?? []).map((comment) => ({
      ...comment,
      blogId: blog.id,
      blogTitle: blog.title,
      blogSlug: blog.slug,
    })),
  );
}

export function removeComment(
  blogId: number | string,
  commentId: number | string,
): boolean {
  const blogs = readBlogs();
  const numericBlogId = Number(blogId);
  const numericCommentId = Number(commentId);
  const index = blogs.findIndex((blog) => blog.id === numericBlogId);

  if (index === -1) return false;

  const before = blogs[index].comments.length;
  blogs[index] = {
    ...blogs[index],
    comments: blogs[index].comments.filter(
      (comment) => comment.id !== numericCommentId,
    ),
  };

  if (blogs[index].comments.length === before) return false;

  writeBlogs(blogs);
  return true;
}
