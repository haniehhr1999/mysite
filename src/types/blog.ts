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

  content: BlogContent[];

  tableOfContents: string[];

  comments: BlogComment[];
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

  content: BlogContent[];

  tableOfContents: string[];
}

export type UpdateBlogData = Partial<CreateBlogData>;