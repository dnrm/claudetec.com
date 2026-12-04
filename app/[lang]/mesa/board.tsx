import Image from "next/image";
import Link from "next/link";
import { getDict, type Locale } from "../../dictionary";
import { getMembers, roleOf, study } from "./members";

// Team photo + member cards, shared by the home section and /mesa.
// Order and copy live in content/mesa/*.md (from the public/mesa-directiva/ slides).
export default function Board({ lang }: { lang: Locale }) {
  return (
    <>
      <Image
        src="/images/team.webp"
        alt={getDict(lang).mesa.teamAlt}
        width={2000}
        height={889}
        sizes="(min-width: 1024px) 976px, 100vw"
        className="mt-8 h-auto w-full rounded-2xl"
      />
      {/* 4 + 3 on desktop, centered so the last row never leaves a lone card */}
      <ul className="mt-10 flex flex-wrap justify-center gap-6">
        {getMembers().map((m) => (
          <li
            key={m.slug}
            className="group relative flex w-full flex-col overflow-hidden rounded-2xl bg-card sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <Image
              src={m.image}
              alt={m.name}
              width={720}
              height={545}
              sizes="(min-width: 1024px) 230px, (min-width: 640px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg">
                {/* after: stretches the link over the whole card */}
                <Link
                  href={`/${lang}/mesa/${m.slug}`}
                  className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                >
                  {m.name}
                </Link>
              </h3>
              <p className="font-sans font-medium text-accent-ink">{roleOf(m, lang)}</p>
              <p className="mt-1 text-sm text-foreground/60">{study(m, lang)}</p>
              <p className="mt-4 text-foreground/80">{m.bio[0]}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
