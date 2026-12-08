import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict, hasLocale } from "../../../dictionary";
import { openGraph } from "../../../seo";
import { getPost } from "../db";
import Markdown from "../markdown";

// Posts written in the members panel. Static posts (e.g. ganadores-hackathon-oct-24) have their own folder, which wins over this route.
export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = hasLocale(lang) ? await getPost(lang, slug) : undefined;
  if (!post || !hasLocale(lang)) return {};
  const url = `/${lang}/blog/${slug}`;
  return {
    title: post.title,
    description: post.description,
    // One language per post: no hreflang alternates, just the canonical.
    alternates: { canonical: url },
    openGraph: {
      ...openGraph(lang),
      type: "article",
      title: post.title,
      description: post.description,
      url,
      ...(post.cover_url && { images: [{ url: post.cover_url, alt: post.title }] }),
    },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const post = await getPost(lang, slug);
  if (!post) notFound();
  const { blog } = getDict(lang);
  const date = new Date(post.published_at!).toLocaleDateString(getDict(lang).htmlLang, { dateStyle: "long" });
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-24">
      <article>
        <header className="pt-12 md:pt-20">
          <Link href={`/${lang}/blog`} className="font-sans text-sm font-medium text-accent-ink underline-offset-4 hover:underline">
            {blog.back}
          </Link>
          <h1 className="mt-4 text-4xl md:text-5xl">{post.title}</h1>
          {post.description && <p className="mt-4 max-w-prose text-lg text-foreground/70">{post.description}</p>}
          <p className="mt-4 font-sans text-sm text-foreground/60">
            <time dateTime={post.published_at!}>{date}</time>
          </p>
          {post.cover_url && (
            <Image
              src={post.cover_url}
              alt=""
              width={2000}
              height={1333}
              priority
              sizes="(min-width: 1024px) 976px, 100vw"
              className="mt-10 aspect-[3/2] w-full rounded-2xl object-cover"
            />
          )}
        </header>
        <div className="mt-12">
          <Markdown>{post.body}</Markdown>
        </div>
      </article>
    </main>
  );
}
