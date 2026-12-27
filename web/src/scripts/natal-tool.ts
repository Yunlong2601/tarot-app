import {
  computeNatal,
  computeSynastry,
  natalMarkdown,
  parseNatalInput,
  pointByKey,
  SAMPLE_BIRTH,
  SAMPLE_PARTNER,
  type NatalChart,
  type NatalInput,
} from "../lib/natal-chart.ts";
import { cityById } from "../lib/natal-cities.ts";
import { natalWheelSvg } from "../lib/natal-wheel.ts";
import { aspectLabel, bodyLabel, natalPrompts, signLabel, synastryPrompt, type NatalCopy } from "../i18n/natal.ts";
import { el, readConfig } from "../lib/cardView.ts";

type Config = { copy: NatalCopy; locale: string; zh: boolean };

function download(name: string, text: string) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function formOf(root: HTMLElement, which: "a" | "b") {
  return root.querySelector<HTMLFormElement>(`[data-form="${which}"]`)!;
}

function fillForm(form: HTMLFormElement, input: NatalInput) {
  form.querySelector<HTMLInputElement>("[data-date]")!.value = `${input.year}-${String(input.month).padStart(2, "0")}-${String(input.day).padStart(2, "0")}`;
  form.querySelector<HTMLInputElement>("[data-time]")!.value = `${String(input.hour).padStart(2, "0")}:${String(input.minute).padStart(2, "0")}`;
  form.querySelector<HTMLSelectElement>("[data-city]")!.value = input.cityId && cityById(input.cityId) ? input.cityId : "custom";
  form.querySelector<HTMLInputElement>("[data-lat]")!.value = String(input.latitude);
  form.querySelector<HTMLInputElement>("[data-lng]")!.value = String(input.longitude);
  form.querySelector<HTMLSelectElement>("[data-zodiac]")!.value = input.zodiac;
}

function readForm(form: HTMLFormElement): NatalInput | null {
  const date = form.querySelector<HTMLInputElement>("[data-date]")!.value;
  const time = form.querySelector<HTMLInputElement>("[data-time]")!.value;
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  return parseNatalInput({
    year, month, day, hour, minute,
    latitude: Number(form.querySelector<HTMLInputElement>("[data-lat]")!.value),
    longitude: Number(form.querySelector<HTMLInputElement>("[data-lng]")!.value),
    cityId: form.querySelector<HTMLSelectElement>("[data-city]")!.value,
    zodiac: form.querySelector<HTMLSelectElement>("[data-zodiac]")!.value === "sidereal" ? "sidereal" : "tropical",
  });
}

function bindCity(form: HTMLFormElement) {
  const city = form.querySelector<HTMLSelectElement>("[data-city]")!;
  const lat = form.querySelector<HTMLInputElement>("[data-lat]")!;
  const lng = form.querySelector<HTMLInputElement>("[data-lng]")!;
  city.onchange = () => {
    const preset = cityById(city.value);
    if (!preset) return;
    lat.value = String(preset.latitude);
    lng.value = String(preset.longitude);
  };
  const markCustom = () => {
    const preset = cityById(city.value);
    if (!preset) return;
    if (Number(lat.value) !== preset.latitude || Number(lng.value) !== preset.longitude) city.value = "custom";
  };
  lat.oninput = markCustom;
  lng.oninput = markCustom;
}

function table(headers: string[], rows: string[][]) {
  const wrap = el("div", "natal-card");
  const tbl = el("table", "natal-table");
  const thead = document.createElement("thead");
  const hr = document.createElement("tr");
  for (const h of headers) hr.append(el("th", "", h));
  thead.append(hr);
  const tb = document.createElement("tbody");
  for (const row of rows) {
    const tr = document.createElement("tr");
    for (const cell of row) tr.append(el("td", "", cell));
    tb.append(tr);
  }
  tbl.append(thead, tb);
  wrap.append(tbl);
  return wrap;
}

function renderChart(cfg: Config, chart: NatalChart, partner?: NatalChart) {
  const copy = cfg.copy;
  const zh = cfg.zh;
  const sun = pointByKey(chart, "sun")!;
  const moon = pointByKey(chart, "moon")!;
  const box = el("div");
  const wheel = el("div", "natal-wheel-wrap");
  wheel.innerHTML = natalWheelSvg(chart, { title: partner ? copy.synastryWheel : copy.wheelTitle, partner, zh });
  box.append(wheel);

  const big3 = el("div", "big3-grid");
  for (const [label, point] of [[copy.sun, sun], [copy.moon, moon], [copy.rising, chart.ascendant]] as const) {
    const card = el("article", "big3-card");
    card.append(el("p", "meta-kicker", label), el("p", "sign", signLabel(point.signKey, zh)), el("p", "muted", `${point.degreeLabel}${point.house ? ` · ${copy.house} ${point.house}` : ""}`));
    big3.append(card);
  }
  box.append(el("h2", "", copy.big3), big3);
  box.append(el("p", "muted", `${copy.timezone}: ${chart.timezone} · ${chart.localTime}`));

  const planets = el("section");
  planets.append(el("h2", "", copy.planets));
  planets.append(table(
    [copy.body, copy.sign, copy.degree, copy.house, copy.retrograde],
    chart.planets.map((p) => [bodyLabel(p.key, zh), signLabel(p.signKey, zh), p.degreeLabel, p.house ? String(p.house) : "—", p.retrograde ? "℞" : "—"]),
  ));
  box.append(planets);

  const houses = el("section");
  houses.append(el("h2", "", copy.houses));
  houses.append(table(
    [copy.house, copy.sign, copy.degree],
    chart.houses.map((h) => [String(h.id), signLabel(h.signKey, zh), h.degreeLabel]),
  ));
  box.append(houses);

  const aspects = el("section");
  aspects.append(el("h2", "", copy.aspects));
  aspects.append(table(
    [copy.body, copy.aspects, copy.body, "Orb"],
    chart.aspects.slice(0, 24).map((a) => [bodyLabel(a.a, zh), aspectLabel(a.aspect, zh), bodyLabel(a.b, zh), `${a.orb.toFixed(2)}°`]),
  ));
  box.append(aspects);

  const prompts = natalPrompts(signLabel(sun.signKey, zh), signLabel(moon.signKey, zh), signLabel(chart.ascendant.signKey, zh), zh);
  const promptBox = el("section", "natal-card");
  promptBox.append(el("h2", "", copy.prompts));
  const list = el("ul", "natal-prompts");
  for (const line of prompts) list.append(el("li", "", line));
  promptBox.append(list);
  box.append(promptBox);
  return { box, prompts, sun, moon };
}

