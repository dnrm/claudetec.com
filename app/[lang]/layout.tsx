import type { Metadata } from "next";
import { Lora } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDict, hasLocale, locales } from "../dictionary";
import { alternates, openGraph, SITE_URL } from "../seo";
import { Footer, Header } from "./site";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const cabinet = localFont({
  variable: "--font-cabinet",
  src: "../../public/brand/fonts/cabinet-grotesk/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2",
  weight: "100 800",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.siteTitle, template: "%s · ClaudeTec" },
    description: t.siteDescription,
    applicationName: "ClaudeTec",
    keywords: t.keywords,
    alternates: alternates(lang),
    openGraph: {
      ...openGraph(lang),
      title: t.siteTitle,
      description: t.siteDescription,
      url: `/${lang}`,
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={getDict(lang).htmlLang}
      className={`${lora.variable} ${cabinet.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
