"use server";
import { neon } from "@neondatabase/serverless";
import { hasLocale } from "../dictionary";

// create table if not exists newsletter_subscribers (
//   email text primary key, lang text not null, created_at timestamptz not null default now());
export type SubscribeResult = "ok" | "invalid" | "error" | null;

export async function subscribe(lang: string, _prev: SubscribeResult, formData: FormData): Promise<SubscribeResult> {
  if (formData.get("company")) return "ok"; // honeypot: bots fill it, humans can't see it
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "invalid";
  try {
    const sql = neon(process.env.DATABASE_URL!);
    await sql`insert into newsletter_subscribers (email, lang) values (${email}, ${hasLocale(lang) ? lang : "es"}) on conflict do nothing`;
    return "ok";
  } catch {
    return "error";
  }
}
