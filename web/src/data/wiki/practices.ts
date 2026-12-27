import type { WikiPractice } from "./types.ts";

export const PRACTICES: WikiPractice[] = [
  {
    id: "tarot",
    toolPath: "read",
    en: {
      name: "Tarot",
      native: "Tarot",
      summary: "Foundations for reading a physical Rider-Waite-Smith deck, with links into the card and spread library.",
      lead: "These notes explain the deck, suits, courts, reversals and spreads. Full card meanings stay on the existing card pages.",
    },
    zh: {
      name: "塔罗牌",
      native: "塔罗牌",
      summary: "阅读实体韦特系塔罗牌的基础，并链到本站牌义与牌阵页。",
      lead: "这些笔记说明牌组、花色、宫廷牌、逆位与牌阵。完整牌义仍在原有的牌页。",
    },
  },
  {
    id: "bazi",
    toolPath: "tools/bazi",
    en: {
      name: "BaZi",
      native: "八字命理",
      summary: "Five Elements, Ten Gods and the core Four Pillars ideas used as a mirror for temperament and timing.",
      lead: "BaZi, or Four Pillars of Destiny, maps a birth time onto stems, branches, elements and Ten Gods. Read it as a language for reflection.",
    },
    zh: {
      name: "八字命理",
      native: "八字命理",
      summary: "五行、十神与四柱核心概念，用作性情与时机的对照，而非断语。",
      lead: "八字把出生时间排成天干地支、五行与十神。把它当作自我反思的语言，而不是命运判决。",
    },
  },
  {
    id: "ziwei",
    toolPath: "tools/ziwei",
    en: {
      name: "Zi Wei Dou Shu",
      native: "紫微斗数",
      summary: "The 14 major stars and 12 palaces of the Zi Wei chart, written as prompts rather than verdicts.",
      lead: "Zi Wei Dou Shu places stars in twelve life palaces. Use each star and palace as a question about attention, work and relationship.",
    },
    zh: {
      name: "紫微斗数",
      native: "紫微斗数",
      summary: "十四主星与十二宫概览，写成提问，而不是吉凶判决。",
      lead: "紫微斗数把星曜放入十二宫。每颗主星、每个宫位都可以变成关于注意力、工作与关系的问题。",
    },
  },
  {
    id: "western-astrology",
    toolPath: "tools/natal-chart",
    en: {
      name: "Western Astrology",
      native: "西方占星",
      summary: "Twelve signs, core planets and twelve houses as a vocabulary for temperament and life areas.",
      lead: "Western astrology describes signs, planets and houses. These pages stay with traditional meanings and reflection, not forecasts.",
    },
    zh: {
      name: "西方占星",
      native: "西方占星",
      summary: "十二星座、主要行星与十二宫，作为性情与生活领域的词汇。",
      lead: "西方占星用星座、行星与宫位描述主题。这些页面只谈传统含义与反思，不做运势预报。",
    },
  },
  {
    id: "human-design",
    toolPath: "tools/human-design",
    en: {
      name: "Human Design",
      native: "人类图",
      summary: "Five energy types, inner authorities and nine centers, framed as experiments in how you decide and spend energy.",
      lead: "Human Design combines several older systems into a bodygraph. Use the free calculator to see type, authority and centers, then read these notes as reflection prompts.",
    },
    zh: {
      name: "人类图",
      native: "人类图",
      summary: "五种能量类型、内在权威与九大中心，用来观察你如何决定与使用精力。",
      lead: "人类图把几套旧系统合成一张身体图。可用免费排盘查看类型、权威与中心，再把这些笔记当作反思提问。",
    },
  },
  {
    id: "i-ching",
    toolPath: "tools/i-ching",
    en: {
      name: "I Ching",
      native: "易经",
      summary: "The eight trigrams, changing lines and a simple casting guide for contemplative use.",
      lead: "The I Ching, or Book of Changes, is a classic of images and changing lines. Cast with the free browser tool, then use the figure to frame a question rather than to outsource a decision.",
    },
    zh: {
      name: "易经",
      native: "易经",
      summary: "八卦、变爻与简易起卦说明，供静心对照使用。",
      lead: "《易经》是意象与变爻的经典。可用免费浏览器工具起卦，再用卦象整理问题，而不是把决定交给卦象。",
    },
  },
  {
    id: "numerology",
    toolPath: "tools/life-path",
    en: {
      name: "Numerology",
      native: "生命灵数",
      summary: "Life Path numbers 1–9 and master numbers 11, 22 and 33, matching the free Life Path calculator.",
      lead: "Life Path numerology reduces a birth date to a single digit or a master number. Treat the result as a theme to test against your own life.",
    },
    zh: {
      name: "生命灵数",
      native: "生命灵数",
      summary: "生命道路数 1–9 与大师数 11、22、33，对应免费生命灵数工具。",
      lead: "生命灵数把出生日期化成一位数或大师数。把结果当作可对照自身经历的主题。",
    },
  },
];
