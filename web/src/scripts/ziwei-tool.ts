import { computeZiwei, parseZiweiInput, SAMPLE_ZIWEI, ziweiExportMarkdown, type ZiweiChart, type ZiweiInput, type ZiweiPalace } from "../lib/ziwei.ts";
import { BRIGHTNESS_LABEL, PALACE_LABEL, PALACE_PROMPTS, STAR_LABEL, TIME_SLOT_LABELS, type MetaCopy } from "../i18n/metaphysics.ts";
import { el, readConfig } from "../lib/cardView.ts";

type Config = { copy: MetaCopy; locale: string; zh: boolean; language: "en-US" | "zh-CN" };

function download(name: string, text: string) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function palaceName(name: string, zh: boolean) {
  const item = PALACE_LABEL[name];
  if (!item) return name;
  return zh ? item.zh : `${item.en} · ${item.zh}`;
}
function starName(name: string, zh: boolean) {
  const item = STAR_LABEL[name];
  if (!item) return name;
  return zh ? item.zh : `${item.en} · ${item.zh}`;
}
function brightnessName(value: string, zh: boolean) {
  if (!value) return "";
  const item = BRIGHTNESS_LABEL[value];
  if (!item) return value;
  return zh ? item.zh : `${item.en} ${item.zh}`;
}
function promptFor(name: string, zh: boolean) {
  const item = PALACE_PROMPTS[name];
  return item ? (zh ? item.zh : item.en) : "";
}

function palaceCard(palace: ZiweiPalace, cfg: Config) {
  const card = el("article", `palace-card${palace.isBodyPalace ? " is-body" : ""}`);
  card.dataset.palace = String(palace.index);
  const title = el("h3", "", palaceName(palace.name, cfg.zh));
  card.append(el("p", "meta-kicker", `${palace.heavenlyStem}${palace.earthlyBranch}${palace.isBodyPalace ? ` · ${cfg.copy.bodyPalace}` : ""}`), title);
  const majors = el("div", "star-line");
  if (!palace.majorStars.length) majors.append(el("span", "muted", cfg.copy.emptyStars));
  for (const star of palace.majorStars) {
    const bit = [starName(star.name, cfg.zh), brightnessName(star.brightness, cfg.zh), star.mutagen].filter(Boolean).join(" · ");
    majors.append(el("span", "", bit));
  }
  card.append(el("p", "meta-kicker", cfg.copy.majorStars), majors);
  if (palace.minorStars.length) {
    const minors = el("p", "muted", `${cfg.copy.minorStars}: ${palace.minorStars.map((s) => starName(s.name, cfg.zh)).join(" · ")}`);
    card.append(minors);
  }
  const prompt = promptFor(palace.name, cfg.zh);
  if (prompt) card.append(el("p", "palace-prompt", prompt));
  return card;
}

function fillForm(root: HTMLElement, input: ZiweiInput) {
  root.querySelector<HTMLInputElement>("[data-year]")!.value = String(input.year);
  root.querySelector<HTMLInputElement>("[data-month]")!.value = String(input.month);
  root.querySelector<HTMLInputElement>("[data-day]")!.value = String(input.day);
  root.querySelector<HTMLSelectElement>("[data-time]")!.value = String(input.timeIndex);
  root.querySelector<HTMLSelectElement>("[data-gender]")!.value = input.gender;
}

function readForm(root: HTMLElement): ZiweiInput | null {
  return parseZiweiInput({
    year: Number(root.querySelector<HTMLInputElement>("[data-year]")!.value),
    month: Number(root.querySelector<HTMLInputElement>("[data-month]")!.value),
    day: Number(root.querySelector<HTMLInputElement>("[data-day]")!.value),
    timeIndex: Number(root.querySelector<HTMLSelectElement>("[data-time]")!.value),
    gender: root.querySelector<HTMLSelectElement>("[data-gender]")!.value as ZiweiInput["gender"],
  });
}

function render(root: HTMLElement, cfg: Config, input: ZiweiInput) {
  const out = root.querySelector<HTMLElement>("[data-out]")!;
  let chart: ZiweiChart;
  try {
    chart = computeZiwei(input, cfg.language);
  } catch {
    out.replaceChildren(el("p", "center muted", cfg.copy.invalid));
    return;
  }
  const summary = el("p", "center");
  summary.textContent = `${chart.solarDate} · ${chart.lunarDate} · ${chart.time} ${chart.timeRange} · ${cfg.copy.fiveClass}: ${chart.fiveElementsClass} · ${cfg.copy.soul}: ${chart.soul} · ${cfg.copy.body}: ${chart.body}`;

  const board = el("div", "ziwei-board");
  board.setAttribute("aria-label", cfg.copy.palaces);
  const center = el("div", "meta-center");
  center.append(el("p", "meta-kicker", "ShenTarot"), el("h2", "", cfg.copy.ziweiH1), el("p", "", chart.chineseDate), el("p", "muted", cfg.copy.entertainment));
  board.append(center);
  for (const palace of chart.palaces) board.append(palaceCard(palace, cfg));

  const list = el("div", "palace-list");
  for (const palace of [...chart.palaces].sort((a, b) => a.index - b.index)) list.append(palaceCard(palace, cfg));

  const actions = el("div", "meta-actions no-print");
  const md = el("button", "btn btn-ghost", cfg.copy.exportMd);
  md.type = "button";
  md.onclick = () => {
    const prompts = Object.fromEntries(chart.palaces.map((p) => [p.name, promptFor(p.name, cfg.zh)]));
    download("shentarot-ziwei.md", ziweiExportMarkdown(chart, cfg.copy.disclaimer, prompts, (name) => palaceName(name, cfg.zh)));
  };
  const printBtn = el("button", "btn btn-gold", cfg.copy.print);
  printBtn.type = "button";
  printBtn.onclick = () => print();
  actions.append(md, printBtn);

  out.replaceChildren(summary, board, list, actions, el("p", "muted center", cfg.copy.disclaimer));
}

export function mountZiwei(root: HTMLElement) {
  const cfg = readConfig<Config>(root);
  const time = root.querySelector<HTMLSelectElement>("[data-time]")!;
  const labels = cfg.zh ? TIME_SLOT_LABELS.zh : TIME_SLOT_LABELS.en;
  time.replaceChildren(...labels.map((label, i) => {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = label;
    return opt;
  }));
  fillForm(root, SAMPLE_ZIWEI);
  render(root, cfg, SAMPLE_ZIWEI);
  root.querySelector<HTMLButtonElement>("[data-go]")!.onclick = () => {
    const input = readForm(root);
    if (!input) {
      root.querySelector<HTMLElement>("[data-out]")!.replaceChildren(el("p", "center muted", cfg.copy.invalid));
      return;
    }
    render(root, cfg, input);
  };
  root.querySelector<HTMLButtonElement>("[data-sample]")!.onclick = () => {
    fillForm(root, SAMPLE_ZIWEI);
    render(root, cfg, SAMPLE_ZIWEI);
  };
}

const root = document.querySelector<HTMLElement>("[data-ziwei]");
if (root) mountZiwei(root);
