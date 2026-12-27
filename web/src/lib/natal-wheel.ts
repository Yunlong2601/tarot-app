import { SIGN_KEYS, type NatalChart, type NatalPoint } from "./natal-chart.ts";

const PLANET_GLYPH: Record<string, string> = {
  sun: "☉", moon: "☽", mercury: "☿", venus: "♀", mars: "♂", jupiter: "♃", saturn: "♄",
  uranus: "♅", neptune: "♆", pluto: "♇", northnode: "☊", southnode: "☋",
};

const SIGN_ABBR: Record<string, { en: string; zh: string }> = {
  aries: { en: "ARI", zh: "羊" }, taurus: { en: "TAU", zh: "牛" }, gemini: { en: "GEM", zh: "双" },
  cancer: { en: "CAN", zh: "蟹" }, leo: { en: "LEO", zh: "狮" }, virgo: { en: "VIR", zh: "女" },
  libra: { en: "LIB", zh: "秤" }, scorpio: { en: "SCO", zh: "蝎" }, sagittarius: { en: "SAG", zh: "射" },
  capricorn: { en: "CAP", zh: "摩" }, aquarius: { en: "AQU", zh: "瓶" }, pisces: { en: "PIS", zh: "鱼" },
};

const ASPECT_COLOR: Record<string, string> = {
  conjunction: "#795d30",
  opposition: "#8a3d32",
  trine: "#2f5a40",
  square: "#55435d",
  sextile: "#3d5d78",
};

