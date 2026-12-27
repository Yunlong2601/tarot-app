import type { WikiLang } from "./types.ts";

export interface WikiUiCopy {
  wiki: string;
  hubTitle: string;
  hubH1: string;
  hubLead: string;
  hubDescription: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchHint: string;
  allPractices: string;
  results: string;
  noResults: string;
  browse: string;
  articles: string;
  overview: string;
  meaning: string;
  prompts: string;
  faq: string;
  related: string;
  seeAlso: string;
  tryTool: string;
  tryToolLead: string;
  openTool: string;
  disclaimer: string;
  entertainment: string;
  practiceCrumb: string;
  otherLanguage: string;
  otherLanguageName: string;
}

const en: WikiUiCopy = {
  wiki: "Wiki",
  hubTitle: "Metaphysics and astrology wiki · ShenTarot",
  hubH1: "A wiki for reflection, not prediction",
  hubLead: "Search seven practices in English and Simplified Chinese: tarot, BaZi, Zi Wei Dou Shu, Western astrology, Human Design, the I Ching and numerology. Each entry is a study note you can take back to a free tool.",
  hubDescription: "Searchable ShenTarot wiki for tarot, BaZi, Zi Wei Dou Shu, Western astrology, Human Design, I Ching and numerology. Entertainment and self-reflection, not predictions.",
  searchLabel: "Search the wiki",
  searchPlaceholder: "Search English or Chinese titles, keywords and summaries",
  searchHint: "Search runs in this browser. Nothing is sent to a server.",
  allPractices: "All practices",
  results: "{n} entries",
  noResults: "No entries match that search. Try a shorter word, or clear the practice filter.",
  browse: "Browse by practice",
  articles: "Entries",
  overview: "Overview",
  meaning: "Core archetype and meaning",
  prompts: "Reflection prompts",
  faq: "Questions people ask",
  related: "Related wiki entries",
  seeAlso: "On this site",
  tryTool: "Try the free tool",
  tryToolLead: "Use the matching browser tool, then come back and write what you noticed.",
  openTool: "Open the free tool",
  disclaimer: "Entertainment and self-reflection, not predictions. These notes are not medical, legal, financial or other professional advice.",
  entertainment: "For entertainment and self-reflection.",
  practiceCrumb: "Practice",
  otherLanguage: "Read in Simplified Chinese",
  otherLanguageName: "简体中文",
};

const zh: WikiUiCopy = {
  wiki: "百科",
  hubTitle: "玄学与占星百科 · ShenTarot",
  hubH1: "用来对照自己的百科，并非预测",
  hubLead: "用中英文检索七种练习：塔罗牌、八字命理、紫微斗数、西方占星、人类图、易经与生命灵数。每篇都是学习笔记，读完可以回到免费工具里对照。",
  hubDescription: "ShenTarot 可检索百科：塔罗牌、八字、紫微斗数、西方占星、人类图、易经与生命灵数。仅供参考与自我反思，并非预测。",
  searchLabel: "检索百科",
  searchPlaceholder: "搜索中英文标题、关键词和摘要",
  searchHint: "检索只在此浏览器中进行，不会发到服务器。",
  allPractices: "全部练习",
  results: "{n} 篇",
  noResults: "没有符合的条目。可以换一个更短的词，或取消练习筛选。",
  browse: "按练习浏览",
  articles: "条目",
  overview: "概述",
  meaning: "核心原型与含义",
  prompts: "反思提问",
  faq: "常见问题",
  related: "相关百科条目",
  seeAlso: "本站相关页面",
  tryTool: "试用免费工具",
  tryToolLead: "打开对应的浏览器工具，再回来写下你注意到的事。",
  openTool: "打开免费工具",
  disclaimer: "仅供参考与自我反思，并非预测。这些笔记不能代替医疗、法律、财务或其他专业建议。",
  entertainment: "仅供参考与自我反思。",
  practiceCrumb: "练习",
  otherLanguage: "阅读英文版",
  otherLanguageName: "English",
};

export const wikiCopy = (lang: WikiLang): WikiUiCopy => (lang === "zh-hans" ? zh : en);

export const wikiPrefix = (lang: WikiLang) => (lang === "en" ? "" : "zh-hans/");

/** Path without locale prefix, for Base.astro (`wiki`, `wiki/bazi`). */
export const wikiPath = (_lang: WikiLang, path = "") => `wiki${path ? `/${path}` : ""}`;

export const wikiHref = (lang: WikiLang, path = "") => `/${wikiPrefix(lang)}${wikiPath(lang, path)}`;
