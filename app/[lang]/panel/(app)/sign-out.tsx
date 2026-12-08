"use client";
import { createAuthClient } from "@neon/auth/next";
import { useRouter } from "next/navigation";

const authClient = createAuthClient();

export default function SignOut({ lang }: { lang: string }) {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await authClient.signOut();
        router.replace(`/${lang}/panel/entrar`);
        router.refresh();
      }}
      className="py-1 text-sm underline underline-offset-4 hover:text-accent-ink"
    >
      Salir
    </button>
  );
}
