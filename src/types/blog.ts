export interface BlogAuthor {
  name: string;
  avatar: string;
  bio: string;
}

export interface BlogContent {
  title: string;
  text: string;
}

export interface BlogComment {
  id: number;
  name: string;
  avatar: string;
  date: string;
  text: string;
}

export type AdminComment = BlogComment & {
  blogId: number;
  blogTitle: string;
  blogSlug: string;
};

export type BlogStatus = "published" | "draft";

export interface Blog {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
  category: string;

  author: BlogAuthor;

  readingTime: string;
  words: string;

  /** Legacy section-based content */
  content: BlogContent[];

  /** TipTap HTML body */
  contentHtml?: string;

  tableOfContents: string[];

  comments: BlogComment[];

  status?: BlogStatus;
}

export interface CreateBlogData {
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
  category: string;

  author: BlogAuthor;

  readingTime: string;
  words: string;

  content?: BlogContent[];
  contentHtml?: string;

  tableOfContents?: string[];
  status?: BlogStatus;
}

export type UpdateBlogData = Partial<CreateBlogData>;
