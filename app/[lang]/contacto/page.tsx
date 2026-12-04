import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict, hasLocale } from "../../dictionary";
import { alternates, openGraph } from "../../seo";
import NewsletterForm from "../newsletter-form";
import ScrambleText from "../scramble-text";

export async function generateMetadata({ params }: PageProps<"/[lang]/contacto">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { title, description } = getDict(lang).contact;
  return {
    title,
    description,
    alternates: alternates(lang, "/contacto"),
    openGraph: { ...openGraph(lang), title, description, url: `/${lang}/contacto` },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/contacto">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-24">
      <header className="pt-12 md:pt-20">
        <h1 className="text-4xl md:text-5xl">
          <ScrambleText text={t.contact.title} />
        </h1>
        <p className="mt-4 max-w-prose text-lg text-foreground/80">{t.contact.body}</p>
      </header>
      <NewsletterForm lang={lang} t={t.newsletter} />
    </main>
  );
}
