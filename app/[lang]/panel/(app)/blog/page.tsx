import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "../../../../dictionary";
import { requireMember } from "../../../../auth";
import { sql } from "../../../blog/db";

export default async function Page({ params }: PageProps<"/[lang]/panel/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  await requireMember(lang);
  const posts = await sql()`select id, slug, lang, title, published_at, updated_at from posts order by updated_at desc`;
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl">Blog</h1>
        <Link href={`/${lang}/panel/blog/nuevo`} className="rounded-full bg-foreground px-5 py-3 font-sans font-medium text-background hover:bg-accent hover:text-foreground">
          Nueva entrada
        </Link>
      </div>
      {posts.length === 0 ? (
        <p className="mt-8 text-foreground/70">Todavía no hay entradas.</p>
      ) : (
        <ul className="mt-8 border-b border-foreground/15">
          {posts.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-foreground/15 py-4">
              <Link href={`/${lang}/panel/blog/${p.id}`} className="text-xl underline-offset-4 hover:underline">{p.title}</Link>
              <span className="rounded-full bg-card px-3 py-1 font-sans text-xs font-medium uppercase">{p.lang}</span>
              <span className={`font-sans text-sm font-medium ${p.published_at ? "text-accent-ink" : "text-foreground/60"}`}>
                {p.published_at ? "Publicado" : "Borrador"}
              </span>
              {p.published_at && (
                <Link href={`/${p.lang}/blog/${p.slug}`} className="ml-auto font-sans text-sm underline underline-offset-4">Ver</Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
