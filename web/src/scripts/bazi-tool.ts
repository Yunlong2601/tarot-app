import { baziMarkdown, computeBazi, ELEMENT_KEYS, parseBirthInput, SAMPLE_BIRTH, todayAlmanac, type BirthInput } from "../lib/bazi.ts";
import { ALMANAC_EN, BRANCH_LABEL, STEM_LABEL, TEN_GOD_EN, ZODIAC_EN, type MetaCopy } from "../i18n/metaphysics.ts";
import { el, readConfig } from "../lib/cardView.ts";

type Config = { copy: MetaCopy; locale: string; zh: boolean };

function download(name: string, text: string) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function labelStem(gan: string, zh: boolean) {
  const s = STEM_LABEL[gan];
  return zh || !s ? gan : `${s.en} ${gan}`;
}
function labelBranch(zhi: string, zh: boolean) {
  const s = BRANCH_LABEL[zhi];
  return zh || !s ? zhi : `${s.en} ${zhi}`;
}
function labelGod(name: string, zh: boolean) {
  return zh ? name : `${TEN_GOD_EN[name] ?? name} (${name})`;
}
function labelAlmanac(item: string, zh: boolean) {
  return zh ? item : `${ALMANAC_EN[item] ?? item} · ${item}`;
}

function readForm(root: HTMLElement): BirthInput | null {
  const calendar = root.querySelector<HTMLSelectElement>("[data-calendar]")!.value === "lunar" ? "lunar" : "solar";
  return parseBirthInput({
    calendar,
    year: Number(root.querySelector<HTMLInputElement>("[data-year]")!.value),
    month: Number(root.querySelector<HTMLInputElement>("[data-month]")!.value),
    day: Number(root.querySelector<HTMLInputElement>("[data-day]")!.value),
    hour: Number(root.querySelector<HTMLInputElement>("[data-hour]")!.value),
    minute: Number(root.querySelector<HTMLInputElement>("[data-minute]")!.value),
    leapMonth: root.querySelector<HTMLInputElement>("[data-leap]")!.checked,
  });
}

function fillForm(root: HTMLElement, input: BirthInput) {
  root.querySelector<HTMLSelectElement>("[data-calendar]")!.value = input.calendar;
  root.querySelector<HTMLInputElement>("[data-year]")!.value = String(input.year);
  root.querySelector<HTMLInputElement>("[data-month]")!.value = String(input.month);
  root.querySelector<HTMLInputElement>("[data-day]")!.value = String(input.day);
  root.querySelector<HTMLInputElement>("[data-hour]")!.value = String(input.hour).padStart(2, "0");
  root.querySelector<HTMLInputElement>("[data-minute]")!.value = String(input.minute).padStart(2, "0");
  root.querySelector<HTMLInputElement>("[data-leap]")!.checked = Boolean(input.leapMonth);
}

