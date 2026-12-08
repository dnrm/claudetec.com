import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "../../../dictionary";
import { requireMember } from "../../../auth";
import SignOut from "./sign-out";

export const metadata: Metadata = { title: { default: "Panel", template: "%s · Panel" }, robots: { index: false } };

// ponytail: panel copy is Spanish only; move to dictionary.ts if a non-Spanish speaker joins the board.
export default async function Layout({ children, params }: LayoutProps<"/[lang]/panel">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const email = await requireMember(lang);
  const links = [
    { href: "blog", label: "Blog" },
    { href: "contactos", label: "Contactos" },
    { href: "newsletter", label: "Newsletter" },
    { href: "equipo", label: "Equipo" },
  ];
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-8 pb-24">
      <nav aria-label="Panel" className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-foreground/15 pb-4 font-sans font-medium">
        <Link href={`/${lang}/panel`} className="underline-offset-4 hover:underline">Panel</Link>
        {links.map((l) => (
          <Link key={l.href} href={`/${lang}/panel/${l.href}`} className="py-1 underline-offset-4 hover:text-accent-ink hover:underline">{l.label}</Link>
        ))}
        <span className="ml-auto text-sm font-normal text-foreground/60">{email}</span>
        <SignOut lang={lang} />
      </nav>
      <main className="pt-10">{children}</main>
    </div>
  );
}
