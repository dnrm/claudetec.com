// Content for /links. Add a card to any section (or a new section) and it shows up;
// href can be anything: an external URL, a page on this site ("/blog"), mailto:, etc.
// image is optional (a path in public/); without it the card gets an ASCII cover.

import { getDict, type Locale } from "../../dictionary";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";

export type Card = {
  title: string;
  href?: string; // omit for a non-clickable placeholder card
  eyebrow?: string;
  description?: string;
  image?: string;
  cover?: string; // text on the ASCII cover instead of the card number; hides the title below
};

export const socials = [
  { label: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/claude.tec" },
  { label: "LinkedIn", icon: FaLinkedin, href: "#" }, // TODO: LinkedIn URL
  {
    label: "WhatsApp",
    icon: FaWhatsapp,
    href: "https://chat.whatsapp.com/GGU9hBPTmjWFPSA6fvAyqD?s=cl&p=i&mlu=4&ilr=4&iam=2",
  },
];

// clawd: which canonical animation sits next to the heading (public/clawd/<name>/clawd-<name>.webp).
// video: a YouTube video id, embedded above the cards.
type Section = {
  title: string;
  subtitle?: string;
  clawd?: "pesas" | "confeti" | "saltando";
  video?: string;
  cards: Card[];
};

export const getSections = (lang: Locale): Section[] => {
  const t = getDict(lang);
  const post = t.blog.posts["ganadores-hackathon-oct-24"];
  return [
    {
      title: "Convocatoria",
      cards: [
        {
          title: "Convocatoria Director de TI & Director de Sostenibilidad",
          href: "https://tally.so/r/Z9VPEa",
          cover: "Convocatoria Director de TI & Director de Sostenibilidad",
        },
      ],
    },
    {
      title: t.links.meet,
      clawd: "confeti",
      video: "0vZ_UVLhSQQ",
      cards: [],
    },
    {
      title: t.links.workshops,
      clawd: "pesas",
      cards: [{ title: t.links.soon, description: t.links.soonBody }],
    },
    {
      title: t.blog.title,
      cards: [
        {
          eyebrow: t.blog.title,
          title: post.title,
          image: "/images/hackathon/portada.webp",
          href: `/${lang}/blog/ganadores-hackathon-oct-24`,
        },
      ],
    },
  ];
};
