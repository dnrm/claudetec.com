import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "../../../../dictionary";
import { requireMember } from "../../../../auth";
import { sql } from "../../../blog/db";
import { KINDS, STATUSES } from "./options";
import ContactForm from "./form";

export default async function Page({ params, searchParams }: PageProps<"/[lang]/panel/contactos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  await requireMember(lang);
  const q = await searchParams;
  const kind = typeof q.kind === "string" && q.kind in KINDS ? q.kind : null;
  const status = typeof q.status === "string" && q.status in STATUSES ? q.status : null;
  // null filter = no filter
  const rows = await sql()`select * from contacts where (${kind}::text is null or kind = ${kind}) and (${status}::text is null or status = ${status}) order by created_at desc`;
  const href = (k: string | null, s: string | null) =>
    `/${lang}/panel/contactos${k || s ? "?" : ""}${[k && `kind=${k}`, s && `status=${s}`].filter(Boolean).join("&")}`;
  const chip = (active: boolean) => `rounded-full px-4 py-1.5 font-sans text-sm font-medium ${active ? "bg-foreground text-background" : "bg-card"}`;
  return (
    <>
      <h1 className="text-4xl">Contactos</h1>
      <nav aria-label="Filtros" className="mt-6 flex flex-wrap gap-2">
        <Link href={href(null, status)} className={chip(!kind)}>Todos</Link>
        {Object.entries(KINDS).map(([k, v]) => <Link key={k} href={href(k, status)} className={chip(kind === k)}>{v}s</Link>)}
        <span className="mx-2 border-l border-foreground/20" />
        <Link href={href(kind, null)} className={chip(!status)}>Cualquier estado</Link>
        {Object.entries(STATUSES).map(([k, v]) => <Link key={k} href={href(kind, k)} className={chip(status === k)}>{v}</Link>)}
      </nav>

      {rows.length === 0 ? (
        <p className="mt-8 text-foreground/70">No hay contactos con este filtro.</p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead className="font-sans text-sm text-foreground/60">
              <tr>{["Nombre", "Tipo", "Estado", "Detalle", "Contacto"].map((h) => <th key={h} className="border-b border-foreground/30 px-3 py-2 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className="border-b border-foreground/15">
                  <td className="px-3 py-3"><Link href={`/${lang}/panel/contactos/${c.id}`} className="underline underline-offset-4 hover:text-accent-ink">{c.name}</Link></td>
                  <td className="px-3 py-3">{KINDS[c.kind as keyof typeof KINDS]}</td>
                  <td className="px-3 py-3">{STATUSES[c.status as keyof typeof STATUSES]}</td>
                  <td className="px-3 py-3 text-foreground/70">{c.org ?? [c.major, c.semester && `${c.semester} sem.`].filter(Boolean).join(" · ")}</td>
                  <td className="px-3 py-3 text-foreground/70">{c.email ?? c.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <section className="mt-14">
        <h2 className="text-2xl">Agregar contacto</h2>
        <div className="mt-4"><ContactForm lang={lang} defaultKind={kind ?? undefined} /></div>
      </section>
    </>
  );
}
