/**
 * Human Design BodyGraph derivation on top of hd-chart-engine.
 *
 * License: import only the MIT default entry (`hd-chart-engine`).
 * Do not import `hd-chart-engine/moshier` (GPL-3.0).
 */
import { calculateChart, PLANET_KEYS, type Activation, type HDChart } from "hd-chart-engine";
import { CUSTOM_PLACE_ID, placeById, utcFromOffset } from "./human-design-places.ts";

export { PLANET_KEYS };
export type { Activation, HDChart };

export const CENTERS = ["head", "ajna", "throat", "g", "heart", "sacral", "spleen", "solar", "root"] as const;
export type CenterId = (typeof CENTERS)[number];

export const MOTORS: CenterId[] = ["heart", "solar", "root", "sacral"];

export const GATE_CENTER: Record<number, CenterId> = {
  64: "head", 61: "head", 63: "head",
  47: "ajna", 24: "ajna", 4: "ajna", 17: "ajna", 43: "ajna", 11: "ajna",
  62: "throat", 23: "throat", 56: "throat", 35: "throat", 12: "throat", 45: "throat", 33: "throat", 8: "throat", 31: "throat", 20: "throat", 16: "throat",
  1: "g", 13: "g", 25: "g", 46: "g", 2: "g", 15: "g", 10: "g", 7: "g",
  21: "heart", 40: "heart", 26: "heart", 51: "heart",
  5: "sacral", 14: "sacral", 29: "sacral", 59: "sacral", 9: "sacral", 3: "sacral", 42: "sacral", 27: "sacral", 34: "sacral",
  48: "spleen", 57: "spleen", 44: "spleen", 50: "spleen", 32: "spleen", 28: "spleen", 18: "spleen",
  36: "solar", 22: "solar", 37: "solar", 6: "solar", 49: "solar", 55: "solar", 30: "solar",
  53: "root", 60: "root", 52: "root", 19: "root", 39: "root", 41: "root", 58: "root", 38: "root", 54: "root",
};

export interface ChannelDef {
  a: number;
  b: number;
  centers: [CenterId, CenterId];
  name: string;
  zh: string;
}

