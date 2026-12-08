// All UI copy, one object per locale. `en` must match the shape of `es`, so a missing key is a type error.
// Routes keep their Spanish slugs (/en/quienes-somos) so both languages share one set of URLs and params.
// Not translated: member bios/interests (content/mesa/*.md), hackathon team names.

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

const es = {
  htmlLang: "es",
  ogLocale: "es_MX",
  switchTo: "English",
  switchLabel: "Cambiar idioma a inglés",
  siteTitle: "ClaudeTec · Grupo estudiantil de IA del Tec de Monterrey",
  siteDescription:
    "ClaudeTec es un grupo estudiantil independiente del Tec de Monterrey, campus Monterrey, que explora y aprende inteligencia artificial con Claude. Eventos, talleres y el Hackathon Claude.",
  keywords: [
    "ClaudeTec",
    "Claude",
    "inteligencia artificial",
    "IA",
    "grupo estudiantil",
    "Tec de Monterrey",
    "Monterrey",
    "Hackathon Claude",
  ],
  ogAlt: "Integrantes de ClaudeTec en el Tec de Monterrey, campus Monterrey",
  newTab: " (se abre en otra pestaña)",
  menu: { open: "Menú", close: "Cerrar" },
  notFound: {
    title: "Página no encontrada",
    body: "La página que buscas no existe o se movió.",
    home: "Ir al inicio",
    back: "Volver",
  },
  // Unconfirmed copy (see PRODUCT.md): "Qué hacemos" activities and "todas las carreras".
  pages: [
    {
      slug: "quienes-somos",
      title: "Quiénes somos",
      body: "Somos un grupo estudiantil independiente del Tec de Monterrey que explora y aprende IA con Claude.",
    },
    {
      slug: "que-hacemos",
      title: "Qué hacemos",
      body: "Talleres, charlas y proyectos con Claude y herramientas de IA.",
    },
    {
      slug: "eventos",
      title: "Próximos eventos",
      body: "Hackathon Claude: 3 de octubre. Horario, lugar y próximos eventos, primero en nuestro Instagram, @claude.tec.",
      more: { label: "Ganadores del Hackathon Claude", href: "/blog/ganadores-hackathon-oct-24" },
    },
  ] as { slug: string; title: string; body: string; more?: { label: string; href: string } }[],
  nav: { mesa: "Mesa directiva", blog: "Blog", contact: "Contacto", join: "Únete a la comunidad", joinOn: " en Instagram" },
  hero: {
    tagline: "Comunidad estudiantil de IA · Tec de Monterrey, campus Monterrey",
    join: "Únete a la comunidad",
    joinOn: " en WhatsApp",
    follow: "Síguenos en Instagram",
  },
  newsletter: {
    title: "Newsletter",
    body: "Novedades de ClaudeTec y noticias sobre Claude, directo a tu correo. Sin spam.",
    label: "Correo electrónico",
    placeholder: "tu@correo.com",
    button: "Suscribirme",
    ok: "¡Listo! Te avisaremos cuando salga el primer número.",
    invalid: "Revisa tu correo: no parece válido.",
    error: "Algo salió mal. Inténtalo de nuevo.",
  },
  contact: {
    title: "Contacto",
    description: "Escríbenos o suscríbete al newsletter de ClaudeTec.",
    body: "La forma más rápida de contactarnos es Instagram: @claude.tec. Para enterarte de lo que viene, suscríbete al newsletter.",
  },
  joinCta: {
    title: "Únete",
    body: "Abierto a estudiantes de todas las carreras. Para unirte, escríbenos en Instagram: @claude.tec.",
    button: "Escríbenos en Instagram",
  },
  footer: {
    note: "*Somos un grupo estudiantil independiente del Tec de Monterrey. No estamos asociados a Anthropic.",
    explore: "Explora",
    follow: "Síguenos",
  },
  home: { term: "Gestión 2026–2027" },
  mesa: {
    title: "Mesa directiva",
    description: "Mesa directiva de ClaudeTec, gestión 2026–2027.",
    teamAlt: "Mesa directiva de ClaudeTec, gestión 2026–2027",
    semester: "semestre",
    interests: "Intereses",
    contact: "Contacto",
    website: "Sitio web",
    email: "Correo",
    roles: {} as Record<string, string>,
  },
  blog: {
    title: "Blog",
    description: "Noticias, resultados y crónicas de los eventos de ClaudeTec.",
    read: "Leer →",
    back: "← Blog",
    posts: {
      "ganadores-hackathon-oct-24": {
        title: "Ganadores del Hackathon Claude",
        description: "Primer, segundo y tercer lugar del Hackathon Claude de ClaudeTec.",
      },
    } as Record<string, { title: string; description: string }>,
    hackathon: {
      ogAlt: "Hackathon Claude de ClaudeTec",
      intro: "Gracias a todos los equipos que participaron. Estos son los tres proyectos que se llevaron el podio.",
      coverAlt: "Equipo organizador del Hackathon Claude frente a la pantalla del evento",
      podium: "Podio",
      places: { 1: "1.er lugar", 2: "2.º lugar", 3: "3.er lugar" } as Record<1 | 2 | 3, string>,
    },
  },
  links: {
    title: "Links",
    description: "Redes, videos y todo lo de ClaudeTec en un solo lugar.",
    meet: "Conoce Claude",
    workshops: "Talleres y cursos",
    soon: "Próximamente",
    soonBody: "Estamos preparando los siguientes talleres.",
  },
};

