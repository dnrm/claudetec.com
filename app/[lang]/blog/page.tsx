import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict, hasLocale } from "../../dictionary";
import { alternates, openGraph } from "../../seo";
import ScrambleText from "../scramble-text";
import { getPublishedPosts } from "./db";
import { posts } from "./posts";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { title, description } = getDict(lang).blog;
  return {
    title,
    description,
    alternates: alternates(lang, "/blog"),
    openGraph: { ...openGraph(lang), title, description, url: `/${lang}/blog` },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { blog } = getDict(lang);
  // Panel posts (newest first) above the hand-coded ones.
  const items = [
    ...(await getPublishedPosts(lang)).map((p) => ({
      slug: p.slug,
      image: p.cover_url,
      title: p.title,
      description: p.description,
    })),
    ...posts.map((p) => ({ slug: p.slug, image: p.image, ...blog.posts[p.slug] })),
  ];
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-12 pb-24 md:pt-20">
      <h1 className="text-4xl md:text-5xl">
        <ScrambleText text={blog.title} />
      </h1>
      <p className="mt-4 max-w-prose text-lg text-foreground/70">{blog.description}</p>

      <ul className="mt-12 border-b border-foreground/15">
        {items.map((p) => (
          <li key={p.slug} className="border-t border-foreground/15">
            <Link
              href={`/${lang}/blog/${p.slug}`}
              className="group grid gap-6 py-10 md:grid-cols-[5fr_7fr] md:gap-12"
            >
              {p.image ? (
                <Image
                  src={p.image}
                  alt=""
                  width={2000}
                  height={1333}
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="aspect-[3/2] w-full rounded-2xl object-cover"
                />
              ) : (
                <div className="aspect-[3/2] w-full rounded-2xl bg-card" />
              )}
              <div className="md:pt-2">
                <h2 className="text-3xl underline-offset-4 group-hover:underline md:text-4xl">{p.title}</h2>
                <p className="mt-3 max-w-prose text-lg text-foreground/80">{p.description}</p>
                <p className="mt-6 font-sans font-medium text-accent-ink">{blog.read}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
