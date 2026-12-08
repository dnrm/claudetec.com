import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { hasLocale } from "../../../../dictionary";
import { requireMember } from "../../../../auth";
import { sql } from "../../../blog/db";

export default async function Page({ params }: PageProps<"/[lang]/panel/equipo">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const me = await requireMember(lang);
  const users = await sql()`select email, added_by from panel_users order by created_at`;

  async function add(form: FormData) {
    "use server";
    const by = await requireMember(lang);
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    if (!email.includes("@")) return;
    await sql()`insert into panel_users (email, added_by) values (${email}, ${by}) on conflict do nothing`;
    revalidatePath(`/${lang}/panel/equipo`);
  }

  async function remove(form: FormData) {
    "use server";
    await requireMember(lang);
    await sql()`delete from panel_users where email = ${String(form.get("email"))}`;
    revalidatePath(`/${lang}/panel/equipo`);
  }

  return (
    <>
      <h1 className="text-4xl">Equipo</h1>
      <p className="mt-4 max-w-prose text-foreground/70">
        Agrega el correo con el que se registrará la persona. Tendrá acceso al panel cuando cree su cuenta y verifique ese correo.
      </p>
      <form action={add} className="mt-8 flex flex-wrap gap-3">
        <input name="email" type="email" required placeholder="correo@ejemplo.com" aria-label="Correo" className="min-w-64 rounded-lg border border-foreground/30 bg-transparent px-4 py-3" />
        <button className="rounded-full bg-foreground px-5 py-3 font-sans font-medium text-background hover:bg-accent hover:text-foreground">Agregar</button>
      </form>
      <ul className="mt-8">
        {users.map((u) => (
          <li key={u.email} className="flex items-center justify-between gap-4 border-b border-foreground/15 px-3 py-3">
            <span>{u.email} <span className="text-sm text-foreground/50">agregado por {u.added_by}</span></span>
            <form action={remove}>
              <input type="hidden" name="email" value={u.email} />
              <button disabled={u.email === me} className="font-sans text-sm text-red-700 underline underline-offset-4 disabled:opacity-40">Quitar</button>
            </form>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-foreground/60">Los correos en PANEL_EMAILS (administradores) siempre tienen acceso y no aparecen aquí.</p>
    </>
  );
}