function render(root: HTMLElement, cfg: Config, input: BirthInput) {
  const out = root.querySelector<HTMLElement>("[data-out]")!;
  const copy = cfg.copy;
  let chart;
  try {
    chart = computeBazi(input);
  } catch {
    out.replaceChildren(el("p", "center muted", copy.invalid));
    return;
  }
  const almanac = todayAlmanac();
  const pillars = el("div", "pillar-grid");
  const pillarNames = { year: copy.yearPillar, month: copy.monthPillar, day: copy.dayPillar, time: copy.timePillar };
  for (const p of chart.pillars) {
    const card = el("article", "pillar-card");
    card.append(el("p", "meta-kicker", pillarNames[p.key]), el("p", "ganzhi", p.ganZhi));
    card.append(el("p", "", `${copy.stem}: ${labelStem(p.gan, cfg.zh)} · ${copy.branch}: ${labelBranch(p.zhi, cfg.zh)}`));
    card.append(el("p", "muted", `${copy.nayin}: ${p.naYin}`));
    card.append(el("p", "", `${copy.tenGods}: ${labelGod(p.shiShenGan, cfg.zh)}`));
    card.append(el("p", "muted", `${copy.hidden}: ${p.hideGan.map((g) => labelStem(g, cfg.zh)).join(" · ") || "—"}`));
    card.append(el("p", "muted", `${p.shiShenZhi.map((g) => labelGod(g, cfg.zh)).join(" · ")}`));
    pillars.append(card);
  }

  const max = Math.max(1, ...ELEMENT_KEYS.map((k) => chart.elements[k]));
  const elements = el("section", "element-card");
  elements.append(el("h2", "", copy.elements));
  const bars = el("div", "element-bars");
  for (const key of ELEMENT_KEYS) {
    const row = el("div", "element-row");
    const track = el("div", "element-track");
    const fill = el("span", `element-fill ${key}`);
    fill.style.width = `${(chart.elements[key] / max) * 100}%`;
    track.append(fill);
    row.append(el("span", "", copy[key]), track, el("span", "", String(chart.elements[key])));
    bars.append(row);
  }
  elements.append(bars);

  const meta = el("p", "center");
  const zodiac = cfg.zh ? chart.zodiac : `${ZODIAC_EN[chart.zodiac] ?? chart.zodiac} · ${chart.zodiac}`;
  meta.textContent = `${copy.solar}: ${chart.solar} · ${copy.lunar}: ${chart.lunarChinese} · ${copy.zodiac}: ${zodiac} · ${copy.dayMaster}: ${labelStem(chart.dayMaster, cfg.zh)}`;

  const almanacCard = el("section", "almanac-card");
  almanacCard.append(el("p", "meta-kicker", copy.almanac), el("h2", "", copy.almanac), el("p", "muted", copy.almanacLead));
  almanacCard.append(el("p", "", `${almanac.solar} · ${almanac.lunarChinese} · ${almanac.ganZhi}`));
  const lists = el("div", "almanac-lists");
  const yi = el("div");
  yi.append(el("h3", "yi", copy.yi));
  const yiList = el("ul");
  for (const item of almanac.yi) yiList.append(el("li", "", labelAlmanac(item, cfg.zh)));
  yi.append(yiList);
  const ji = el("div");
  ji.append(el("h3", "ji", copy.ji));
  const jiList = el("ul");
  for (const item of almanac.ji) jiList.append(el("li", "", labelAlmanac(item, cfg.zh)));
  ji.append(jiList);
  lists.append(yi, ji);
  almanacCard.append(lists);
  almanacCard.append(el("p", "muted", `${copy.chong}: ${almanac.chong} · ${copy.sha}: ${almanac.sha}${almanac.jieQi ? ` · ${copy.jieQi}: ${almanac.jieQi}` : ""}`));
  if (almanac.pengZu) almanacCard.append(el("p", "muted", `${copy.pengZu}: ${almanac.pengZu}`));

  const actions = el("div", "meta-actions no-print");
  const md = el("button", "btn btn-ghost", copy.exportMd);
  md.type = "button";
  md.onclick = () => download("shentarot-bazi.md", baziMarkdown(chart, almanac, {
    title: copy.baziH1, disclaimer: copy.disclaimer, solar: copy.solar, lunar: copy.lunar, zodiac: copy.zodiac,
    dayMaster: copy.dayMaster, pillars: copy.pillars, year: copy.yearPillar, month: copy.monthPillar, day: copy.dayPillar, time: copy.timePillar,
    elements: copy.elements, wood: copy.wood, fire: copy.fire, earth: copy.earth, metal: copy.metal, water: copy.water,
    almanac: copy.almanac, yi: copy.yi, ji: copy.ji,
  }));
  const printBtn = el("button", "btn btn-gold", copy.print);
  printBtn.type = "button";
  printBtn.onclick = () => print();
  actions.append(md, printBtn);

  out.replaceChildren(meta, pillars, elements, almanacCard, actions, el("p", "muted center", copy.disclaimer));
}

export function mountBazi(root: HTMLElement) {
  const cfg = readConfig<Config>(root);
  fillForm(root, SAMPLE_BIRTH);
  render(root, cfg, SAMPLE_BIRTH);
  root.querySelector<HTMLButtonElement>("[data-go]")!.onclick = () => {
    const input = readForm(root);
    if (!input) {
      root.querySelector<HTMLElement>("[data-out]")!.replaceChildren(el("p", "center muted", cfg.copy.invalid));
      return;
    }
    render(root, cfg, input);
  };
  root.querySelector<HTMLButtonElement>("[data-sample]")!.onclick = () => {
    fillForm(root, SAMPLE_BIRTH);
    render(root, cfg, SAMPLE_BIRTH);
  };
}

const root = document.querySelector<HTMLElement>("[data-bazi]");
if (root) mountBazi(root);
