import Image from "next/image";
import Link from "next/link";
import { getDict, type Locale } from "../dictionary";
import LangSwitch from "./lang-switch";
import MobileMenu from "./mobile-menu";
import ScrambleText from "./scramble-text";
import Spinner from "./spinner";

const navLinks = (lang: Locale) => {
  const t = getDict(lang);
  return [
    ...t.pages.map((p) => ({ label: p.title, href: `/${lang}/${p.slug}` })),
    { label: t.nav.mesa, href: `/${lang}/mesa` },
    { label: t.nav.blog, href: `/${lang}/blog` },
    { label: t.nav.contact, href: `/${lang}/contacto` },
  ];
};

// Closing call to action on the home and section pages.
export function JoinCta({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section className="mt-16 rounded-2xl bg-foreground p-8 text-background md:mt-24 md:flex md:items-end md:justify-between md:gap-12 md:p-12">
      <div>
        <h2 className="flex items-end gap-3 text-3xl md:text-5xl">
          <ScrambleText text={t.joinCta.title} glyphClassName="text-accent" />
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative animated webp */}
          <img src="/clawd/bandera/clawd-bandera.webp" alt="" aria-hidden="true" width={48} height={44} loading="lazy" />
        </h2>
        <p className="mt-4 max-w-prose text-lg text-background/80">{t.joinCta.body}</p>
      </div>
      <a
        href="https://www.instagram.com/claude.tec"
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-8 inline-flex shrink-0 items-center gap-2 rounded-full bg-background px-5 py-3 font-sans font-medium text-foreground transition-colors hover:bg-accent md:mt-0"
      >
        {t.joinCta.button}
        <span className="sr-only">{t.newTab}</span>
      </a>
    </section>
  );
}

function FooterLinks({
  title,
  links,
  newTab,
}: {
  newTab: string;
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <nav aria-label={title}>
      <h3 className="text-base">{title}</h3>
      <ul className="mt-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="inline-block py-3 underline-offset-4 hover:text-accent-ink hover:underline md:py-1.5"
              {...(l.external && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {l.label}
              {l.external && (
                <span className="sr-only">{newTab}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Header({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const links = navLinks(lang);
  const switchProps = { lang, label: t.switchLabel, text: t.switchTo };
  // Spanish labels are longer: keep the full nav for xl screens and up, and use the menu button below that.
  const [wide, narrow] = lang === "es" ? ["xl:flex", "xl:hidden"] : ["md:flex", "md:hidden"];
  return (
    <header className="sticky top-0 z-10 border-b border-foreground/10 bg-background">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-2 font-sans text-[15px] font-medium md:py-3">
        <Link href={`/${lang}`} aria-label="ClaudeTec">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo, no optimization needed */}
          <img
            src="/brand/logo/claudetec/claudetec-fondo-claro.svg"
            alt="ClaudeTec"
            width={140}
            height={21}
          />
        </Link>
        <div className={`hidden items-center gap-1 ${wide}`}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-center whitespace-nowrap hover:bg-foreground/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/claude.tec"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 rounded-lg bg-foreground px-4 text-center whitespace-nowrap py-2.5 text-background transition-colors hover:bg-accent hover:text-foreground"
          >
            {t.nav.join}
            <span className="sr-only">
              {t.nav.joinOn}
              {t.newTab}
            </span>
          </a>
          <LangSwitch {...switchProps} className="ml-1 rounded-lg px-3 py-2 hover:bg-foreground/5" />
        </div>
        <div className={`flex items-center ${narrow}`}>
          <LangSwitch {...switchProps} className="inline-flex min-h-11 items-center px-3" />
          <MobileMenu links={links} open={t.menu.open} close={t.menu.close} />
        </div>
      </nav>
    </header>
  );
}

export function Footer({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <footer className="mt-12 border-t border-foreground/15">
      {/* Same marching glyph rows as the mobile menu (ascii-march in globals.css), alternating direction. */}
      <div
        aria-hidden="true"
        className="space-y-1 overflow-hidden py-3 font-mono text-xs leading-none whitespace-nowrap text-accent-ink"
      >
        {["/\\", "+-", "<>"].map((p, i) => (
          <div key={p}>
            <span
              className={`ascii-march inline-block ${i % 2 ? "[animation-direction:reverse]" : ""}`}
            >
              {p.repeat(200)}
            </span>
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo/claudetec/claudetec-fondo-claro.svg"
            alt="ClaudeTec"
            width={140}
            height={21}
            loading="lazy"
          />
          {/* LiFE siempre más chico que el logo de ClaudeTec */}
          <Image
            src="/brand/logo/life/life-fondo-claro-color.png"
            alt="LiFE Grupos Estudiantiles"
            width={110}
            height={18}
            className="mt-5"
          />
          <p className="mt-5 text-sm text-foreground/70">
            {t.footer.note}
          </p>
          <p className="mt-2 text-sm text-foreground/70">
            © {new Date().getFullYear()} ClaudeTec
          </p>
          <div className="mt-4 flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative animated webp */}
            <img src="/clawd/caminando/clawd-caminando.webp" alt="" aria-hidden="true" width={42} height={30} loading="lazy" />
            <Spinner className="font-mono text-sm text-accent-ink" />
          </div>
        </div>
        <FooterLinks title={t.footer.explore} links={navLinks(lang)} newTab={t.newTab} />
        <FooterLinks
          title={t.footer.follow}
          newTab={t.newTab}
          links={[
            {
              label: "Instagram",
              href: "https://www.instagram.com/claude.tec",
              external: true,
            },
          ]}
        />
      </div>
    </footer>
  );
}
