"use client";

import { useRouter } from "next/navigation";

export default function BackButton({ label }: { label: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="rounded-full border border-foreground/25 px-6 py-3 transition-colors hover:bg-foreground hover:text-background"
    >
      {label}
    </button>
  );
}
