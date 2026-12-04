"use client";

import { usePathname } from "next/navigation";
import { defaultLocale, locales, type Locale } from "../dictionary";

// Links to the same page in the other locale by swapping the leading /{lang} segment.
export default function LangSwitch({
  lang,
  label,
  text,
  className,
}: {
  lang: Locale;
  label: string;
  text: string;
  className?: string;
}) {
  const other = locales.find((l) => l !== lang) ?? defaultLocale;
  const rest = usePathname().replace(/^\/[^/]+/, "");
  return (
    <a href={`/${other}${rest}`} hrefLang={other} lang={other} aria-label={label} className={className}>
      {text}
    </a>
  );
}
