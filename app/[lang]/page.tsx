import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict, hasLocale } from "../dictionary";
import Hero from "./hero";
import NewsletterForm from "./newsletter-form";
import Board from "./mesa/board";
import ScrambleText from "./scramble-text";
import { JoinCta } from "./site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <>
      <Hero t={t} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 md:pt-24">
        {/* Numbered rows: index + title left, body right; "Join us" closes as the call to action. */}
        <div className="border-b border-foreground/15">
          {t.pages.map((s, i) => (
            <section
              key={s.slug}
              className="grid gap-3 border-t border-foreground/15 py-10 md:grid-cols-[5fr_7fr] md:gap-12 md:py-14"
            >
              <div>
                <p className="font-mono text-sm text-accent-ink">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-3xl md:text-4xl">
                  <Link href={`/${lang}/${s.slug}`} className="underline-offset-4 hover:underline">
                    <ScrambleText text={s.title} />
                  </Link>
                </h2>
              </div>
              <p className="max-w-prose text-lg text-foreground/80 md:pt-7">{s.body}</p>
            </section>
          ))}
        </div>

        <JoinCta lang={lang} />
        <NewsletterForm lang={lang} t={t.newsletter} />

        <section className="mt-24 mb-32">
          <p className="font-sans text-sm font-medium text-accent-ink">
            {t.home.term}
          </p>
          <h2 className="mt-1 text-3xl font-medium md:text-4xl">
            <Link href={`/${lang}/mesa`} className="underline-offset-4 hover:underline">
              <ScrambleText text={t.mesa.title} />
            </Link>
          </h2>
          <Board lang={lang} />
        </section>
      </main>
    </>
  );
}
