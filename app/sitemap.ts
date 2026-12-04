import type { MetadataRoute } from "next";
import { posts } from "./[lang]/blog/posts";
import { getMembers } from "./[lang]/mesa/members";
import { getDict, locales } from "./dictionary";
import { SITE_URL } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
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
  return paths.flatMap((path) =>
    locales.map((l) => ({
      url: `${SITE_URL}/${l}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((x) => [x, `${SITE_URL}/${x}${path}`])),
      },
    })),
  );
}
