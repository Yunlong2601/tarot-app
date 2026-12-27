import horoscopeModule from "circular-natal-horoscope-js";

const { Origin, Horoscope } = horoscopeModule as {
  Origin: new (input: {
    year: number;
    month: number;
    date: number;
    hour: number;
    minute: number;
    latitude: number;
    longitude: number;
  }) => { timezone?: { name?: string }; localTimeFormatted?: string; utcTimeFormatted?: string };
  Horoscope: new (input: {
    origin: unknown;
    houseSystem?: string;
    zodiac?: string;
    aspectTypes?: string[];
    language?: string;
  }) => HoroscopeResult;
};

type SignInfo = { key: string; label: string };
type Ecliptic = { DecimalDegrees: number; ArcDegreesFormatted30: string };
type BodyLike = {
  key: string;
  label: string;
  Sign: SignInfo;
  ChartPosition: { Ecliptic: Ecliptic };
  House?: { id: number; label: string };
  isRetrograde?: boolean;
};
type HouseLike = {
  id: number;
  label: string;
  Sign: SignInfo;
  ChartPosition: { StartPosition: { Ecliptic: Ecliptic } };
};
type AspectLike = {
  point1Key: string;
  point1Label: string;
  point2Key: string;
  point2Label: string;
  aspectKey: string;
  aspectLevel: string;
  label: string;
  orb: number;
};
type HoroscopeResult = {
  Ascendant: BodyLike;
  Midheaven: BodyLike;
  Houses: HouseLike[];
  CelestialBodies: Record<string, BodyLike>;
  CelestialPoints: Record<string, BodyLike>;
  Aspects: { all: AspectLike[] };
};

export type ZodiacKind = "tropical" | "sidereal";

export interface NatalInput {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  latitude: number;
  longitude: number;
  cityId?: string;
  zodiac: ZodiacKind;
}

export interface NatalPoint {
  key: string;
  longitude: number;
  degreeLabel: string;
  signKey: string;
  house: number;
  retrograde: boolean;
}

export interface NatalHouse {
  id: number;
  longitude: number;
  degreeLabel: string;
  signKey: string;
}

export interface NatalAspect {
  a: string;
  b: string;
  aspect: string;
  orb: number;
}

export interface NatalChart {
  input: NatalInput;
  timezone: string;
  localTime: string;
  utcTime: string;
  ascendant: NatalPoint;
  midheaven: NatalPoint;
  planets: NatalPoint[];
  houses: NatalHouse[];
  aspects: NatalAspect[];
}

export interface SynastryHit {
  a: string;
  b: string;
  aspect: string;
  orb: number;
}

export const PLANET_KEYS = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"] as const;
export const POINT_KEYS = ["northnode", "southnode"] as const;
export const SYNASTRY_KEYS = ["sun", "moon", "venus", "mars"] as const;
export const SIGN_KEYS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"] as const;

export const SAMPLE_BIRTH: NatalInput = {
  year: 1990,
  month: 7,
  day: 15,
  hour: 14,
  minute: 30,
  latitude: 1.3521,
  longitude: 103.8198,
  cityId: "singapore",
  zodiac: "tropical",
};

export const SAMPLE_PARTNER: NatalInput = {
  year: 1988,
  month: 11,
  day: 3,
  hour: 9,
  minute: 15,
  latitude: 31.2304,
  longitude: 121.4737,
  cityId: "shanghai",
  zodiac: "tropical",
};

const MAJOR_ANGLES: { key: string; angle: number; orb: number }[] = [
  { key: "conjunction", angle: 0, orb: 8 },
  { key: "opposition", angle: 180, orb: 8 },
  { key: "trine", angle: 120, orb: 7 },
  { key: "square", angle: 90, orb: 7 },
  { key: "sextile", angle: 60, orb: 5 },
];

const DISPLAY_KEYS = new Set<string>([...PLANET_KEYS, ...POINT_KEYS, "ascendant", "midheaven"]);

export function parseNatalInput(raw: Partial<NatalInput> | null | undefined): NatalInput | null {
  if (!raw) return null;
  const year = Number(raw.year);
  const month = Number(raw.month);
  const day = Number(raw.day);
  const hour = Number(raw.hour);
  const minute = Number(raw.minute);
  const latitude = Number(raw.latitude);
  const longitude = Number(raw.longitude);
  const zodiac = raw.zodiac === "sidereal" ? "sidereal" : "tropical";
  if (![year, month, day, hour, minute, latitude, longitude].every(Number.isFinite)) return null;
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
  const stamp = new Date(Date.UTC(year, month - 1, day));
  if (stamp.getUTCFullYear() !== year || stamp.getUTCMonth() !== month - 1 || stamp.getUTCDate() !== day) return null;
  return { year, month, day, hour, minute, latitude, longitude, cityId: raw.cityId, zodiac };
}

function toPoint(body: BodyLike, fallbackKey: string): NatalPoint {
  return {
    key: body.key || fallbackKey,
    longitude: body.ChartPosition.Ecliptic.DecimalDegrees,
    degreeLabel: body.ChartPosition.Ecliptic.ArcDegreesFormatted30,
    signKey: body.Sign.key,
    house: body.House?.id ?? 0,
    retrograde: Boolean(body.isRetrograde),
  };
}

function buildHoroscope(input: NatalInput, houseSystem: string) {
  const origin = new Origin({
    year: input.year,
    month: input.month - 1,
    date: input.day,
    hour: input.hour,
    minute: input.minute,
    latitude: input.latitude,
    longitude: input.longitude,
  });
  const horoscope = new Horoscope({
    origin,
    houseSystem,
    zodiac: input.zodiac,
    aspectTypes: ["major"],
    language: "en",
  });
  return { origin, horoscope };
}

