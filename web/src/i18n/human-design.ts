import type { Locale } from "./index.ts";
import type { Authority, CenterId, ChannelDef, DefinitionKind, EnergyType, PlanetKey } from "../lib/human-design.ts";

export interface HdCopy {
  title: string;
  h1: string;
  lead: string;
  description: string;
  crumb: string;
  tile: string;
  tileText: string;
  disclaimer: string;
  entertainment: string;
  localOnly: string;
  sampleNote: string;
  calculate: string;
  resetSample: string;
  date: string;
  time: string;
  place: string;
  customPlace: string;
  offsetHours: string;
  offsetMinutes: string;
  offsetHint: string;
  invalid: string;
  type: string;
  strategy: string;
  authority: string;
  profile: string;
  definition: string;
  definedCenters: string;
  openCenters: string;
  channels: string;
  hanging: string;
  activations: string;
  personality: string;
  design: string;
  body: string;
  gateLine: string;
  colorTone: string;
  prompts: string;
  exportMd: string;
  print: string;
  engineNote: string;
  warnings: string;
  types: Record<EnergyType, string>;
  strategies: Record<EnergyType, string>;
  authorities: Record<Authority, string>;
  definitions: Record<DefinitionKind, string>;
  centers: Record<CenterId, string>;
  bodies: Record<PlanetKey, string>;
  promptByType: Record<EnergyType, string[]>;
}

const en: HdCopy = {
  title: "Human Design chart calculator · ShenTarot",
  h1: "Human Design chart",
  lead: "Enter a birth date, time and place to draw a BodyGraph in this browser. Use the Type, Strategy and Authority as reflection prompts, not as a verdict.",
  description: "Free browser Human Design calculator: BodyGraph, Type, Strategy, Authority, Profile, defined centers and channels. For entertainment and self-reflection.",
  crumb: "Human Design",
  tile: "Human Design chart",
  tileText: "A BodyGraph with Type, Strategy, Authority and reflection prompts.",
  disclaimer: "For entertainment and self-reflection only. A Human Design chart is not a prediction, and it is not medical, legal, financial or other professional advice.",
  entertainment: "Entertainment and self-reflection, not predictions.",
  localOnly: "Everything is calculated in this browser. Birth details are not uploaded.",
  sampleNote: "A sample chart is shown so you can see the layout. Replace it with your own birth details.",
  calculate: "Draw the chart",
  resetSample: "Show sample chart",
  date: "Birth date",
  time: "Birth time",
  place: "Birth place or timezone",
  customPlace: "Custom UTC offset",
  offsetHours: "UTC offset hours",
  offsetMinutes: "Offset minutes",
  offsetHint: "Use a city preset when you can. A custom offset skips daylight-saving history, so enter the offset that was actually in force at birth.",
  invalid: "Please enter a valid birth date, time and place or UTC offset.",
  type: "Energy Type",
  strategy: "Strategy",
  authority: "Authority",
  profile: "Profile",
  definition: "Definition",
  definedCenters: "Defined centers",
  openCenters: "Open centers",
  channels: "Active channels",
  hanging: "Hanging gates",
  activations: "Planetary activations",
  personality: "Personality",
  design: "Design",
  body: "Body",
  gateLine: "Gate.line",
  colorTone: "Color.tone",
  prompts: "Reflection prompts",
  exportMd: "Export Markdown",
  print: "Print / Save PDF",
  engineNote: "Activations come from the MIT hd-chart-engine path (astronomy-engine). Gate, line and color are the reliable fields; tone and base are estimates. City presets use historical time zones. No chart is stored.",
  warnings: "Notes",
  types: {
    manifestor: "Manifestor",
    generator: "Generator",
    manifestingGenerator: "Manifesting Generator",
    projector: "Projector",
    reflector: "Reflector",
  },
  strategies: {
    manifestor: "Inform before you act",
    generator: "Wait to respond",
    manifestingGenerator: "Wait to respond, then inform",
    projector: "Wait for the invitation",
    reflector: "Wait a lunar cycle",
  },
  authorities: {
    emotional: "Emotional (Solar Plexus)",
    sacral: "Sacral",
    splenic: "Splenic",
    egoManifested: "Ego manifested",
    egoProjected: "Ego projected",
    selfProjected: "Self-projected",
    mental: "Mental / environmental",
    lunar: "Lunar",
  },
  definitions: {
    none: "No definition",
    single: "Single definition",
    split: "Split definition",
    triple: "Triple split",
    quadruple: "Quadruple split",
  },
  centers: {
    head: "Head",
    ajna: "Ajna",
    throat: "Throat",
    g: "G",
    heart: "Heart",
    sacral: "Sacral",
    spleen: "Spleen",
    solar: "Solar Plexus",
    root: "Root",
  },
  bodies: {
    sun: "Sun",
    earth: "Earth",
    moon: "Moon",
    north_node: "North Node",
    south_node: "South Node",
    mercury: "Mercury",
    venus: "Venus",
    mars: "Mars",
    jupiter: "Jupiter",
    saturn: "Saturn",
    uranus: "Uranus",
    neptune: "Neptune",
    pluto: "Pluto",
  },
  promptByType: {
    manifestor: [
      "Where did acting without a word of notice create friction that a simple heads-up would have spared?",
      "Which urge this week is actually yours, and which one is a reaction to someone else's pressure?",
      "Who needs a short, factual heads-up before you start, even if the work feels private?",
    ],
    generator: [
      "What actually lit a sacral yes in your body this week, and what only sounded reasonable?",
      "Where did you start something before a real response, then feel the energy drain?",
      "Which invitation, task or question is waiting for a gut response rather than a quick yes?",
    ],
    manifestingGenerator: [
      "Where did you skip the pause to respond, then have to redo the work?",
      "After a clear response, who still needed a short heads-up before you moved?",
      "Which multi-step plan is yours to follow, and which step is only borrowed urgency?",
    ],
    projector: [
      "Where did you offer guidance that nobody asked for, and what happened to your energy?",
      "Which invitation this month felt clean, specific and timed well?",
      "What would rest look like before the next request arrives?",
    ],
    reflector: [
      "Which rooms, teams or cities leave you clearer after a day, and which leave you foggy?",
      "What decision would look different if you watched it across a full lunar cycle?",
      "Whose mood are you carrying that is not actually yours?",
    ],
  },
};