export const CHANNELS: ChannelDef[] = [
  { a: 1, b: 8, centers: ["g", "throat"], name: "Inspiration", zh: "启发" },
  { a: 2, b: 14, centers: ["g", "sacral"], name: "The Beat", zh: "脉动" },
  { a: 3, b: 60, centers: ["sacral", "root"], name: "Mutation", zh: "突变" },
  { a: 4, b: 63, centers: ["ajna", "head"], name: "Logic", zh: "逻辑" },
  { a: 5, b: 15, centers: ["sacral", "g"], name: "Rhythm", zh: "韵律" },
  { a: 6, b: 59, centers: ["solar", "sacral"], name: "Intimacy", zh: "亲密" },
  { a: 7, b: 31, centers: ["g", "throat"], name: "The Alpha", zh: "领导" },
  { a: 9, b: 52, centers: ["sacral", "root"], name: "Concentration", zh: "专注" },
  { a: 10, b: 20, centers: ["g", "throat"], name: "Awakening", zh: "觉醒" },
  { a: 10, b: 34, centers: ["g", "sacral"], name: "Exploration", zh: "探索" },
  { a: 10, b: 57, centers: ["g", "spleen"], name: "Perfected Form", zh: "完美形式" },
  { a: 11, b: 56, centers: ["ajna", "throat"], name: "Curiosity", zh: "好奇" },
  { a: 12, b: 22, centers: ["throat", "solar"], name: "Openness", zh: "开放" },
  { a: 13, b: 33, centers: ["g", "throat"], name: "The Prodigal", zh: "浪子" },
  { a: 16, b: 48, centers: ["throat", "spleen"], name: "The Wavelength", zh: "波长" },
  { a: 17, b: 62, centers: ["ajna", "throat"], name: "Acceptance", zh: "接纳" },
  { a: 18, b: 58, centers: ["spleen", "root"], name: "Judgment", zh: "评判" },
  { a: 19, b: 49, centers: ["root", "solar"], name: "Synthesis", zh: "综合" },
  { a: 20, b: 34, centers: ["throat", "sacral"], name: "Charisma", zh: "魅力" },
  { a: 20, b: 57, centers: ["throat", "spleen"], name: "The Brainwave", zh: "脑波" },
  { a: 21, b: 45, centers: ["heart", "throat"], name: "Money", zh: "金钱" },
  { a: 23, b: 43, centers: ["throat", "ajna"], name: "Structuring", zh: "结构化" },
  { a: 24, b: 61, centers: ["ajna", "head"], name: "Awareness", zh: "觉察" },
  { a: 25, b: 51, centers: ["g", "heart"], name: "Initiation", zh: "启发/启动" },
  { a: 26, b: 44, centers: ["heart", "spleen"], name: "Surrender", zh: "臣服" },
  { a: 27, b: 50, centers: ["sacral", "spleen"], name: "Preservation", zh: "保存" },
  { a: 28, b: 38, centers: ["spleen", "root"], name: "Struggle", zh: "挣扎" },
  { a: 29, b: 46, centers: ["sacral", "g"], name: "Discovery", zh: "发现" },
  { a: 30, b: 41, centers: ["solar", "root"], name: "Recognition", zh: "识别" },
  { a: 32, b: 54, centers: ["spleen", "root"], name: "Transformation", zh: "转化" },
  { a: 34, b: 57, centers: ["sacral", "spleen"], name: "Power", zh: "力量" },
  { a: 35, b: 36, centers: ["throat", "solar"], name: "Transitoriness", zh: "无常" },
  { a: 37, b: 40, centers: ["solar", "heart"], name: "Community", zh: "社群" },
  { a: 39, b: 55, centers: ["root", "solar"], name: "Emoting", zh: "情绪" },
  { a: 42, b: 53, centers: ["sacral", "root"], name: "Maturation", zh: "成熟" },
  { a: 47, b: 64, centers: ["ajna", "head"], name: "Abstraction", zh: "抽象" },
];

export type EnergyType = "manifestor" | "generator" | "manifestingGenerator" | "projector" | "reflector";
export type Authority =
  | "emotional"
  | "sacral"
  | "splenic"
  | "egoManifested"
  | "egoProjected"
  | "selfProjected"
  | "mental"
  | "lunar";
export type DefinitionKind = "none" | "single" | "split" | "triple" | "quadruple";
export type PlanetKey = (typeof PLANET_KEYS)[number];

export interface ChartInput {
  date: string;
  time: string;
  placeId: string;
  offsetHours?: number;
  offsetMinutes?: number;
}

export interface BodyActivation {
  body: PlanetKey;
  personality: Activation;
  design: Activation;
}

export interface HumanDesignChart {
  input: ChartInput;
  engine: string;
  warnings: string[];
  precision: HDChart["precision"];
  bodies: BodyActivation[];
  gates: number[];
  hangingGates: number[];
  definedCenters: CenterId[];
  openCenters: CenterId[];
  channels: ChannelDef[];
  type: EnergyType;
  strategyKey: EnergyType;
  authority: Authority;
  profile: string;
  definition: DefinitionKind;
  personalitySun: Activation;
  designSun: Activation;
  personalityEarth: Activation;
  designEarth: Activation;
}

export const SAMPLE_CHART: ChartInput = {
  date: "1993-10-18",
  time: "01:30",
  placeId: "pensacola",
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}(?::\d{2})?$/;

