import { deleteContact, saveContact } from "./actions";
import { KINDS, STATUSES } from "./options";

type Contact = { id: number; kind: string; status: string; name: string; email: string | null; phone: string | null; org: string | null; major: string | null; semester: string | null; notes: string | null };

const field = "mt-1 w-full rounded-xl border border-foreground/25 bg-background px-4 py-2.5";

// Same form to add and to edit (contact set = edit).
export default function ContactForm({ lang, contact, defaultKind }: { lang: string; contact?: Contact; defaultKind?: string }) {
  const text = (name: string, label: string, type = "text") => (
    <label className="block text-sm font-medium">
      {label}
      <input name={name} type={type} defaultValue={(contact?.[name as keyof Contact] as string | null) ?? ""} className={field} />
    </label>
  );
  const select = (name: string, label: string, options: Record<string, string>, value?: string) => (
    <label className="block text-sm font-medium">
      {label}
      <select name={name} defaultValue={value} className={field}>
        {Object.entries(options).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
    </label>
  );
  return (
    <form action={saveContact.bind(null, lang, contact?.id ?? null)} className="grid gap-4 sm:grid-cols-2">
      {select("kind", "Tipo", KINDS, contact?.kind ?? defaultKind ?? "sponsor")}
      {select("status", "Estado", STATUSES, contact?.status ?? "lead")}
      <label className="block text-sm font-medium">
        Nombre
        <input name="name" required defaultValue={contact?.name} className={field} />
      </label>
      {text("org", "Organización (patrocinadores y aliados)")}
      {text("email", "Correo", "email")}
      {text("phone", "Teléfono", "tel")}
      {text("major", "Carrera (reclutas)")}
      {text("semester", "Semestre (reclutas)")}
      <label className="block text-sm font-medium sm:col-span-2">
        Notas
        <textarea name="notes" rows={3} defaultValue={contact?.notes ?? ""} className={field} />
      </label>
      <div className="flex gap-3 sm:col-span-2">
        <button className="rounded-full bg-foreground px-5 py-3 font-sans font-medium text-background hover:bg-accent hover:text-foreground">
          {contact ? "Guardar" : "Agregar"}
        </button>
        {contact && (
          <button formAction={deleteContact.bind(null, lang, contact.id)} formNoValidate className="ml-auto px-5 py-3 font-sans font-medium text-red-700 underline underline-offset-4">
            Eliminar
          </button>
        )}
      </div>
    </form>
  );
}
