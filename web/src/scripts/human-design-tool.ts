import { renderBodyGraphSvg } from "../lib/bodygraph.ts";
import {
  SAMPLE_CHART,
  computeHumanDesign,
  formatActivation,
  humanDesignMarkdown,
  parseChartInput,
  type ChartInput,
  type HumanDesignChart,
} from "../lib/human-design.ts";
import { CUSTOM_PLACE_ID, placeById } from "../lib/human-design-places.ts";
import { channelLabel, type HdCopy } from "../i18n/human-design.ts";
import { el, readConfig } from "../lib/cardView.ts";

type Config = { copy: HdCopy; locale: string };

function download(name: string, text: string) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function toggleOffset(root: HTMLElement) {
  const custom = root.querySelector<HTMLSelectElement>("[data-place]")!.value === CUSTOM_PLACE_ID;
  for (const node of root.querySelectorAll<HTMLElement>("[data-offset-wrap], [data-offset-hint]")) node.hidden = !custom;
}

function readForm(root: HTMLElement): ChartInput | null {
  return parseChartInput({
    date: root.querySelector<HTMLInputElement>("[data-date]")!.value,
    time: root.querySelector<HTMLInputElement>("[data-time]")!.value,
    placeId: root.querySelector<HTMLSelectElement>("[data-place]")!.value,
    offsetHours: Number(root.querySelector<HTMLInputElement>("[data-offset-hours]")!.value),
    offsetMinutes: Number(root.querySelector<HTMLInputElement>("[data-offset-minutes]")!.value),
  });
}

function fillForm(root: HTMLElement, input: ChartInput) {
  root.querySelector<HTMLInputElement>("[data-date]")!.value = input.date;
  root.querySelector<HTMLInputElement>("[data-time]")!.value = input.time;
  root.querySelector<HTMLSelectElement>("[data-place]")!.value = input.placeId;
  root.querySelector<HTMLInputElement>("[data-offset-hours]")!.value = String(input.offsetHours ?? 0);
  root.querySelector<HTMLInputElement>("[data-offset-minutes]")!.value = String(input.offsetMinutes ?? 0);
  toggleOffset(root);
}

function birthLine(input: ChartInput, locale: string): string {
  if (input.placeId === CUSTOM_PLACE_ID) {
    const sign = (input.offsetHours ?? 0) >= 0 ? "+" : "";
    return `${input.date} ${input.time} · UTC${sign}${input.offsetHours ?? 0}:${String(input.offsetMinutes ?? 0).padStart(2, "0")}`;
  }
  const place = placeById(input.placeId);
  const name = place ? (locale.startsWith("zh") ? place.zh : place.en) : input.placeId;
  return `${input.date} ${input.time} · ${name}`;
}

