import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { hasLocale } from "../../../../dictionary";
import { requireMember } from "../../../../auth";
import { sql } from "../../../blog/db";

export default async function Page({ params }: PageProps<"/[lang]/panel/newsletter">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  await requireMember(lang);
  const subs = await sql()`select email, lang, created_at from newsletter_subscribers order by created_at desc`;

  async function remove(form: FormData) {
    "use server";
    await requireMember(lang);
    await sql()`delete from newsletter_subscribers where email = ${String(form.get("email"))}`;
    revalidatePath(`/${lang}/panel/newsletter`);
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl">Newsletter <span className="text-foreground/50">({subs.length})</span></h1>
        <a href="/api/panel/newsletter" download className="rounded-full border border-foreground/30 px-5 py-3 font-sans font-medium hover:bg-card">Exportar CSV</a>
      </div>
      {subs.length === 0 ? (
        <p className="mt-8 text-foreground/70">Todavía no hay suscriptores.</p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="font-sans text-sm text-foreground/60">
              <tr>{["Correo", "Idioma", "Fecha", ""].map((h, i) => <th key={i} className="border-b border-foreground/30 px-3 py-2 font-medium">{h || <span className="sr-only">Acciones</span>}</th>)}</tr>
            </thead>
            <tbody>
              {subs.map((s) => (
                <tr key={s.email} className="border-b border-foreground/15">
                  <td className="px-3 py-3">{s.email}</td>
                  <td className="px-3 py-3 uppercase">{s.lang}</td>
                  <td className="px-3 py-3 text-foreground/70">{new Date(s.created_at).toLocaleDateString("es-MX")}</td>
                  <td className="px-3 py-3 text-right">
                    <form action={remove}>
                      <input type="hidden" name="email" value={s.email} />
                      <button className="font-sans text-sm text-red-700 underline underline-offset-4">Eliminar</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
