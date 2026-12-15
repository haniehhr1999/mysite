import fs from "fs";
import path from "path";
import { Client } from "pg";

import { blogs as seedBlogs } from "../src/data/blog";

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;

    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(process.cwd(), ".env.local"));
loadEnvFile(path.join(process.cwd(), ".env"));

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("DATABASE_URL is missing.");
  process.exit(1);
}

async function main() {
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();

  await client.query("BEGIN");

  try {
    await client.query("DELETE FROM comments");
    await client.query("DELETE FROM blogs");

    for (const blog of seedBlogs) {
      const inserted = await client.query<{ id: number }>(
        `
          INSERT INTO blogs (
            id, title, description, image, date, slug, category,
            author_name, author_avatar, author_bio,
            reading_time, words, content, content_html,
            table_of_contents, status
          )
          VALUES (
            $1, $2, $3, $4, $5, $6, $7,
            $8, $9, $10,
            $11, $12, $13::jsonb, $14,
            $15::jsonb, $16
          )
          RETURNING id
        `,
        [
          blog.id,
          blog.title,
          blog.description,
          blog.image,
          blog.date,
          blog.slug,
          blog.category,
          blog.author.name,
          blog.author.avatar,
          blog.author.bio,
          blog.readingTime,
          blog.words,
          JSON.stringify(blog.content ?? []),
          blog.contentHtml ?? "",
          JSON.stringify(blog.tableOfContents ?? []),
          blog.status ?? "published",
        ],
      );

      const blogId = inserted.rows[0].id;

      for (const comment of blog.comments ?? []) {
        await client.query(
          `
            INSERT INTO comments (id, blog_id, name, avatar, date, text)
            VALUES ($1, $2, $3, $4, $5, $6)
          `,
          [
            comment.id,
            blogId,
            comment.name,
            comment.avatar,
            comment.date,
            comment.text,
          ],
        );
      }
    }

    await client.query(
      `SELECT setval(pg_get_serial_sequence('blogs', 'id'), (SELECT COALESCE(MAX(id), 1) FROM blogs))`,
    );
    await client.query(
      `SELECT setval(pg_get_serial_sequence('comments', 'id'), (SELECT COALESCE(MAX(id), 1) FROM comments))`,
    );

    await client.query("COMMIT");
    console.log(
      `Reseeded ${seedBlogs.length} published blogs into PostgreSQL.`,
    );
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