export function computeNatal(input: NatalInput): NatalChart {
  let built;
  try {
    built = buildHoroscope(input, "placidus");
  } catch {
    built = buildHoroscope(input, "whole-sign");
  }
  const { origin, horoscope } = built;
  const planets = [
    ...PLANET_KEYS.map((key) => toPoint(horoscope.CelestialBodies[key]!, key)),
    ...POINT_KEYS.map((key) => toPoint(horoscope.CelestialPoints[key]!, key)),
  ];
  const aspects = horoscope.Aspects.all
    .filter((a) => a.aspectLevel === "major" && DISPLAY_KEYS.has(a.point1Key) && DISPLAY_KEYS.has(a.point2Key))
    .map((a) => ({ a: a.point1Key, b: a.point2Key, aspect: a.aspectKey, orb: Number(a.orb) }))
    .sort((x, y) => x.orb - y.orb);
  return {
    input,
    timezone: origin.timezone?.name ?? "UTC",
    localTime: origin.localTimeFormatted ?? "",
    utcTime: origin.utcTimeFormatted ?? "",
    ascendant: toPoint({ ...horoscope.Ascendant, key: "ascendant" }, "ascendant"),
    midheaven: toPoint({ ...horoscope.Midheaven, key: "midheaven" }, "midheaven"),
    planets,
    houses: horoscope.Houses.map((house) => ({
      id: house.id,
      longitude: house.ChartPosition.StartPosition.Ecliptic.DecimalDegrees,
      degreeLabel: house.ChartPosition.StartPosition.Ecliptic.ArcDegreesFormatted30,
      signKey: house.Sign.key,
    })),
    aspects,
  };
}

function angleDelta(a: number, b: number) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

export function majorAspectBetween(lonA: number, lonB: number): { aspect: string; orb: number } | null {
  const delta = angleDelta(lonA, lonB);
  for (const row of MAJOR_ANGLES) {
    const orb = Math.abs(delta - row.angle);
    if (orb <= row.orb) return { aspect: row.key, orb: Number(orb.toFixed(2)) };
  }
  return null;
}

export function computeSynastry(a: NatalChart, b: NatalChart): SynastryHit[] {
  const hits: SynastryHit[] = [];
  const left = [...a.planets.filter((p) => (SYNASTRY_KEYS as readonly string[]).includes(p.key))];
  const right = [...b.planets.filter((p) => (SYNASTRY_KEYS as readonly string[]).includes(p.key))];
  for (const pa of left) {
    for (const pb of right) {
      const hit = majorAspectBetween(pa.longitude, pb.longitude);
      if (hit) hits.push({ a: pa.key, b: pb.key, aspect: hit.aspect, orb: hit.orb });
    }
  }
  return hits.sort((x, y) => x.orb - y.orb);
}

export function pointByKey(chart: NatalChart, key: string): NatalPoint | undefined {
  if (key === "ascendant") return chart.ascendant;
  if (key === "midheaven") return chart.midheaven;
  return chart.planets.find((p) => p.key === key);
}

export function natalMarkdown(
  chart: NatalChart,
  labels: {
    title: string;
    disclaimer: string;
    big3: string;
    sun: string;
    moon: string;
    rising: string;
    planets: string;
    houses: string;
    aspects: string;
    prompts: string;
    timezone: string;
    body: (key: string) => string;
    sign: (key: string) => string;
    aspect: (key: string) => string;
    promptLines: string[];
  },
  partner?: { title: string; chart: NatalChart; hits: SynastryHit[] },
): string {
  const sun = pointByKey(chart, "sun")!;
  const moon = pointByKey(chart, "moon")!;
  const lines = [
    `# ${labels.title}`,
    "",
    labels.disclaimer,
    "",
    `${chart.input.year}-${String(chart.input.month).padStart(2, "0")}-${String(chart.input.day).padStart(2, "0")} ${String(chart.input.hour).padStart(2, "0")}:${String(chart.input.minute).padStart(2, "0")} · ${chart.input.latitude.toFixed(4)}, ${chart.input.longitude.toFixed(4)} · ${labels.timezone}: ${chart.timezone}`,
    "",
    `## ${labels.big3}`,
    "",
    `- ${labels.sun}: ${labels.sign(sun.signKey)} ${sun.degreeLabel}`,
    `- ${labels.moon}: ${labels.sign(moon.signKey)} ${moon.degreeLabel}`,
    `- ${labels.rising}: ${labels.sign(chart.ascendant.signKey)} ${chart.ascendant.degreeLabel}`,
    "",
    `## ${labels.planets}`,
    "",
    ...chart.planets.map((p) => `- ${labels.body(p.key)}: ${labels.sign(p.signKey)} ${p.degreeLabel}${p.house ? ` · H${p.house}` : ""}${p.retrograde ? " ℞" : ""}`),
    "",
    `## ${labels.houses}`,
    "",
    ...chart.houses.map((h) => `- ${h.id}: ${labels.sign(h.signKey)} ${h.degreeLabel}`),
    "",
    `## ${labels.aspects}`,
    "",
    ...chart.aspects.slice(0, 24).map((a) => `- ${labels.body(a.a)} ${labels.aspect(a.aspect)} ${labels.body(a.b)} (${a.orb.toFixed(2)}°)`),
    "",
    `## ${labels.prompts}`,
    "",
    ...labels.promptLines.map((p) => `- ${p}`),
  ];
  if (partner) {
    lines.push("", `## ${partner.title}`, "");
    if (!partner.hits.length) lines.push("- —");
    else lines.push(...partner.hits.map((h) => `- ${labels.body(h.a)} ${labels.aspect(h.aspect)} ${labels.body(h.b)} (${h.orb.toFixed(2)}°)`));
  }
  lines.push("");
  return lines.join("\n");
}
