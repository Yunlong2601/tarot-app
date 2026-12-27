import { ASTROLOGY_ARTICLES } from "./astrology.ts";
import { BAZI_ARTICLES } from "./bazi.ts";
import { HUMAN_DESIGN_ARTICLES } from "./human-design.ts";
import { ICHING_ARTICLES } from "./iching.ts";
import { NUMEROLOGY_ARTICLES } from "./numerology.ts";
import { PRACTICES } from "./practices.ts";
import { TAROT_ARTICLES } from "./tarot.ts";
import { ZIWEI_ARTICLES } from "./ziwei.ts";
import type { PracticeId, WikiArticle, WikiLang, WikiPractice } from "./types.ts";
import { wikiHref, wikiPath } from "./copy.ts";

export { PRACTICES } from "./practices.ts";
export { wikiCopy, wikiHref, wikiPath, wikiPrefix } from "./copy.ts";
export * from "./types.ts";

export const WIKI_ARTICLES: WikiArticle[] = [
  ...TAROT_ARTICLES,
  ...BAZI_ARTICLES,
  ...ZIWEI_ARTICLES,
  ...ASTROLOGY_ARTICLES,
  ...HUMAN_DESIGN_ARTICLES,
  ...ICHING_ARTICLES,
  ...NUMEROLOGY_ARTICLES,
];

const byKey = new Map(WIKI_ARTICLES.map((item) => [`${item.practice}/${item.slug}`, item]));

export const practiceById = (id: PracticeId): WikiPractice => PRACTICES.find((item) => item.id === id)!;

export const articlesFor = (practice: PracticeId) => WIKI_ARTICLES.filter((item) => item.practice === practice);

export const articleByPath = (practice: string, slug: string) => byKey.get(`${practice}/${slug}`);

export const articleKey = (item: WikiArticle) => `${item.practice}/${item.slug}`;

export const localeCopy = (item: WikiArticle, lang: WikiLang) => (lang === "zh-hans" ? item.zh : item.en);

export const practiceCopy = (practice: WikiPractice, lang: WikiLang) => (lang === "zh-hans" ? practice.zh : practice.en);

export function wikiSitemapPaths(): string[] {
  return [
    "wiki",
    ...PRACTICES.map((practice) => `wiki/${practice.id}`),
    ...WIKI_ARTICLES.map((item) => `wiki/${item.practice}/${item.slug}`),
  ];
}

export interface WikiSearchDoc {
  href: string;
  practice: PracticeId;
  title: string;
  titleAlt: string;
  summary: string;
  summaryAlt: string;
  keywords: string[];
}

export function wikiSearchDocs(lang: WikiLang): WikiSearchDoc[] {
  return WIKI_ARTICLES.map((item) => {
    const local = localeCopy(item, lang);
    const other = lang === "zh-hans" ? item.en : item.zh;
    return {
      href: wikiHref(lang, `${item.practice}/${item.slug}`),
      practice: item.practice,
      title: local.title,
      titleAlt: other.title,
      summary: local.summary,
      summaryAlt: other.summary,
      keywords: [...item.en.keywords, ...item.zh.keywords, item.slug, item.practice],
    };
  });
}

export function relatedArticles(item: WikiArticle): WikiArticle[] {
  return item.related.map((key) => byKey.get(key)).filter((value): value is WikiArticle => !!value);
}

export function wikiArticlePath(lang: WikiLang, item: WikiArticle) {
  return wikiPath(lang, `${item.practice}/${item.slug}`);
}
