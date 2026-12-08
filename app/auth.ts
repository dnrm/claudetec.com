import { createNeonAuth } from "@neon/auth/next/server";
import { redirect } from "next/navigation";

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
});

const allowed = () => (process.env.PANEL_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

// Email of the signed-in board member, or null. Needs a verified email AND the allowlist:
// anyone can create an account, so an unverified one could claim a board address.
export async function getMember() {
  const { data } = await auth.getSession();
  const user = data?.user;
  if (!user?.emailVerified || !allowed().includes(user.email.toLowerCase())) return null;
  return user.email.toLowerCase();
}

// Pages and server actions call this first: layouts don't protect actions.
export async function requireMember(lang: string) {
  const email = await getMember();
  if (!email) redirect(`/${lang}/panel/entrar`);
  return email;
}
