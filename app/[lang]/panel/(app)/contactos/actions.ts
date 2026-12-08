"use server";
import { redirect } from "next/navigation";
import { requireMember } from "../../../../auth";
import { sql } from "../../../blog/db";

import { KINDS, STATUSES } from "./options";

// Empty form fields become null.
const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim() || null;

function parse(f: FormData) {
  const kind = String(f.get("kind"));
  const status = String(f.get("status"));
  const name = text(f, "name");
  if (!(kind in KINDS) || !(status in STATUSES) || !name) return null;
  return { kind, status, name, email: text(f, "email"), phone: text(f, "phone"), org: text(f, "org"), major: text(f, "major"), semester: text(f, "semester"), notes: text(f, "notes") };
}

export async function saveContact(lang: string, id: number | null, f: FormData) {
  await requireMember(lang);
  const c = parse(f);
  if (!c) return; // the form's required/select fields make this unreachable from the UI
  const db = sql();
  if (id) {
    await db`update contacts set kind = ${c.kind}, status = ${c.status}, name = ${c.name}, email = ${c.email}, phone = ${c.phone},
      org = ${c.org}, major = ${c.major}, semester = ${c.semester}, notes = ${c.notes} where id = ${id}`;
  } else {
    await db`insert into contacts (kind, status, name, email, phone, org, major, semester, notes)
      values (${c.kind}, ${c.status}, ${c.name}, ${c.email}, ${c.phone}, ${c.org}, ${c.major}, ${c.semester}, ${c.notes})`;
  }
  redirect(`/${lang}/panel/contactos?kind=${c.kind}`);
}

export async function deleteContact(lang: string, id: number) {
  await requireMember(lang);
  await sql()`delete from contacts where id = ${id}`;
  redirect(`/${lang}/panel/contactos`);
}
