import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "../../../dictionary";
import { requireMember } from "../../../auth";
import { sql } from "../../blog/db";

export default async function Page({ params }: PageProps<"/[lang]/panel">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  await requireMember(lang);
  const db = sql();
  const [[posts], contacts, [subs]] = await Promise.all([
    db`select count(*) filter (where published_at is not null)::int as published, count(*) filter (where published_at is null)::int as drafts from posts`,
    db`select kind, count(*)::int as n from contacts group by kind`,
    db`select count(*)::int as n from newsletter_subscribers`,
  ]);
  const n = (kind: string) => contacts.find((c) => c.kind === kind)?.n ?? 0;
  const cards = [
    { href: "blog", label: "Blog", value: `${posts.published} publicados · ${posts.drafts} borradores` },
    { href: "contactos?kind=sponsor", label: "Patrocinadores", value: n("sponsor") },
    { href: "contactos?kind=partner", label: "Aliados", value: n("partner") },
    { href: "contactos?kind=recruit", label: "Reclutas", value: n("recruit") },
    { href: "newsletter", label: "Suscriptores", value: subs.n },
  ];
  return (
    <>
      <h1 className="text-4xl">Panel</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={`/${lang}/panel/${c.href}`} className="block rounded-2xl bg-card p-6 transition-colors hover:bg-accent/30">
              <p className="font-sans text-sm font-medium text-foreground/60">{c.label}</p>
              <p className="mt-2 font-sans text-2xl font-medium">{c.value}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
