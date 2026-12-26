import { astro } from "iztro";

export type ZiweiGender = "male" | "female";
export type ZiweiLang = "en-US" | "zh-CN";

export interface ZiweiInput {
  year: number;
  month: number;
  day: number;
  timeIndex: number;
  gender: ZiweiGender;
}

export interface ZiweiStar {
  name: string;
  brightness: string;
  mutagen: string;
  type: string;
}

export interface ZiweiPalace {
  index: number;
  name: string;
  heavenlyStem: string;
  earthlyBranch: string;
  isBodyPalace: boolean;
  majorStars: ZiweiStar[];
  minorStars: ZiweiStar[];
}

export interface ZiweiChart {
  gender: string;
  solarDate: string;
  lunarDate: string;
  chineseDate: string;
  time: string;
  timeRange: string;
  fiveElementsClass: string;
  soul: string;
  body: string;
  earthlyBranchOfSoulPalace: string;
  earthlyBranchOfBodyPalace: string;
  palaces: ZiweiPalace[];
  markdown: string;
}

export const SAMPLE_ZIWEI: ZiweiInput = {
  year: 1990,
  month: 5,
  day: 15,
  timeIndex: 5,
  gender: "female",
};

export const TIME_SLOTS = [
  { index: 0, range: "00:00–01:00" },
  { index: 1, range: "01:00–03:00" },
  { index: 2, range: "03:00–05:00" },
  { index: 3, range: "05:00–07:00" },
  { index: 4, range: "07:00–09:00" },
  { index: 5, range: "09:00–11:00" },
  { index: 6, range: "11:00–13:00" },
  { index: 7, range: "13:00–15:00" },
  { index: 8, range: "15:00–17:00" },
  { index: 9, range: "17:00–19:00" },
  { index: 10, range: "19:00–21:00" },
  { index: 11, range: "21:00–23:00" },
  { index: 12, range: "23:00–00:00" },
] as const;

/** Traditional 4×4 board: earthly-branch palaces around a centre cell. */
export const GRID_INDEXES: (number | "center")[] = [
  3, 4, 5, 6,
  2, "center", "center", 7,
  1, "center", "center", 8,
  0, 11, 10, 9,
];

export function parseZiweiInput(raw: Partial<ZiweiInput> | null | undefined): ZiweiInput | null {
  if (!raw) return null;
  const year = Number(raw.year);
  const month = Number(raw.month);
  const day = Number(raw.day);
  const timeIndex = Number(raw.timeIndex);
  if (![year, month, day, timeIndex].every(Number.isFinite)) return null;
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (timeIndex < 0 || timeIndex > 12) return null;
  if (raw.gender !== "male" && raw.gender !== "female") return null;
  return { year: Math.trunc(year), month: Math.trunc(month), day: Math.trunc(day), timeIndex: Math.trunc(timeIndex), gender: raw.gender };
}

function stars(list: { name: string; brightness?: string; mutagen?: string; type?: string }[] | undefined): ZiweiStar[] {
  return (list ?? []).map((s) => ({
    name: s.name,
    brightness: s.brightness ?? "",
    mutagen: s.mutagen ?? "",
    type: s.type ?? "",
  }));
}

export function computeZiwei(input: ZiweiInput, language: ZiweiLang): ZiweiChart {
  const date = `${input.year}-${input.month}-${input.day}`;
  const chart = astro.bySolar(date, input.timeIndex, input.gender, true, language);
  const json = chart.toJSON();
  return {
    gender: json.gender,
    solarDate: json.solarDate,
    lunarDate: json.lunarDate,
    chineseDate: json.chineseDate,
    time: json.time,
    timeRange: json.timeRange,
    fiveElementsClass: json.fiveElementsClass,
    soul: json.soul,
    body: json.body,
    earthlyBranchOfSoulPalace: json.earthlyBranchOfSoulPalace,
    earthlyBranchOfBodyPalace: json.earthlyBranchOfBodyPalace,
    palaces: json.palaces.map((p) => ({
      index: p.index,
      name: p.name,
      heavenlyStem: p.heavenlyStem,
      earthlyBranch: p.earthlyBranch,
      isBodyPalace: Boolean(p.isBodyPalace),
      majorStars: stars(p.majorStars),
      minorStars: stars(p.minorStars),
    })),
    markdown: chart.toMarkdown({ compact: false, includeBirthInfo: true }),
  };
}

export function ziweiExportMarkdown(chart: ZiweiChart, disclaimer: string, prompts: Record<string, string>, palaceLabel: (name: string) => string): string {
  const extra = [
    "",
    `> ${disclaimer}`,
    "",
    "## Reflection prompts",
    "",
    ...chart.palaces.map((p) => `- **${palaceLabel(p.name)}**: ${prompts[p.name] ?? prompts.soul ?? ""}`),
    "",
  ];
  return `${chart.markdown.trim()}\n${extra.join("\n")}`;
}