const zhHans: HdCopy = {
  title: "人类图排盘计算器 · ShenTarot",
  h1: "人类图排盘",
  lead: "输入出生日期、时间和地点，在此浏览器中排出人体图。把类型、策略与内在权威当作自我反思的提示，而不是定论。",
  description: "免费浏览器人类图工具：人体图、类型、策略、内在权威、人生角色、定义中心与通道。仅供娱乐和自我反思。",
  crumb: "人类图",
  tile: "人类图排盘",
  tileText: "人体图、类型、策略、内在权威与反思提问。",
  disclaimer: "仅供娱乐和自我反思。人类图不是预测，也不能代替医疗、法律、财务或其他专业建议。",
  entertainment: "仅供娱乐和自我反思，并非预测。",
  localOnly: "全部在此浏览器中计算。出生资料不会上传。",
  sampleNote: "页面先显示一张示例盘，方便查看版式。你可以改成自己的出生资料。",
  calculate: "排出命盘",
  resetSample: "显示示例盘",
  date: "出生日期",
  time: "出生时间",
  place: "出生地点或时区",
  customPlace: "自定义 UTC 偏移",
  offsetHours: "UTC 偏移（小时）",
  offsetMinutes: "偏移分钟",
  offsetHint: "尽量选用城市预设。自定义偏移不会计算历史夏令时，请填写出生当时实际使用的时差。",
  invalid: "请填写有效的出生日期、时间和地点或 UTC 偏移。",
  type: "能量类型",
  strategy: "策略",
  authority: "内在权威",
  profile: "人生角色",
  definition: "定义",
  definedCenters: "定义中心",
  openCenters: "开放中心",
  channels: "活跃通道",
  hanging: "悬挂闸门",
  activations: "行星激活",
  personality: "意识（个性）",
  design: "潜意识（设计）",
  body: "星体",
  gateLine: "闸门.爻",
  colorTone: "颜色.音调",
  prompts: "反思提问",
  exportMd: "导出 Markdown",
  print: "打印 / 保存 PDF",
  engineNote: "激活数据来自 MIT 许可的 hd-chart-engine（astronomy-engine）。闸门、爻与颜色较可靠；音调与基数仅为估计。城市预设使用历史时区。排盘不会被保存。",
  warnings: "说明",
  types: {
    manifestor: "显示者",
    generator: "生产者",
    manifestingGenerator: "显示生产者",
    projector: "投射者",
    reflector: "反映者",
  },
  strategies: {
    manifestor: "行动前先告知",
    generator: "等待回应",
    manifestingGenerator: "先等待回应，再告知",
    projector: "等待邀请",
    reflector: "等待一个月亮周期",
  },
  authorities: {
    emotional: "情绪权威（情绪中心）",
    sacral: "荐骨权威",
    splenic: "直觉权威",
    egoManifested: "意志力显示权威",
    egoProjected: "意志力投射权威",
    selfProjected: "自我投射权威",
    mental: "心智 / 环境权威",
    lunar: "月亮权威",
  },
  definitions: {
    none: "无定义",
    single: "一分人",
    split: "二分人",
    triple: "三分人",
    quadruple: "四分人",
  },
  centers: {
    head: "头脑",
    ajna: "逻辑",
    throat: "喉咙",
    g: "G中心",
    heart: "意志力",
    sacral: "荐骨",
    spleen: "直觉",
    solar: "情绪",
    root: "根部",
  },
  bodies: {
    sun: "太阳",
    earth: "地球",
    moon: "月亮",
    north_node: "北交点",
    south_node: "南交点",
    mercury: "水星",
    venus: "金星",
    mars: "火星",
    jupiter: "木星",
    saturn: "土星",
    uranus: "天王星",
    neptune: "海王星",
    pluto: "冥王星",
  },
  promptByType: {
    manifestor: [
      "哪一次没有事先说明就行动，其实一句简单告知就能减少摩擦？",
      "这周哪一个冲动真正属于你，哪一个只是对别人压力的反应？",
      "即使事情看起来很私人，开始之前谁需要一句简短、具体的告知？",
    ],
    generator: [
      "这周身体里真正亮起的“嗯”是什么，哪一件只是听起来合理？",
      "哪一次还没等到真实回应就开工，随后觉得能量被抽干？",
      "哪个邀请、任务或问题，值得等一个直觉回应，而不是立刻答应？",
    ],
    manifestingGenerator: [
      "哪一次跳过了回应的停顿，后来又把事情重做一遍？",
      "在清楚回应之后，谁仍然需要你先打一声招呼再行动？",
      "哪一份多步骤计划真正属于你，哪一步只是借来的着急？",
    ],
    projector: [
      "哪一次你给出了没人邀请的指导，事后能量如何？",
      "这个月哪一次邀请是清楚、具体、时机也对的？",
      "在下一个请求到来之前，休息可以是什么样子？",
    ],
    reflector: [
      "哪些房间、团队或城市让你一天后更清楚，哪些让你更浑浊？",
      "如果用一整个月亮周期来观察，哪个决定会看起来不一样？",
      "你正在带着谁的情绪，而那其实并不属于你？",
    ],
  },
};