export type Dict = typeof es;

const en: Dict = {
  htmlLang: "en",
  ogLocale: "en_US",
  switchTo: "Español",
  switchLabel: "Switch language to Spanish",
  siteTitle: "ClaudeTec · AI student group at Tec de Monterrey",
  siteDescription:
    "ClaudeTec is an independent student group at Tec de Monterrey, Monterrey campus, that explores and learns artificial intelligence with Claude. Events, workshops and the Claude Hackathon.",
  keywords: [
    "ClaudeTec",
    "Claude",
    "artificial intelligence",
    "AI",
    "student group",
    "Tec de Monterrey",
    "Monterrey",
    "Claude Hackathon",
  ],
  ogAlt: "ClaudeTec members at Tec de Monterrey, Monterrey campus",
  newTab: " (opens in a new tab)",
  menu: { open: "Menu", close: "Close" },
  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or was moved.",
    home: "Go home",
    back: "Go back",
  },
  pages: [
    {
      slug: "quienes-somos",
      title: "About us",
      body: "We are an independent student group at Tec de Monterrey that explores and learns AI with Claude.",
    },
    {
      slug: "que-hacemos",
      title: "What we do",
      body: "Workshops, talks and projects with Claude and AI tools.",
    },
    {
      slug: "eventos",
      title: "Upcoming events",
      body: "Claude Hackathon: October 3. Schedule, venue and upcoming events, first on our Instagram, @claude.tec.",
      more: { label: "Claude Hackathon winners", href: "/blog/ganadores-hackathon-oct-24" },
    },
  ],
  nav: { mesa: "Board", blog: "Blog", contact: "Contact", join: "Join the community", joinOn: " on Instagram" },
  hero: {
    tagline: "Student AI community · Tec de Monterrey, Monterrey campus",
    join: "Join the community",
    joinOn: " on WhatsApp",
    follow: "Follow us on Instagram",
  },
  newsletter: {
    title: "Newsletter",
    body: "ClaudeTec updates and Claude news, straight to your inbox. No spam.",
    label: "Email address",
    placeholder: "you@email.com",
    button: "Subscribe",
    ok: "Done! We'll let you know when the first issue is out.",
    invalid: "Check your email: it doesn't look valid.",
    error: "Something went wrong. Please try again.",
  },
  contact: {
    title: "Contact",
    description: "Write to us or subscribe to the ClaudeTec newsletter.",
    body: "The fastest way to reach us is Instagram: @claude.tec. To hear what's coming next, subscribe to the newsletter.",
  },
  joinCta: {
    title: "Join us",
    body: "Open to students from every major. To join, message us on Instagram: @claude.tec.",
    button: "Message us on Instagram",
  },
  footer: {
    note: "*We are an independent student group at Tec de Monterrey. We are not affiliated with Anthropic.",
    explore: "Explore",
    follow: "Follow us",
  },
  home: { term: "2026–2027 term" },
  mesa: {
    title: "Board",
    description: "ClaudeTec board, 2026–2027 term.",
    teamAlt: "ClaudeTec board, 2026–2027 term",
    semester: "semester",
    interests: "Interests",
    contact: "Contact",
    website: "Website",
    email: "Email",
    roles: {
      "Director de Comunicación": "Communications Director",
      "Directora de Responsabilidad Social": "Social Responsibility Director",
      "Director de TI": "IT Director",
      "Director de Finanzas": "Finance Director",
      Vicepresidente: "Vice President",
      Presidente: "President",
      "Director de Proyectos": "Projects Director",
    },
  },
  blog: {
    title: "Blog",
    description: "News, results and recaps of ClaudeTec events.",
    read: "Read →",
    back: "← Blog",
    posts: {
      "ganadores-hackathon-oct-24": {
        title: "Claude Hackathon winners",
        description: "First, second and third place at ClaudeTec's Claude Hackathon.",
      },
    },
    hackathon: {
      ogAlt: "ClaudeTec's Claude Hackathon",
      intro: "Thanks to every team that took part. These are the three projects that made the podium.",
      coverAlt: "Claude Hackathon organizing team in front of the event screen",
      podium: "Podium",
      places: { 1: "1st place", 2: "2nd place", 3: "3rd place" },
    },
  },
  links: {
    title: "Links",
    description: "Socials, videos and everything ClaudeTec in one place.",
    meet: "Meet Claude",
    workshops: "Workshops and courses",
    soon: "Coming soon",
    soonBody: "We are preparing the next workshops.",
  },
};

export const dictionaries: Record<Locale, Dict> = { es, en };
export const getDict = (lang: Locale) => dictionaries[lang];