export function parseChartInput(raw: Partial<ChartInput> | null | undefined): ChartInput | null {
  if (!raw?.date || !raw.time || !raw.placeId) return null;
  if (!DATE_RE.test(raw.date) || !TIME_RE.test(raw.time)) return null;
  const time = raw.time.slice(0, 5);
  const [y, m, d] = raw.date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  if (!y || y < 1800 || y > 2200 || !m || m < 1 || m > 12 || !d || d < 1 || d > 31) return null;
  if (hh === undefined || mm === undefined || hh > 23 || mm > 59) return null;
  const probe = new Date(Date.UTC(y, m - 1, d));
  if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== m - 1 || probe.getUTCDate() !== d) return null;
  if (raw.placeId === CUSTOM_PLACE_ID) {
    const hours = Number(raw.offsetHours);
    const minutes = Number(raw.offsetMinutes ?? 0);
    if (!Number.isFinite(hours) || hours < -12 || hours > 14) return null;
    if (!Number.isFinite(minutes) || minutes < 0 || minutes > 59) return null;
    return { date: raw.date, time, placeId: CUSTOM_PLACE_ID, offsetHours: hours, offsetMinutes: minutes };
  }
  if (!placeById(raw.placeId)) return null;
  return { date: raw.date, time, placeId: raw.placeId };
}

function resolveEngineInput(input: ChartInput): { date: string; time: string; lat: number; lon: number; tz: string } {
  if (input.placeId === CUSTOM_PLACE_ID) {
    const utc = utcFromOffset(input.date, input.time, input.offsetHours ?? 0, input.offsetMinutes ?? 0);
    if (!utc) throw new Error("invalid_offset");
    return { date: utc.date, time: utc.time, lat: 0, lon: 0, tz: "UTC" };
  }
  const place = placeById(input.placeId);
  if (!place) throw new Error("unknown_place");
  return { date: input.date, time: input.time, lat: place.lat, lon: place.lon, tz: place.tz };
}

function adjacency(channels: ChannelDef[]): Map<CenterId, Set<CenterId>> {
  const map = new Map<CenterId, Set<CenterId>>();
  for (const c of CENTERS) map.set(c, new Set());
  for (const ch of channels) {
    map.get(ch.centers[0])!.add(ch.centers[1]);
    map.get(ch.centers[1])!.add(ch.centers[0]);
  }
  return map;
}

function reachable(from: CenterId, graph: Map<CenterId, Set<CenterId>>): Set<CenterId> {
  const seen = new Set<CenterId>();
  const stack = [from];
  while (stack.length) {
    const cur = stack.pop()!;
    if (seen.has(cur)) continue;
    seen.add(cur);
    for (const next of graph.get(cur) ?? []) stack.push(next);
  }
  return seen;
}

function connected(a: CenterId, b: CenterId, graph: Map<CenterId, Set<CenterId>>): boolean {
  return reachable(a, graph).has(b);
}

function definitionOf(defined: CenterId[], graph: Map<CenterId, Set<CenterId>>): DefinitionKind {
  if (!defined.length) return "none";
  const left = new Set(defined);
  let groups = 0;
  while (left.size) {
    const start = left.values().next().value as CenterId;
    for (const c of reachable(start, graph)) left.delete(c);
    groups += 1;
  }
  return (["none", "single", "split", "triple", "quadruple"] as const)[Math.min(groups, 4)]!;
}

function typeOf(defined: Set<CenterId>, graph: Map<CenterId, Set<CenterId>>): EnergyType {
  if (!defined.size) return "reflector";
  const motorToThroat = MOTORS.some((m) => defined.has(m) && connected(m, "throat", graph));
  if (defined.has("sacral")) return motorToThroat ? "manifestingGenerator" : "generator";
  return motorToThroat ? "manifestor" : "projector";
}

function authorityOf(defined: Set<CenterId>, graph: Map<CenterId, Set<CenterId>>, type: EnergyType): Authority {
  if (type === "reflector") return "lunar";
  if (defined.has("solar")) return "emotional";
  if (defined.has("sacral")) return "sacral";
  if (defined.has("spleen")) return "splenic";
  if (defined.has("heart") && connected("heart", "throat", graph)) return "egoManifested";
  if (defined.has("heart") && connected("heart", "g", graph)) return "egoProjected";
  if (defined.has("g") && connected("g", "throat", graph)) return "selfProjected";
  return "mental";
}

