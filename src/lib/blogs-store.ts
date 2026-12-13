import "server-only";

import { query } from "@/lib/db";
import type {
  AdminComment,
  Blog,
  BlogAuthor,
  BlogComment,
  BlogContent,
  BlogStatus,
  CreateBlogData,
  UpdateBlogData,
} from "@/types/blog";

type BlogRow = {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
  category: string;
  author_name: string;
  author_avatar: string;
  author_bio: string;
  reading_time: string;
  words: string;
  content: BlogContent[] | string;
  content_html: string;
  table_of_contents: string[] | string;
  status: BlogStatus;
};

type CommentRow = {
  id: number;
  blog_id: number;
  name: string;
  avatar: string;
  date: string;
  text: string;
  blog_title?: string;
  blog_slug?: string;
};

function parseJson<T>(value: T | string, fallback: T): T {
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }

  return value ?? fallback;
}

function mapAuthor(row: BlogRow): BlogAuthor {
  return {
    name: row.author_name,
    avatar: row.author_avatar,
    bio: row.author_bio,
  };
}

function mapComment(row: CommentRow): BlogComment {
  return {
    id: row.id,
    name: row.name,
    avatar: row.avatar,
    date: row.date,
    text: row.text,
  };
}

function mapBlog(row: BlogRow, comments: BlogComment[] = []): Blog {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    image: row.image,
    date: row.date,
    slug: row.slug,
    category: row.category,
    author: mapAuthor(row),
    readingTime: row.reading_time,
    words: row.words,
    content: parseJson<BlogContent[]>(row.content, []),
    contentHtml: row.content_html ?? "",
    tableOfContents: parseJson<string[]>(row.table_of_contents, []),
    comments,
    status: row.status ?? "published",
  };
}

async function commentsForBlogIds(
  blogIds: number[],
): Promise<Map<number, BlogComment[]>> {
  const map = new Map<number, BlogComment[]>();

  if (blogIds.length === 0) return map;

  const result = await query<CommentRow>(
    `
      SELECT id, blog_id, name, avatar, date, text
      FROM comments
      WHERE blog_id = ANY($1::int[])
      ORDER BY id ASC
    `,
    [blogIds],
  );

  for (const row of result.rows) {
    const list = map.get(row.blog_id) ?? [];
    list.push(mapComment(row));
    map.set(row.blog_id, list);
  }

  return map;
}

export async function listBlogs(): Promise<Blog[]> {
  const result = await query<BlogRow>(
    `
      SELECT *
      FROM blogs
      ORDER BY id DESC
    `,
  );

  const commentsByBlog = await commentsForBlogIds(
    result.rows.map((row) => row.id),
  );

  return result.rows.map((row) =>
    mapBlog(row, commentsByBlog.get(row.id) ?? []),
  );
}

export async function getBlogById(id: number | string): Promise<Blog | null> {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return null;

  const result = await query<BlogRow>(
    `SELECT * FROM blogs WHERE id = $1 LIMIT 1`,
    [numericId],
  );

  const row = result.rows[0];
  if (!row) return null;

  const commentsByBlog = await commentsForBlogIds([row.id]);
  return mapBlog(row, commentsByBlog.get(row.id) ?? []);
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const result = await query<BlogRow>(
    `SELECT * FROM blogs WHERE slug = $1 LIMIT 1`,
    [slug],
  );

  const row = result.rows[0];
  if (!row) return null;

  const commentsByBlog = await commentsForBlogIds([row.id]);
  return mapBlog(row, commentsByBlog.get(row.id) ?? []);
}

export async function createBlog(input: CreateBlogData): Promise<Blog> {
  const result = await query<BlogRow>(
    `
      INSERT INTO blogs (
        title, description, image, date, slug, category,
        author_name, author_avatar, author_bio,
        reading_time, words, content, content_html,
        table_of_contents, status
      )
      VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9,
        $10, $11, $12::jsonb, $13,
        $14::jsonb, $15
      )
      RETURNING *
    `,
    [
      input.title,
      input.description,
      input.image,
      input.date,
      input.slug,
      input.category,
      input.author.name,
      input.author.avatar,
      input.author.bio,
      input.readingTime,
      input.words,
      JSON.stringify(input.content ?? []),
      input.contentHtml ?? "",
      JSON.stringify(input.tableOfContents ?? []),
      input.status ?? "published",
    ],
  );

  return mapBlog(result.rows[0], []);
}

export async function updateBlog(
  id: number | string,
  input: UpdateBlogData,
): Promise<Blog | null> {
  const existing = await getBlogById(id);
  if (!existing) return null;

  const next = {
    title: input.title ?? existing.title,
    description: input.description ?? existing.description,
    image: input.image ?? existing.image,
    date: input.date ?? existing.date,
    slug: input.slug ?? existing.slug,
    category: input.category ?? existing.category,
    author: input.author ?? existing.author,
    readingTime: input.readingTime ?? existing.readingTime,
    words: input.words ?? existing.words,
    content: input.content ?? existing.content,
    contentHtml: input.contentHtml ?? existing.contentHtml ?? "",
    tableOfContents: input.tableOfContents ?? existing.tableOfContents,
    status: input.status ?? existing.status ?? "published",
  };

  const result = await query<BlogRow>(
    `
      UPDATE blogs
      SET
        title = $2,
        description = $3,
        image = $4,
        date = $5,
        slug = $6,
        category = $7,
        author_name = $8,
        author_avatar = $9,
        author_bio = $10,
        reading_time = $11,
        words = $12,
        content = $13::jsonb,
        content_html = $14,
        table_of_contents = $15::jsonb,
        status = $16,
        updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `,
    [
      existing.id,
      next.title,
      next.description,
      next.image,
      next.date,
      next.slug,
      next.category,
      next.author.name,
      next.author.avatar,
      next.author.bio,
      next.readingTime,
      next.words,
      JSON.stringify(next.content ?? []),
      next.contentHtml,
      JSON.stringify(next.tableOfContents ?? []),
      next.status,
    ],
  );

  return mapBlog(result.rows[0], existing.comments);
}

export async function removeBlog(id: number | string): Promise<boolean> {
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return false;

  const result = await query(`DELETE FROM blogs WHERE id = $1`, [numericId]);
  return (result.rowCount ?? 0) > 0;
}

export async function listAllComments(): Promise<AdminComment[]> {
  const result = await query<CommentRow>(
    `
      SELECT
        c.id,
        c.blog_id,
        c.name,
        c.avatar,
        c.date,
        c.text,
        b.title AS blog_title,
        b.slug AS blog_slug
      FROM comments c
      INNER JOIN blogs b ON b.id = c.blog_id
      ORDER BY c.id DESC
    `,
  );

  return result.rows.map((row) => ({
    ...mapComment(row),
    blogId: row.blog_id,
    blogTitle: row.blog_title ?? "",
    blogSlug: row.blog_slug ?? "",
  }));
}

export async function removeComment(
  blogId: number | string,
  commentId: number | string,
): Promise<boolean> {
  const numericBlogId = Number(blogId);
  const numericCommentId = Number(commentId);

  if (!Number.isFinite(numericBlogId) || !Number.isFinite(numericCommentId)) {
    return false;
  }

  const result = await query(
    `DELETE FROM comments WHERE id = $1 AND blog_id = $2`,
    [numericCommentId, numericBlogId],
  );

  return (result.rowCount ?? 0) > 0;
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  await query(
    `
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES ($1, $2, $3, $4)
    `,
    [input.name, input.email, input.subject, input.message],
  );
}
