import { CENTERS, GATE_CENTER, type CenterId, type ChannelDef, type HumanDesignChart } from "./human-design.ts";

interface CenterShape {
  id: CenterId;
  kind: "triangle-up" | "triangle-down" | "square" | "diamond";
  x: number;
  y: number;
  size: number;
}

const SHAPES: CenterShape[] = [
  { id: "head", kind: "triangle-up", x: 210, y: 58, size: 52 },
  { id: "ajna", kind: "triangle-down", x: 210, y: 128, size: 52 },
  { id: "throat", kind: "square", x: 210, y: 198, size: 58 },
  { id: "g", kind: "diamond", x: 210, y: 286, size: 62 },
  { id: "heart", kind: "triangle-up", x: 318, y: 268, size: 48 },
  { id: "spleen", kind: "triangle-up", x: 78, y: 368, size: 50 },
  { id: "sacral", kind: "square", x: 210, y: 378, size: 60 },
  { id: "solar", kind: "triangle-up", x: 342, y: 378, size: 50 },
  { id: "root", kind: "square", x: 210, y: 468, size: 58 },
];

const ANCHOR: Record<CenterId, { x: number; y: number }> = Object.fromEntries(
  SHAPES.map((s) => [s.id, { x: s.x, y: s.y }]),
) as Record<CenterId, { x: number; y: number }>;

function polygon(shape: CenterShape): string {
  const { x, y, size: s } = shape;
  if (shape.kind === "square") return `${x - s / 2},${y - s / 2} ${x + s / 2},${y - s / 2} ${x + s / 2},${y + s / 2} ${x - s / 2},${y + s / 2}`;
  if (shape.kind === "diamond") return `${x},${y - s / 2} ${x + s / 2},${y} ${x},${y + s / 2} ${x - s / 2},${y}`;
  if (shape.kind === "triangle-down") return `${x - s / 2},${y - s / 2} ${x + s / 2},${y - s / 2} ${x},${y + s / 2}`;
  return `${x},${y - s / 2} ${x + s / 2},${y + s / 2} ${x - s / 2},${y + s / 2}`;
}

function channelPath(ch: ChannelDef, index: number): string {
  const a = ANCHOR[ch.centers[0]];
  const b = ANCHOR[ch.centers[1]];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const offset = ((index % 3) - 1) * 6;
  const ox = (-dy / len) * offset;
  const oy = (dx / len) * offset;
  return `M ${a.x + ox} ${a.y + oy} L ${b.x + ox} ${b.y + oy}`;
}

function labelY(shape: CenterShape): { name: number; gates: number } {
  if (shape.kind === "square" || shape.kind === "diamond") return { name: shape.y - 4, gates: shape.y + 12 };
  if (shape.kind === "triangle-down") return { name: shape.y - 6, gates: shape.y + 10 };
  return { name: shape.y + 2, gates: shape.y + 16 };
}

export function renderBodyGraphSvg(
  chart: HumanDesignChart,
  labels: { defined: string; open: string; center: (id: CenterId) => string },
): string {
  const defined = new Set(chart.definedCenters);
  const gatesByCenter = new Map<CenterId, number[]>();
  for (const c of CENTERS) gatesByCenter.set(c, []);
  for (const g of chart.gates) gatesByCenter.get(GATE_CENTER[g]!)?.push(g);

  const channels = chart.channels
    .map((ch, i) => `<path class="hd-channel is-on" d="${channelPath(ch, i)}" />`)
    .join("");

  const centers = SHAPES.map((shape) => {
    const on = defined.has(shape.id);
    const gates = (gatesByCenter.get(shape.id) ?? []).join(" ");
    const pos = labelY(shape);
    return `<g class="hd-center ${on ? "is-defined" : "is-open"}" data-center="${shape.id}">
      <polygon points="${polygon(shape)}" />
      <text class="hd-center-name" x="${shape.x}" y="${pos.name}">${labels.center(shape.id)}</text>
      <text class="hd-center-gates" x="${shape.x}" y="${pos.gates}">${gates}</text>
    </g>`;
  }).join("");

  return `<svg class="hd-bodygraph" viewBox="0 0 420 530" role="img" aria-label="${labels.defined} / ${labels.open}">
    <rect class="hd-bodygraph-bg" x="0" y="0" width="420" height="530" rx="18" />
    <g class="hd-channels">${channels}</g>
    ${centers}
  </svg>`;
}