function polar(cx: number, cy: number, r: number, lon: number, asc: number) {
  const angle = Math.PI + ((lon - asc) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

function gap(a: number, b: number) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

function lanes(points: NatalPoint[]) {
  const sorted = [...points].sort((a, b) => a.longitude - b.longitude);
  const assigned = new Map<string, number>();
  const used: number[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const taken = new Set<number>();
    for (let j = 0; j < i; j++) {
      if (gap(sorted[i]!.longitude, sorted[j]!.longitude) < 11) taken.add(used[j]!);
    }
    let lane = 0;
    while (taken.has(lane)) lane += 1;
    used[i] = lane;
    assigned.set(sorted[i]!.key, lane);
  }
  return assigned;
}

export function natalWheelSvg(
  chart: NatalChart,
  opts: { title: string; size?: number; partner?: NatalChart; zh?: boolean } = { title: "Natal chart" },
): string {
  const size = opts.size ?? 640;
  const zh = Boolean(opts.zh);
  const cx = size / 2;
  const cy = size / 2;
  const asc = chart.ascendant.longitude;
  const outer = size * 0.43;
  const signRing = size * 0.375;
  const houseRing = size * 0.31;
  const planetRing = size * 0.25;
  const aspectRing = size * 0.185;
  const parts: string[] = [];
  const pad = size * 0.06;
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${size + pad * 2} ${size + pad * 2}" role="img" aria-label="${escapeXml(opts.title)}" class="natal-wheel">`);
  parts.push(`<rect x="${-pad}" y="${-pad}" width="${size + pad * 2}" height="${size + pad * 2}" fill="#fffdf8"/>`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${outer}" fill="#f4f0e7" stroke="#243c35" stroke-opacity="0.35"/>`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${signRing}" fill="#fffdf8" stroke="#243c35" stroke-opacity="0.28"/>`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${houseRing}" fill="#f7f3ea" stroke="#243c35" stroke-opacity="0.22"/>`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${aspectRing}" fill="#fffdf8" stroke="#795d30" stroke-opacity="0.35"/>`);

  for (let i = 0; i < 12; i++) {
    const start = i * 30;
    const a = polar(cx, cy, outer, start, asc);
    const b = polar(cx, cy, signRing, start, asc);
    parts.push(`<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}" stroke="#243c35" stroke-opacity="0.28"/>`);
    const mid = polar(cx, cy, (outer + signRing) / 2, start + 15, asc);
    const sign = SIGN_KEYS[i]!;
    const label = SIGN_ABBR[sign]![zh ? "zh" : "en"];
    parts.push(`<text x="${mid.x.toFixed(2)}" y="${mid.y.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.round(size * 0.028)}" font-family="Inter, sans-serif" fill="#243c35">${label}</text>`);
  }

  for (const house of chart.houses) {
    const a = polar(cx, cy, signRing, house.longitude, asc);
    const b = polar(cx, cy, aspectRing, house.longitude, asc);
    const strong = house.id === 1 || house.id === 10;
    parts.push(`<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}" stroke="${strong ? "#795d30" : "#243c35"}" stroke-opacity="${strong ? 0.7 : 0.28}" stroke-width="${strong ? 1.6 : 1}"/>`);
    const labelAt = polar(cx, cy, (houseRing + aspectRing) / 2 + 6, house.longitude + 5, asc);
    parts.push(`<text x="${labelAt.x.toFixed(2)}" y="${labelAt.y.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.round(size * 0.022)}" fill="#625e57">${house.id}</text>`);
  }

  const plotted = chart.planets;
  const bump = lanes(plotted);
  const byKey = new Map(plotted.map((p) => [p.key, p]));
  for (const aspect of chart.aspects) {
    const pa = byKey.get(aspect.a);
    const pb = byKey.get(aspect.b);
    if (!pa || !pb) continue;
    const a = polar(cx, cy, aspectRing, pa.longitude, asc);
    const b = polar(cx, cy, aspectRing, pb.longitude, asc);
    parts.push(`<line x1="${a.x.toFixed(2)}" y1="${a.y.toFixed(2)}" x2="${b.x.toFixed(2)}" y2="${b.y.toFixed(2)}" stroke="${ASPECT_COLOR[aspect.aspect] ?? "#795d30"}" stroke-opacity="0.55" stroke-width="1"/>`);
  }

  for (const point of plotted) {
    const lane = bump.get(point.key) ?? 0;
    const r = planetRing - lane * (size * 0.032);
    const pos = polar(cx, cy, r, point.longitude, asc);
    const tick = polar(cx, cy, houseRing, point.longitude, asc);
    parts.push(`<line x1="${tick.x.toFixed(2)}" y1="${tick.y.toFixed(2)}" x2="${pos.x.toFixed(2)}" y2="${pos.y.toFixed(2)}" stroke="#795d30" stroke-opacity="0.35"/>`);
    parts.push(`<circle cx="${pos.x.toFixed(2)}" cy="${pos.y.toFixed(2)}" r="${size * 0.02}" fill="#fffdf8" stroke="#795d30"/>`);
    parts.push(`<text x="${pos.x.toFixed(2)}" y="${pos.y.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.round(size * 0.03)}" fill="#17171b">${PLANET_GLYPH[point.key] ?? point.key}</text>`);
  }

  const ascTick = polar(cx, cy, outer + size * 0.012, chart.ascendant.longitude, asc);
  const ascOut = polar(cx, cy, outer + size * 0.048, chart.ascendant.longitude, asc);
  const mcTick = polar(cx, cy, outer + size * 0.012, chart.midheaven.longitude, asc);
  const mcOut = polar(cx, cy, outer + size * 0.048, chart.midheaven.longitude, asc);
  parts.push(`<line x1="${polar(cx, cy, signRing, chart.ascendant.longitude, asc).x.toFixed(2)}" y1="${polar(cx, cy, signRing, chart.ascendant.longitude, asc).y.toFixed(2)}" x2="${ascTick.x.toFixed(2)}" y2="${ascTick.y.toFixed(2)}" stroke="#795d30" stroke-width="2"/>`);
  parts.push(`<line x1="${polar(cx, cy, signRing, chart.midheaven.longitude, asc).x.toFixed(2)}" y1="${polar(cx, cy, signRing, chart.midheaven.longitude, asc).y.toFixed(2)}" x2="${mcTick.x.toFixed(2)}" y2="${mcTick.y.toFixed(2)}" stroke="#795d30" stroke-width="2"/>`);
  parts.push(`<text x="${ascOut.x.toFixed(2)}" y="${ascOut.y.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.round(size * 0.024)}" fill="#795d30">ASC</text>`);
  parts.push(`<text x="${mcOut.x.toFixed(2)}" y="${mcOut.y.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.round(size * 0.024)}" fill="#795d30">MC</text>`);

  if (opts.partner) {
    const partnerPlanets = opts.partner.planets.filter((p) => ["sun", "moon", "venus", "mars"].includes(p.key));
    for (const point of partnerPlanets) {
      const pos = polar(cx, cy, signRing - size * 0.018, point.longitude, asc);
      parts.push(`<circle cx="${pos.x.toFixed(2)}" cy="${pos.y.toFixed(2)}" r="${size * 0.012}" fill="#243c35"/>`);
      parts.push(`<text x="${pos.x.toFixed(2)}" y="${(pos.y - size * 0.026).toFixed(2)}" text-anchor="middle" font-size="${Math.round(size * 0.022)}" fill="#243c35">${PLANET_GLYPH[point.key]}</text>`);
    }
  }

  parts.push(`<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="${Math.round(size * 0.026)}" fill="#795d30">ASC ${SIGN_ABBR[chart.ascendant.signKey]![zh ? "zh" : "en"]}</text>`);
  parts.push(`<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="${Math.round(size * 0.022)}" fill="#625e57">MC ${SIGN_ABBR[chart.midheaven.signKey]![zh ? "zh" : "en"]}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function escapeXml(value: string) {
  return value.replace(/[<>&"]/g, (ch) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[ch]!));
}
