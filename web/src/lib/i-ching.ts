/** I Ching (King Wen) casting and hexagram lookup. Pure functions for the
 * browser tool: three coins per line, six lines from the bottom up. */

export type LineValue = 6 | 7 | 8 | 9;
export type CoinFace = 2 | 3;

export interface CastLine {
  /** 1 = bottom line, 6 = top line. */
  position: number;
  value: LineValue;
  yang: boolean;
  changing: boolean;
}

export interface HexagramRef {
  number: number;
  /** Six bits, bottom line first: 1 = yang, 0 = yin. */
  bits: string;
}

export interface CastResult {
  lines: CastLine[];
  primary: HexagramRef;
  relating: HexagramRef;
  nuclear: HexagramRef;
  changing: number[];
}

/** King Wen number for each bit pattern, bottom line first. Index is the
 * integer value of those bits (Qian 111111 = 63, Kun 000000 = 0). */
const KING_WEN_BY_BITS: number[] = [
  2, 23, 8, 20, 16, 35, 45, 12, 15, 52, 39, 53, 62, 56, 31, 33, 7, 4, 29, 59, 40, 64, 47, 6, 46, 18, 48, 57, 32, 50, 28, 44, 24, 27, 3, 42, 51, 21, 17, 25, 36, 22, 63, 37, 55, 30, 49, 13, 19, 41, 60, 61, 54, 38, 58, 10, 11, 26, 5, 9, 34, 14, 43, 1,
];

const BITS_BY_KING_WEN: string[] = Array.from({ length: 65 }, () => "");
for (let n = 0; n < 64; n++) BITS_BY_KING_WEN[KING_WEN_BY_BITS[n]!] = n.toString(2).padStart(6, "0");

export const hexagramByNumber = (number: number): HexagramRef => {
  const bits = BITS_BY_KING_WEN[number];
  if (!bits) throw new Error(`Unknown hexagram ${number}`);
  return { number, bits };
};

export const hexagramByBits = (bits: string): HexagramRef => {
  if (!/^[01]{6}$/.test(bits)) throw new Error(`Bad hexagram bits ${bits}`);
  return { number: KING_WEN_BY_BITS[parseInt(bits, 2)]!, bits };
};

export const isYang = (value: LineValue) => value === 7 || value === 9;
export const isChanging = (value: LineValue) => value === 6 || value === 9;

export function lineFromCoins(coins: [CoinFace, CoinFace, CoinFace]): LineValue {
  return (coins[0] + coins[1] + coins[2]) as LineValue;
}

/** Fair coin: 2 (yin face) or 3 (yang face). */
export function tossCoin(random: () => number = Math.random): CoinFace {
  return random() < 0.5 ? 2 : 3;
}

export function tossLine(random: () => number = Math.random): { coins: [CoinFace, CoinFace, CoinFace]; value: LineValue } {
  const coins: [CoinFace, CoinFace, CoinFace] = [tossCoin(random), tossCoin(random), tossCoin(random)];
  return { coins, value: lineFromCoins(coins) };
}

export function linesFromValues(values: LineValue[]): CastLine[] {
  if (values.length !== 6) throw new Error("A cast needs six lines");
  return values.map((value, i) => ({
    position: i + 1,
    value,
    yang: isYang(value),
    changing: isChanging(value),
  }));
}

const bitsOf = (lines: { yang: boolean }[]) => lines.map((l) => (l.yang ? "1" : "0")).join("");

/** Relating hexagram: changing lines flip, stable lines stay. */
export function relatingBits(lines: CastLine[]): string {
  return lines.map((l) => ((l.changing ? !l.yang : l.yang) ? "1" : "0")).join("");
}

/** Nuclear hexagram (互卦): lines 2-3-4 as the lower trigram, 3-4-5 as the upper. */
export function nuclearBits(primaryBits: string): string {
  return primaryBits[1]! + primaryBits[2]! + primaryBits[3]! + primaryBits[2]! + primaryBits[3]! + primaryBits[4]!;
}

export function interpretCast(values: LineValue[]): CastResult {
  const lines = linesFromValues(values);
  const primary = hexagramByBits(bitsOf(lines));
  const relating = hexagramByBits(relatingBits(lines));
  const nuclear = hexagramByBits(nuclearBits(primary.bits));
  return { lines, primary, relating, nuclear, changing: lines.filter((l) => l.changing).map((l) => l.position) };
}

export function castAll(random: () => number = Math.random): CastResult {
  return interpretCast(Array.from({ length: 6 }, () => tossLine(random).value));
}

/** One line, used while the cast is still being thrown. */
export function lineSvg(yang: boolean, changing: boolean): string {
  const mark = changing ? `<circle cx="78" cy="12" r="3.2" fill="currentColor"/>` : "";
  const bars = yang
    ? `<rect x="8" y="8" width="56" height="8" rx="1.5" fill="currentColor"/>`
    : `<rect x="8" y="8" width="24" height="8" rx="1.5" fill="currentColor"/><rect x="40" y="8" width="24" height="8" rx="1.5" fill="currentColor"/>`;
  return `<svg class="hexagram-svg line-svg" viewBox="0 0 88 24" width="88" height="24" aria-hidden="true">${bars}${mark}</svg>`;
}

/** SVG hexagram, top line drawn first. Changing lines carry a mark. */
export function hexagramSvg(bits: string, changing: number[] = [], label = ""): string {
  const rows = [...bits].map((bit, i) => ({ yang: bit === "1", changing: changing.includes(i + 1), position: i + 1 })).reverse();
  const bars = rows
    .map((row, i) => {
      const y = 8 + i * 18;
      const mark = row.changing ? `<circle cx="78" cy="${y + 4}" r="3.2" fill="currentColor"/>` : "";
      if (row.yang) return `<rect x="8" y="${y}" width="56" height="8" rx="1.5" fill="currentColor"/>${mark}`;
      return `<rect x="8" y="${y}" width="24" height="8" rx="1.5" fill="currentColor"/><rect x="40" y="${y}" width="24" height="8" rx="1.5" fill="currentColor"/>${mark}`;
    })
    .join("");
  const title = label ? `<title>${label}</title>` : "";
  return `<svg class="hexagram-svg" viewBox="0 0 88 116" width="88" height="116" role="img" aria-hidden="${label ? "false" : "true"}">${title}${bars}</svg>`;
}