export function computeHumanDesign(input: ChartInput): HumanDesignChart {
  const engineInput = resolveEngineInput(input);
  const raw = calculateChart(engineInput);
  const bodies: BodyActivation[] = PLANET_KEYS.map((body) => ({
    body,
    personality: raw.planets[body].p,
    design: raw.planets[body].d,
  }));
  const gateSet = new Set<number>();
  for (const row of bodies) {
    gateSet.add(row.personality.g);
    gateSet.add(row.design.g);
  }
  const channels = CHANNELS.filter((ch) => gateSet.has(ch.a) && gateSet.has(ch.b));
  const definedSet = new Set<CenterId>();
  for (const ch of channels) {
    definedSet.add(ch.centers[0]);
    definedSet.add(ch.centers[1]);
  }
  const graph = adjacency(channels);
  const definedCenters = CENTERS.filter((c) => definedSet.has(c));
  const type = typeOf(definedSet, graph);
  const channelGates = new Set(channels.flatMap((ch) => [ch.a, ch.b]));
  return {
    input,
    engine: raw.engine,
    warnings: raw.warnings,
    precision: raw.precision,
    bodies,
    gates: [...gateSet].sort((a, b) => a - b),
    hangingGates: [...gateSet].filter((g) => !channelGates.has(g)).sort((a, b) => a - b),
    definedCenters,
    openCenters: CENTERS.filter((c) => !definedSet.has(c)),
    channels,
    type,
    strategyKey: type,
    authority: authorityOf(definedSet, graph, type),
    profile: `${raw.planets.sun.p.l}/${raw.planets.sun.d.l}`,
    definition: definitionOf(definedCenters, graph),
    personalitySun: raw.planets.sun.p,
    designSun: raw.planets.sun.d,
    personalityEarth: raw.planets.earth.p,
    designEarth: raw.planets.earth.d,
  };
}

export function formatActivation(a: Activation): string {
  return `${a.g}.${a.l}.${a.c}.${a.t}`;
}

export function humanDesignMarkdown(
  chart: HumanDesignChart,
  labels: {
    title: string;
    disclaimer: string;
    type: string;
    strategy: string;
    authority: string;
    profile: string;
    definition: string;
    defined: string;
    open: string;
    channels: string;
    personality: string;
    design: string;
    body: string;
    gate: string;
    prompts: string;
    typeName: string;
    strategyName: string;
    authorityName: string;
    definitionName: string;
    centerName: (id: CenterId) => string;
    channelName: (ch: ChannelDef) => string;
    bodyName: (id: PlanetKey) => string;
    promptLines: string[];
    birthLine: string;
  },
): string {
  const lines = [
    `# ${labels.title}`,
    "",
    labels.disclaimer,
    "",
    labels.birthLine,
    "",
    `- **${labels.type}:** ${labels.typeName}`,
    `- **${labels.strategy}:** ${labels.strategyName}`,
    `- **${labels.authority}:** ${labels.authorityName}`,
    `- **${labels.profile}:** ${chart.profile}`,
    `- **${labels.definition}:** ${labels.definitionName}`,
    `- **${labels.defined}:** ${chart.definedCenters.map(labels.centerName).join(", ") || "—"}`,
    `- **${labels.open}:** ${chart.openCenters.map(labels.centerName).join(", ") || "—"}`,
    `- **${labels.channels}:** ${chart.channels.map((ch) => `${ch.a}-${ch.b} ${labels.channelName(ch)}`).join("; ") || "—"}`,
    "",
    `## ${labels.personality} / ${labels.design}`,
    "",
    `| ${labels.body} | ${labels.personality} | ${labels.design} |`,
    "| --- | --- | --- |",
    ...chart.bodies.map((row) => `| ${labels.bodyName(row.body)} | ${formatActivation(row.personality)} | ${formatActivation(row.design)} |`),
    "",
    `## ${labels.prompts}`,
    "",
    ...labels.promptLines.map((p) => `- ${p}`),
    "",
  ];
  return lines.join("\n");
}
