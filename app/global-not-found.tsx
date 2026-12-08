import { headers } from "next/headers";
import Link from "next/link";
import "./globals.css";
import { defaultLocale, getDict, hasLocale } from "./dictionary";
import { cabinet, lora } from "./fonts";
import { Footer, Header } from "./[lang]/site";
import BackButton from "./[lang]/back-button";

// 404 for every unmatched URL (the [lang] layout is a dynamic segment, so a plain not-found.tsx can't wrap it).
// No params here: the locale comes from the URL the proxy kept, falling back to the default.
export default async function GlobalNotFound() {
  const path = (await headers()).get("x-pathname") ?? "";
  const first = path.split("/")[1] ?? "";
  const lang = hasLocale(first) ? first : defaultLocale;
  const t = getDict(lang);
  return (
    <html lang={t.htmlLang} className={`${lora.variable} ${cabinet.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header lang={lang} />
        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start px-6 pb-24 pt-12 md:pt-20">
          <p className="font-mono text-sm text-accent-ink">404</p>
          <h1 className="mt-2 text-4xl md:text-5xl">{t.notFound.title}</h1>
          <p className="mt-4 max-w-prose text-lg text-foreground/80">{t.notFound.body}</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative animated webp */}
          <img src="/clawd/paseo/clawd-paseo.webp" alt="" aria-hidden="true" width={96} height={64} className="mt-8" />
          <div className="mt-8 flex flex-wrap gap-3 font-sans font-medium">
            <Link
              href={`/${lang}`}
              className="rounded-full bg-foreground px-6 py-3 text-background transition-colors hover:bg-accent hover:text-foreground"
            >
              {t.notFound.home}
            </Link>
            <BackButton label={t.notFound.back} />
          </div>
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