function clone(base: HdCopy, over: Partial<HdCopy>): HdCopy {
  return { ...base, ...over };
}

const COPY: Record<Locale, HdCopy> = {
  en,
  "zh-hans": zhHans,
  "zh-hant": clone(zhHans, {
    title: "人類圖排盤計算器 · ShenTarot",
    h1: "人類圖排盤",
    crumb: "人類圖",
    tile: "人類圖排盤",
    entertainment: "僅供娛樂和自我反思，並非預測。",
    calculate: "排出命盤",
    resetSample: "顯示示例盤",
  }),
  es: clone(en, { title: "Calculadora de carta de Diseño Humano · ShenTarot", h1: "Carta de Diseño Humano", crumb: "Diseño Humano", tile: "Carta de Diseño Humano" }),
  de: clone(en, { title: "Human-Design-Chartrechner · ShenTarot", h1: "Human-Design-Chart", crumb: "Human Design", tile: "Human-Design-Chart" }),
  ja: clone(en, { title: "ヒューマンデザインチャート計算 · ShenTarot", h1: "ヒューマンデザインチャート", crumb: "ヒューマンデザイン", tile: "ヒューマンデザイン" }),
  fr: clone(en, { title: "Calculateur de thème Human Design · ShenTarot", h1: "Thème Human Design", crumb: "Human Design", tile: "Thème Human Design" }),
  ru: clone(en, { title: "Калькулятор карты Human Design · ShenTarot", h1: "Карта Human Design", crumb: "Human Design", tile: "Карта Human Design" }),
};

export const hdCopy = (locale: Locale): HdCopy => COPY[locale] ?? en;

export function channelLabel(ch: ChannelDef, locale: Locale): string {
  return locale === "zh-hans" || locale === "zh-hant" ? ch.zh : ch.name;
}

export function placeLabel(enName: string, zhName: string, locale: Locale): string {
  return locale === "zh-hans" || locale === "zh-hant" || locale === "ja" ? zhName : enName;
}
