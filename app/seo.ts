import type { Metadata } from "next";
import { getDict, locales, type Locale } from "./dictionary";

export const SITE_URL = "https://claudetec.com";

// Child pages that set their own openGraph replace the parent's whole object,
// so they spread this to keep the site name, locale and fallback image.
export const openGraph = (lang: Locale) =>
  ({
    siteName: "ClaudeTec",
    locale: getDict(lang).ogLocale,
    type: "website",
    images: [
      {
        url: "/images/foto-grupal-2400px.jpg",
        width: 2400,
        height: 1600,
        alt: getDict(lang).ogAlt,
      },
    ],
  }) satisfies Metadata["openGraph"];

// Canonical for this locale plus hreflang links to every locale. path is "" for the home page.
export const alternates = (lang: Locale, path = "") => ({
  canonical: `/${lang}${path}`,
  languages: {
    ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    "x-default": `/es${path}`,
  },
});
