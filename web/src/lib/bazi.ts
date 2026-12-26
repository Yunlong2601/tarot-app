import { Lunar, Solar } from "lunar-typescript";

export type CalendarKind = "solar" | "lunar";

export interface BirthInput {
  calendar: CalendarKind;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  leapMonth?: boolean;
}

export interface Pillar {
  key: "year" | "month" | "day" | "time";
  ganZhi: string;
  gan: string;
  zhi: string;
  wuXing: string;
  naYin: string;
  shiShenGan: string;
  shiShenZhi: string[];
  hideGan: string[];
}

export interface BaziChart {
  solar: string;
  lunar: string;
  lunarChinese: string;
  zodiac: string;
  dayMaster: string;
  pillars: Pillar[];
  elements: Record<ElementKey, number>;
}

export interface AlmanacDay {
  solar: string;
  lunar: string;
  lunarChinese: string;
  ganZhi: string;
  zodiac: string;
  yi: string[];
  ji: string[];
  chong: string;
  sha: string;
  jieQi: string;
  pengZu: string;
}

export const ELEMENT_KEYS = ["wood", "fire", "earth", "metal", "water"] as const;
export type ElementKey = (typeof ELEMENT_KEYS)[number];

const WU_XING: Record<string, ElementKey> = {
  木: "wood",
  火: "fire",
  土: "earth",
  金: "metal",
  水: "water",
};

const GAN_ELEMENT: Record<string, ElementKey> = {
  甲: "wood", 乙: "wood", 丙: "fire", 丁: "fire", 戊: "earth",
  己: "earth", 庚: "metal", 辛: "metal", 壬: "water", 癸: "water",
};

const ZHI_ELEMENT: Record<string, ElementKey> = {
  子: "water", 丑: "earth", 寅: "wood", 卯: "wood", 辰: "earth", 巳: "fire",
  午: "fire", 未: "earth", 申: "metal", 酉: "metal", 戌: "earth", 亥: "water",
};

export const SAMPLE_BIRTH: BirthInput = {
  calendar: "solar",
  year: 1990,
  month: 5,
  day: 15,
  hour: 10,
  minute: 30,
};

function clampInt(n: number, min: number, max: number) {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.trunc(n)));
}

export function parseBirthInput(raw: Partial<BirthInput> | null | undefined): BirthInput | null {
  if (!raw) return null;
  const year = Number(raw.year);
  const month = Number(raw.month);
  const day = Number(raw.day);
  const hour = Number(raw.hour ?? 12);
  const minute = Number(raw.minute ?? 0);
  if (![year, month, day, hour, minute].every(Number.isFinite)) return null;
  if (year < 1900 || year > 2100) return null;
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return {
    calendar: raw.calendar === "lunar" ? "lunar" : "solar",
    year: Math.trunc(year),
    month: Math.trunc(month),
    day: Math.trunc(day),
    hour: clampInt(hour, 0, 23),
    minute: clampInt(minute, 0, 59),
    leapMonth: Boolean(raw.leapMonth),
  };
}

function lunarFromInput(input: BirthInput): Lunar {
  if (input.calendar === "lunar") {
    const month = input.leapMonth ? -input.month : input.month;
    return Lunar.fromYmdHms(input.year, month, input.day, input.hour, input.minute, 0);
  }
  return Solar.fromYmdHms(input.year, input.month, input.day, input.hour, input.minute, 0).getLunar();
}

function countElements(pillars: Pillar[]): Record<ElementKey, number> {
  const counts: Record<ElementKey, number> = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  for (const p of pillars) {
    const gan = GAN_ELEMENT[p.gan];
    const zhi = ZHI_ELEMENT[p.zhi];
    if (gan) counts[gan] += 1;
    if (zhi) counts[zhi] += 1;
    for (const ch of p.wuXing) {
      const key = WU_XING[ch];
      if (key && !gan && !zhi) counts[key] += 1;
    }
  }
  return counts;
}