function render(root: HTMLElement, cfg: Config) {
  const out = root.querySelector<HTMLElement>("[data-out]")!;
  const copy = cfg.copy;
  const synastry = root.querySelector<HTMLButtonElement>('[data-mode="synastry"]')!.getAttribute("aria-selected") === "true";
  const a = readForm(formOf(root, "a"));
  const b = synastry ? readForm(formOf(root, "b")) : SAMPLE_PARTNER;
  if (!a || (synastry && !b)) {
    out.replaceChildren(el("p", "center muted", copy.invalid));
    return;
  }
  let chart: NatalChart;
  let other: NatalChart | undefined;
  try {
    chart = computeNatal(a);
    if (synastry && b) other = computeNatal({ ...b, zodiac: a.zodiac });
  } catch {
    out.replaceChildren(el("p", "center muted", copy.invalid));
    return;
  }
  const rendered = renderChart(cfg, chart, other);
  const wrap = el("div");
  wrap.append(rendered.box);

  let hits = other ? computeSynastry(chart, other) : [];
  if (other) {
    const syn = el("section", "natal-card");
    syn.append(el("h2", "", copy.keyAspects), el("p", "muted", copy.synastryLead));
    if (!hits.length) syn.append(el("p", "", copy.noKeyAspects));
    else {
      syn.append(table(
        [copy.personA, copy.aspects, copy.personB, "Orb"],
        hits.map((h) => [bodyLabel(h.a, cfg.zh), aspectLabel(h.aspect, cfg.zh), bodyLabel(h.b, cfg.zh), `${h.orb.toFixed(2)}°`]),
      ));
      const list = el("ul", "natal-prompts");
      for (const h of hits.slice(0, 6)) list.append(el("li", "", synastryPrompt(bodyLabel(h.a, cfg.zh), aspectLabel(h.aspect, cfg.zh), bodyLabel(h.b, cfg.zh), cfg.zh)));
      syn.append(list);
    }
    wrap.append(syn);
  }

  const actions = el("div", "natal-actions no-print");
  const md = el("button", "btn btn-ghost", copy.exportMd);
  md.type = "button";
  md.onclick = () => download("shentarot-natal-chart.md", natalMarkdown(chart, {
    title: copy.natalH1,
    disclaimer: copy.disclaimer,
    big3: copy.big3,
    sun: copy.sun,
    moon: copy.moon,
    rising: copy.rising,
    planets: copy.planets,
    houses: copy.houses,
    aspects: copy.aspects,
    prompts: copy.prompts,
    timezone: copy.timezone,
    body: (key) => bodyLabel(key, cfg.zh),
    sign: (key) => signLabel(key, cfg.zh),
    aspect: (key) => aspectLabel(key, cfg.zh),
    promptLines: rendered.prompts,
  }, other ? { title: copy.keyAspects, chart: other, hits } : undefined));
  const printBtn = el("button", "btn btn-gold", copy.print);
  printBtn.type = "button";
  printBtn.onclick = () => print();
  actions.append(md, printBtn);
  wrap.append(actions, el("p", "muted center", copy.disclaimer));
  out.replaceChildren(wrap);
}

function setMode(root: HTMLElement, mode: "natal" | "synastry") {
  for (const btn of root.querySelectorAll<HTMLButtonElement>("[data-mode]")) {
    btn.setAttribute("aria-selected", String(btn.dataset.mode === mode));
  }
  formOf(root, "b").hidden = mode !== "synastry";
  const label = root.querySelector<HTMLElement>("[data-person-label]");
  if (label) label.hidden = mode !== "synastry";
}

export function mountNatal(root: HTMLElement) {
  const cfg = readConfig<Config>(root);
  const formA = formOf(root, "a");
  const formB = formOf(root, "b");
  bindCity(formA);
  bindCity(formB);
  fillForm(formA, SAMPLE_BIRTH);
  fillForm(formB, SAMPLE_PARTNER);
  setMode(root, "natal");
  render(root, cfg);
  root.querySelector<HTMLButtonElement>("[data-go]")!.onclick = () => render(root, cfg);
  root.querySelector<HTMLButtonElement>("[data-sample]")!.onclick = () => {
    fillForm(formA, SAMPLE_BIRTH);
    fillForm(formB, SAMPLE_PARTNER);
    render(root, cfg);
  };
  for (const btn of root.querySelectorAll<HTMLButtonElement>("[data-mode]")) {
    btn.onclick = () => {
      setMode(root, btn.dataset.mode === "synastry" ? "synastry" : "natal");
      render(root, cfg);
    };
  }
}

const root = document.querySelector<HTMLElement>("[data-natal]");
if (root) mountNatal(root);
