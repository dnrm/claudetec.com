import type { MetadataRoute } from "next";
import { sql } from "./[lang]/blog/db";
import { posts } from "./[lang]/blog/posts";
import { getMembers } from "./[lang]/mesa/members";
import { getDict, locales } from "./dictionary";
import { SITE_URL } from "./seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Panel posts are one language each, so they get a single entry with no alternates.
  const panelPosts = (await sql()`select lang, slug from posts where published_at is not null`.catch(() => [])) as { lang: string; slug: string }[];
  const paths = [
    "",
    ...getDict("es").pages.map((p) => `/${p.slug}`),
    "/mesa",
    "/blog",
    "/links",
    "/contacto",
    ...posts.map((p) => `/blog/${p.slug}`),
    ...getMembers().map((m) => `/mesa/${m.slug}`),
  ];
  // One entry per locale URL, each listing all its language alternates.
  return [
    ...panelPosts.map((p) => ({ url: `${SITE_URL}/${p.lang}/blog/${p.slug}` })),
    ...paths.flatMap((path) =>
    locales.map((l) => ({
      url: `${SITE_URL}/${l}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((x) => [x, `${SITE_URL}/${x}${path}`])),
      },
    })),
  ),
  ];
}
