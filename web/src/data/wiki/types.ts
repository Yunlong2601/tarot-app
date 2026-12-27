export const WIKI_LANGS = ["en", "zh-hans"] as const;
export type WikiLang = (typeof WIKI_LANGS)[number];

export const PRACTICE_IDS = [
  "tarot",
  "bazi",
  "ziwei",
  "western-astrology",
  "human-design",
  "i-ching",
  "numerology",
] as const;
export type PracticeId = (typeof PRACTICE_IDS)[number];

export interface WikiLocaleCopy {
  title: string;
  summary: string;
  keywords: string[];
  overview: string[];
  meaning: string[];
  prompts: string[];
  faq: [string, string][];
}

export interface WikiSeeAlso {
  href: string;
  label: { en: string; zh: string };
}

export interface WikiArticle {
  practice: PracticeId;
  slug: string;
  related: string[];
  seeAlso?: WikiSeeAlso[];
  en: WikiLocaleCopy;
  zh: WikiLocaleCopy;
}

export interface WikiPractice {
  id: PracticeId;
  toolPath: string;
  en: { name: string; native: string; summary: string; lead: string };
  zh: { name: string; native: string; summary: string; lead: string };
}

export function isWikiLang(value: string): value is WikiLang {
  return (WIKI_LANGS as readonly string[]).includes(value);
}

export function isPracticeId(value: string): value is PracticeId {
  return (PRACTICE_IDS as readonly string[]).includes(value);
}

export function article(
  practice: PracticeId,
  slug: string,
  related: string[],
  en: WikiLocaleCopy,
  zh: WikiLocaleCopy,
  seeAlso?: WikiSeeAlso[],
): WikiArticle {
  return { practice, slug, related, en, zh, seeAlso };
}
