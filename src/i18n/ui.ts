export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A string in every locale */
export type Localized = Record<Locale, string>;

export const htmlLang: Record<Locale, string> = { en: "en", pt: "pt-BR" };

const ui = {
  en: {
    "nav.work": "Work",
    "nav.writing": "Writing",
    "nav.about": "About",
    "nav.language": "Language",
    "theme.toLight": "Switch to light mode",
    "theme.toDark": "Switch to dark mode",
    "home.group.now": "Projects",
    "home.group.earlier": "Earlier",
    "home.experience": "Experience",
    "home.years": "years of doing this, and counting",
    "home.education": "Education",
    "home.certifications": "Certifications",
    "home.writing": "Writing",
    "home.empty.title": "Nothing here yet",
    "home.empty.subtitle": "The first post is still in drafts.",
    "job.present": "now",
    "project.next": "Next project",
    "project.builtWith": "Built with",
    "project.links": "Links",
    "writing.description": "Notes on building software, animation, and whatever I'm learning at the moment.",
    "writing.all": "All posts",
    "writing.soon": "coming soon, promise",
    "writing.older": "Older post",
    "writing.draft": "draft",
    "about.title": "About",
    "about.thatsMe": "that's me!",
    "about.toolbox": "Toolbox",
  },
  pt: {
    "nav.work": "Trabalhos",
    "nav.writing": "Textos",
    "nav.about": "Sobre",
    "nav.language": "Idioma",
    "theme.toLight": "Mudar para o modo claro",
    "theme.toDark": "Mudar para o modo escuro",
    "home.group.now": "Projetos",
    "home.group.earlier": "Antes",
    "home.experience": "Experiência",
    "home.years": "anos fazendo isso, e contando",
    "home.education": "Formação",
    "home.certifications": "Certificações",
    "home.writing": "Textos",
    "home.empty.title": "Nada por aqui ainda",
    "home.empty.subtitle": "O primeiro texto ainda está no rascunho.",
    "job.present": "hoje",
    "project.next": "Próximo projeto",
    "project.builtWith": "Feito com",
    "project.links": "Links",
    "writing.description": "Notas sobre construir software, animação e o que mais eu estiver aprendendo no momento.",
    "writing.all": "Todos os textos",
    "writing.soon": "em breve, prometo",
    "writing.older": "Texto anterior",
    "writing.draft": "rascunho",
    "about.title": "Sobre",
    "about.thatsMe": "sou eu!",
    "about.toolbox": "Ferramentas",
  },
} satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof ui)["en"];

export function useTranslations(locale: Locale) {
  return (key: UIKey) => ui[locale][key];
}

export function toLocale(value: string | undefined): Locale {
  return value === "pt" ? "pt" : "en";
}

/** Static paths for pages that exist once per locale; English has no prefix */
export function localeParams() {
  return locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale } }));
}

/** "/about" -> "/pt/about" for Portuguese, unchanged for English */
export function localizePath(path: string, locale: Locale) {
  const clean = stripLocale(path);
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** "/pt/about" -> "/about" */
export function stripLocale(path: string) {
  const stripped = path.replace(/^\/pt(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

export function readingTime(body: string | undefined, locale: Locale) {
  const words = (body ?? "").trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return locale === "pt" ? `${minutes} min de leitura` : `${minutes} min read`;
}

/** "2026-04" -> "Apr 2026" / "abr. de 2026" */
export function formatMonth(month: string, locale: Locale) {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString(htmlLang[locale], {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatDate(date: Date, locale: Locale) {
  // Frontmatter dates parse as UTC midnight; format them in UTC so they don't shift a day
  return date.toLocaleDateString(htmlLang[locale], { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}