export function computeBazi(input: BirthInput): BaziChart {
  const lunar = lunarFromInput(input);
  const solar = lunar.getSolar();
  const ec = lunar.getEightChar();
  const pillars: Pillar[] = [
    { key: "year", ganZhi: ec.getYear(), gan: ec.getYearGan(), zhi: ec.getYearZhi(), wuXing: ec.getYearWuXing(), naYin: ec.getYearNaYin(), shiShenGan: ec.getYearShiShenGan(), shiShenZhi: ec.getYearShiShenZhi(), hideGan: ec.getYearHideGan() },
    { key: "month", ganZhi: ec.getMonth(), gan: ec.getMonthGan(), zhi: ec.getMonthZhi(), wuXing: ec.getMonthWuXing(), naYin: ec.getMonthNaYin(), shiShenGan: ec.getMonthShiShenGan(), shiShenZhi: ec.getMonthShiShenZhi(), hideGan: ec.getMonthHideGan() },
    { key: "day", ganZhi: ec.getDay(), gan: ec.getDayGan(), zhi: ec.getDayZhi(), wuXing: ec.getDayWuXing(), naYin: ec.getDayNaYin(), shiShenGan: ec.getDayShiShenGan(), shiShenZhi: ec.getDayShiShenZhi(), hideGan: ec.getDayHideGan() },
    { key: "time", ganZhi: ec.getTime(), gan: ec.getTimeGan(), zhi: ec.getTimeZhi(), wuXing: ec.getTimeWuXing(), naYin: ec.getTimeNaYin(), shiShenGan: ec.getTimeShiShenGan(), shiShenZhi: ec.getTimeShiShenZhi(), hideGan: ec.getTimeHideGan() },
  ];
  return {
    solar: solar.toYmdHms(),
    lunar: `${lunar.getYear()}-${Math.abs(lunar.getMonth())}-${lunar.getDay()}`,
    lunarChinese: lunar.toString(),
    zodiac: lunar.getYearShengXiaoExact(),
    dayMaster: ec.getDayGan(),
    pillars,
    elements: countElements(pillars),
  };
}

export function todayAlmanac(now = new Date()): AlmanacDay {
  const solar = Solar.fromYmd(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const lunar = solar.getLunar();
  return {
    solar: solar.toYmd(),
    lunar: `${lunar.getYear()}-${Math.abs(lunar.getMonth())}-${lunar.getDay()}`,
    lunarChinese: lunar.toString(),
    ganZhi: `${lunar.getYearInGanZhiExact()} ${lunar.getMonthInGanZhiExact()} ${lunar.getDayInGanZhi()}`,
    zodiac: lunar.getYearShengXiaoExact(),
    yi: lunar.getDayYi(),
    ji: lunar.getDayJi(),
    chong: lunar.getDayChongDesc(),
    sha: lunar.getDaySha(),
    jieQi: lunar.getJieQi() || lunar.getPrevJieQi(true)?.getName() || "",
    pengZu: `${lunar.getPengZuGan()} ${lunar.getPengZuZhi()}`.trim(),
  };
}

export function baziMarkdown(chart: BaziChart, almanac: AlmanacDay, labels: Record<string, string>): string {
  const lines = [
    `# ${labels.title}`,
    "",
    labels.disclaimer,
    "",
    `- ${labels.solar}: ${chart.solar}`,
    `- ${labels.lunar}: ${chart.lunarChinese}`,
    `- ${labels.zodiac}: ${chart.zodiac}`,
    `- ${labels.dayMaster}: ${chart.dayMaster}`,
    "",
    `## ${labels.pillars}`,
    "",
    ...chart.pillars.map((p) => `- ${labels[p.key]}: ${p.ganZhi} · ${p.wuXing} · ${p.naYin} · ${p.shiShenGan} / ${p.shiShenZhi.join("、")}`),
    "",
    `## ${labels.elements}`,
    "",
    ...ELEMENT_KEYS.map((k) => `- ${labels[k]}: ${chart.elements[k]}`),
    "",
    `## ${labels.almanac}`,
    "",
    `- ${almanac.solar} · ${almanac.lunarChinese}`,
    `- ${labels.yi}: ${almanac.yi.join("、")}`,
    `- ${labels.ji}: ${almanac.ji.join("、")}`,
    "",
  ];
  return lines.join("\n");
}
