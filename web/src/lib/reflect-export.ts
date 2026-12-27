/** Print / Markdown helpers for browser-only reflection tools. Nothing is uploaded. */
import { el } from "./cardView.ts";

export interface ReflectCopy {
  print: string;
  exportMd: string;
  notes: string;
  notesHint: string;
  proEyebrow: string;
  proTitle: string;
  proText: string;
  proCta: string;
  exported: string;
}

export function downloadMarkdown(filename: string, body: string) {
  const blob = new Blob([body], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function reflectionActions(opts: {
  copy: ReflectCopy;
  proHref: string;
  markdown: () => string;
  file: string;
  onNotes?: (value: string) => void;
}) {
  const wrap = el("div", "reflect-kit");
  const notesLabel = el("label", "reflect-notes");
  notesLabel.append(el("span", "", opts.copy.notes));
  const area = document.createElement("textarea");
  area.rows = 4;
  area.placeholder = opts.copy.notesHint;
  area.setAttribute("data-reflect-notes", "");
  area.addEventListener("input", () => opts.onNotes?.(area.value));
  notesLabel.append(area);

  const row = el("p", "center share-row no-print");
  const printBtn = el("button", "btn btn-gold", opts.copy.print) as HTMLButtonElement;
  printBtn.type = "button";
  printBtn.onclick = () => window.print();
  const exportBtn = el("button", "btn btn-ghost", opts.copy.exportMd) as HTMLButtonElement;
  exportBtn.type = "button";
  const status = el("span", "share-status muted");
  exportBtn.onclick = () => {
    downloadMarkdown(opts.file, opts.markdown());
    status.textContent = opts.copy.exported;
  };
  row.append(printBtn, exportBtn, status);

  const pro = el("aside", "panel pro-cta no-print");
  pro.append(el("p", "eyebrow", opts.copy.proEyebrow), el("h2", "", opts.copy.proTitle), el("p", "", opts.copy.proText));
  const link = el("a", "btn btn-gold", opts.copy.proCta) as HTMLAnchorElement;
  link.href = opts.proHref;
  pro.append(link);

  wrap.append(notesLabel, row, pro);
  return { wrap, notes: () => area.value, setNotes: (v: string) => { area.value = v; } };
}

export function sheetMarkdown(title: string, lines: string[], notes: string, disclaimer: string) {
  const body = [`# ${title}`, "", ...lines, ""];
  if (notes.trim()) body.push("## Notes", "", notes.trim(), "");
  body.push("---", "", disclaimer, "", "ShenTarot · shentarot.com", "");
  return body.join("\n");
}
