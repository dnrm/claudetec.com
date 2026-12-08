import { getMember } from "../../../auth";
import { sql } from "../../../[lang]/blog/db";

// Quote every field and neutralize leading =,+,-,@ so a hostile email can't become a spreadsheet formula.
const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replaceAll('"', '""')}"`;

export async function GET() {
  if (!(await getMember())) return new Response("Unauthorized", { status: 401 });
  const rows = await sql()`select email, lang, created_at from newsletter_subscribers order by created_at desc`;
  const csv = ["email,lang,created_at", ...rows.map((r) => [r.email, r.lang, new Date(r.created_at).toISOString()].map(cell).join(","))].join("\n");
  return new Response(csv, {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="newsletter.csv"', "cache-control": "no-store" },
  });
}
