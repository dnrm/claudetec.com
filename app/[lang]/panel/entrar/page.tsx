import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { hasLocale } from "../../../dictionary";
import { getMember } from "../../../auth";
import LoginForm from "./login-form";

export const metadata: Metadata = { title: "Panel · Entrar", robots: { index: false } };

export default async function Page({ params }: PageProps<"/[lang]/panel/entrar">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  if (await getMember()) redirect(`/${lang}/panel`);
  return (
    <main className="mx-auto w-full max-w-md flex-1 px-6 pt-12 pb-24 md:pt-20">
      <h1 className="text-4xl">Panel de miembros</h1>
      <p className="mt-3 text-foreground/70">Solo para la mesa directiva de ClaudeTec.</p>
      <LoginForm lang={lang} />
    </main>
  );
}
