import { neon } from "@neondatabase/serverless";
import type { Locale } from "../../dictionary";

export type Post = {
  id: number;
  slug: string;
  lang: Locale;
  title: string;
  description: string;
  cover_url: string | null;
  body: string;
  author_email: string;
  published_at: string | null;
  updated_at: string;
};

export const sql = () => neon(process.env.DATABASE_URL!);

// Public: only published posts of this language. A missing table/DB must not break the static blog.
export async function getPublishedPosts(lang: Locale): Promise<Post[]> {
  try {
    return (await sql()`select * from posts where lang = ${lang} and published_at is not null order by published_at desc`) as Post[];
  } catch {
    return [];
  }
}

export async function getPost(lang: Locale, slug: string): Promise<Post | undefined> {
  try {
    const rows = await sql()`select * from posts where lang = ${lang} and slug = ${slug} and published_at is not null`;
    return rows[0] as Post | undefined;
  } catch {
    return undefined;
  }
}
