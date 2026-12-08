import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "../../../../../dictionary";
import { requireMember } from "../../../../../auth";
import { sql } from "../../../../blog/db";
import ContactForm from "../form";

export default async function Page({ params }: PageProps<"/[lang]/panel/contactos/[id]">) {
  const { lang, id } = await params;
  if (!hasLocale(lang) || !/^\d+$/.test(id)) notFound();
  await requireMember(lang);
  const [contact] = await sql()`select * from contacts where id = ${Number(id)}`;
  if (!contact) notFound();
  return (
    <>
      <Link href={`/${lang}/panel/contactos`} className="font-sans text-sm font-medium text-accent-ink underline-offset-4 hover:underline">← Contactos</Link>
      <h1 className="mt-4 text-4xl">{contact.name}</h1>
      <div className="mt-8"><ContactForm lang={lang} contact={contact as never} /></div>
    </>
  );
}
