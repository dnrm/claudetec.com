import { createNeonAuth } from "@neon/auth/next/server";
import { redirect } from "next/navigation";
import { sql } from "./[lang]/blog/db";

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
});

const allowed = () => (process.env.PANEL_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

// Email of the signed-in board member, or null. Needs a verified email AND to be on PANEL_EMAILS or panel_users:
// anyone can create an account, so an unverified one could claim a board address.
export async function getMember() {
  const { data } = await auth.getSession();
  const user = data?.user;
  if (!user?.emailVerified) return null;
  const email = user.email.toLowerCase();
  if (allowed().includes(email)) return email;
  const rows = await sql()`select 1 from panel_users where email = ${email}`;
  return rows.length ? email : null;
}

// Pages and server actions call this first: layouts don't protect actions.
export async function requireMember(lang: string) {
  const email = await getMember();
  if (!email) redirect(`/${lang}/panel/entrar`);
  return email;
}
