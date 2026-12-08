"use client";
import { createAuthClient } from "@neon/auth/next";
import { useRouter } from "next/navigation";
import { useState } from "react";

const authClient = createAuthClient();
const input = "mt-1 w-full rounded-full border border-foreground/25 bg-background px-5 py-3";
const button = "mt-6 w-full rounded-full bg-foreground px-5 py-3 font-sans font-medium text-background transition-colors hover:bg-accent hover:text-foreground disabled:opacity-60";

// Sign in, create account, and the emailed verification code. Access is decided on the server (auth.ts):
// a verified email on the PANEL_EMAILS list.
export default function LoginForm({ lang }: { lang: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<"in" | "up" | "verify">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPending(true);
    try {
      if (mode === "verify") {
        const { error } = await authClient.emailOtp.verifyEmail({ email, otp: code });
        if (error) return setError(error.message ?? "Código inválido.");
        // Verified: sign in (auto-sign-in may already have happened, signing in again is harmless).
        const res = await authClient.signIn.email({ email, password });
        if (res.error) return setError(res.error.message ?? "No se pudo entrar.");
      } else if (mode === "up") {
        const { data, error } = await authClient.signUp.email({ email, password, name: email.split("@")[0] });
        if (error) return setError(error.message ?? "No se pudo crear la cuenta.");
        if (data?.user && !data.user.emailVerified) return setMode("verify");
      } else {
        const { error } = await authClient.signIn.email({ email, password });
        if (error) return setError(error.message ?? "Correo o contraseña incorrectos.");
      }
      router.replace(`/${lang}/panel`);
      router.refresh();
    } catch {
      setError("Algo salió mal. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8">
      {mode === "verify" ? (
        <>
          <p className="text-foreground/80">Te enviamos un código a {email}. Escríbelo aquí.</p>
          <label htmlFor="code" className="mt-4 block text-sm font-medium">Código</label>
          <input id="code" value={code} onChange={(e) => setCode(e.target.value)} required inputMode="numeric" autoComplete="one-time-code" className={input} />
        </>
      ) : (
        <>
          <label htmlFor="email" className="block text-sm font-medium">Correo</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className={input} />
          <label htmlFor="password" className="mt-4 block text-sm font-medium">Contraseña</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete={mode === "up" ? "new-password" : "current-password"} className={input} />
        </>
      )}
      <button disabled={pending} className={button}>
        {mode === "in" ? "Entrar" : mode === "up" ? "Crear cuenta" : "Verificar"}
      </button>
      <p aria-live="polite" className="mt-3 text-sm text-red-700">{error}</p>
      {mode !== "verify" && (
        <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-4 font-sans text-sm font-medium text-accent-ink underline underline-offset-4">
          {mode === "in" ? "Primera vez: crear cuenta" : "Ya tengo cuenta"}
        </button>
      )}
    </form>
  );
}