function render(root: HTMLElement, cfg: Config, input: ChartInput, sample: boolean) {
  const note = root.querySelector<HTMLElement>("[data-sample-note]");
  if (note) note.hidden = !sample;
  const out = root.querySelector<HTMLElement>("[data-out]")!;
  const copy = cfg.copy;
  let chart: HumanDesignChart;
  try {
    chart = computeHumanDesign(input);
  } catch {
    out.replaceChildren(el("p", "center muted", copy.invalid));
    return;
  }

  const layout = el("div", "hd-layout");
  const graphWrap = el("div", "hd-side");
  graphWrap.innerHTML = renderBodyGraphSvg(chart, {
    defined: copy.definedCenters,
    open: copy.openCenters,
    center: (id) => copy.centers[id],
  });

  const summary = el("section", "hd-summary");
  summary.append(el("h2", "", copy.h1));
  const dl = el("dl");
  const rows: [string, string][] = [
    [copy.type, copy.types[chart.type]],
    [copy.strategy, copy.strategies[chart.strategyKey]],
    [copy.authority, copy.authorities[chart.authority]],
    [copy.profile, chart.profile],
    [copy.definition, copy.definitions[chart.definition]],
    [copy.definedCenters, chart.definedCenters.map((id) => copy.centers[id]).join(" · ") || "—"],
    [copy.openCenters, chart.openCenters.map((id) => copy.centers[id]).join(" · ") || "—"],
  ];
  for (const [k, v] of rows) {
    dl.append(el("dt", "", k), el("dd", "", v));
  }
  summary.append(dl);
  const chips = el("div", "hd-chip-row");
  for (const ch of chart.channels) chips.append(el("span", "hd-chip", `${ch.a}-${ch.b} ${channelLabel(ch, cfg.locale as "en")}`));
  summary.append(el("p", "meta-kicker", copy.channels), chips);
  if (chart.hangingGates.length) summary.append(el("p", "muted", `${copy.hanging}: ${chart.hangingGates.join(", ")}`));
  if (chart.warnings.length) summary.append(el("p", "muted", `${copy.warnings}: ${chart.warnings.join(" ")}`));
  layout.append(graphWrap, summary);

  const tableWrap = el("section", "hd-table-wrap");
  tableWrap.append(el("h2", "", copy.activations));
  const table = el("table", "hd-table");
  table.innerHTML = `<thead><tr><th>${copy.body}</th><th>${copy.personality}</th><th>${copy.design}</th></tr></thead>`;
  const tbody = el("tbody");
  for (const row of chart.bodies) {
    const tr = el("tr");
    tr.append(
      el("td", "", copy.bodies[row.body]),
      el("td", "", `${formatActivation(row.personality)} · ${copy.colorTone} ${row.personality.c}.${row.personality.t}`),
      el("td", "", `${formatActivation(row.design)} · ${copy.colorTone} ${row.design.c}.${row.design.t}`),
    );
    tbody.append(tr);
  }
  table.append(tbody);
  tableWrap.append(table, el("p", "muted", copy.engineNote));

  const prompts = el("section", "hd-prompts");
  prompts.append(el("h2", "", copy.prompts));
  const list = el("ol");
  for (const line of copy.promptByType[chart.type]) list.append(el("li", "", line));
  prompts.append(list);

  const actions = el("div", "meta-actions no-print");
  const md = el("button", "btn btn-ghost", copy.exportMd);
  md.type = "button";
  md.onclick = () =>
    download(
      "shentarot-human-design.md",
      humanDesignMarkdown(chart, {
        title: copy.h1,
        disclaimer: copy.disclaimer,
        type: copy.type,
        strategy: copy.strategy,
        authority: copy.authority,
        profile: copy.profile,
        definition: copy.definition,
        defined: copy.definedCenters,
        open: copy.openCenters,
        channels: copy.channels,
        personality: copy.personality,
        design: copy.design,
        body: copy.body,
        gate: copy.gateLine,
        prompts: copy.prompts,
        typeName: copy.types[chart.type],
        strategyName: copy.strategies[chart.strategyKey],
        authorityName: copy.authorities[chart.authority],
        definitionName: copy.definitions[chart.definition],
        centerName: (id) => copy.centers[id],
        channelName: (ch) => channelLabel(ch, cfg.locale as "en"),
        bodyName: (id) => copy.bodies[id],
        promptLines: copy.promptByType[chart.type],
        birthLine: birthLine(input, cfg.locale),
      }),
    );
  const printBtn = el("button", "btn btn-gold", copy.print);
  printBtn.type = "button";
  printBtn.onclick = () => print();
  actions.append(md, printBtn);

  out.replaceChildren(layout, tableWrap, prompts, actions, el("p", "muted center", copy.disclaimer));
}

export function mountHumanDesign(root: HTMLElement) {
  const cfg = readConfig<Config>(root);
  fillForm(root, SAMPLE_CHART);
  render(root, cfg, SAMPLE_CHART, true);
  root.querySelector<HTMLSelectElement>("[data-place]")!.onchange = () => toggleOffset(root);
  root.querySelector<HTMLButtonElement>("[data-go]")!.onclick = () => {
    const input = readForm(root);
    if (!input) {
      root.querySelector<HTMLElement>("[data-out]")!.replaceChildren(el("p", "center muted", cfg.copy.invalid));
      return;
    }
    render(root, cfg, input, false);
  };
  root.querySelector<HTMLButtonElement>("[data-sample]")!.onclick = () => {
    fillForm(root, SAMPLE_CHART);
    render(root, cfg, SAMPLE_CHART, true);
  };
}

const root = document.querySelector<HTMLElement>("[data-human-design]");
if (root) mountHumanDesign(root);
