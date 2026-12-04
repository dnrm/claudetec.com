import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDict, hasLocale } from "../../dictionary";
import { alternates, openGraph } from "../../seo";
import ScrambleText from "../scramble-text";
import Board from "./board";

export async function generateMetadata({ params }: PageProps<"/[lang]/mesa">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { title, description } = getDict(lang).mesa;
  return {
    title,
    description,
    alternates: alternates(lang, "/mesa"),
    openGraph: { ...openGraph(lang), title, description, url: `/${lang}/mesa` },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/mesa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-12 pb-24 md:pt-20">
      <p className="font-sans text-sm font-medium text-accent-ink">{t.home.term}</p>
      <h1 className="mt-1 flex items-end gap-3 text-4xl md:text-5xl">
        <ScrambleText text={t.mesa.title} />
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative animated webp */}
        <img src="/clawd/pesas/clawd-pesas.webp" alt="" aria-hidden="true" width={58} height={45} />
      </h1>
      <Board lang={lang} />
    </main>
  );
}
