// Printable reading-sheet PDFs for the free lead magnet. Regenerated before
// each build when fonts are available; committed copies keep CI working.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "downloads");
const cjkCandidates = [
  "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf",
  "/usr/share/fonts/truetype/wqy/wqy-microhei.ttc",
];

const sheets = {
  en: {
    file: "reading-sheet-en.pdf",
    title: "ShenTarot three-card reading sheet",
    lead: "For entertainment and self-reflection only. Not a prediction.",
    date: "Date",
    question: "Question",
    impression: "First impression",
    positions: ["1. Situation", "2. Challenge", "3. Way forward"],
    card: "Card",
    notes: "Notes",
    takeaway: "One small next step",
    foot: "shentarot.com",
  },
  "zh-hans": {
    file: "reading-sheet-zh-hans.pdf",
    title: "ShenTarot 三牌阵阅读纸",
    lead: "仅供娱乐与自我反思，并非预测。",
    date: "日期",
    question: "问题",
    impression: "第一印象",
    positions: ["1. 现状", "2. 挑战", "3. 可行方向"],
    card: "牌",
    notes: "笔记",
    takeaway: "一个小小的下一步",
    foot: "shentarot.com",
  },
};

function line(page, y, text, font, size, color = rgb(0.09, 0.09, 0.11)) {
  page.drawText(text, { x: 56, y, size, font, color });
}

async function writeSheet(copy, fontBytes) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const page = pdf.addPage([595.28, 841.89]);
  const font = fontBytes ? await pdf.embedFont(fontBytes) : await pdf.embedFont(StandardFonts.TimesRoman);
  const ink = rgb(0.14, 0.24, 0.21);
  page.drawRectangle({ x: 36, y: 36, width: 523, height: 770, borderColor: ink, borderWidth: 1 });
  line(page, 770, copy.title, font, 20, ink);
  line(page, 746, copy.lead, font, 10, rgb(0.38, 0.37, 0.34));
  line(page, 716, `${copy.date}: ____________________`, font, 12);
  line(page, 692, `${copy.question}:`, font, 12);
  page.drawLine({ start: { x: 56, y: 672 }, end: { x: 539, y: 672 }, thickness: 0.6, color: ink });
  line(page, 648, `${copy.impression}:`, font, 12);
  page.drawLine({ start: { x: 56, y: 628 }, end: { x: 539, y: 628 }, thickness: 0.6, color: ink });
  let y = 596;
  for (const position of copy.positions) {
    line(page, y, position, font, 13, ink);
    line(page, y - 22, `${copy.card}: ____________________`, font, 11);
    line(page, y - 42, `${copy.notes}:`, font, 11);
    page.drawLine({ start: { x: 56, y: y - 62 }, end: { x: 539, y: y - 62 }, thickness: 0.5, color: ink });
    page.drawLine({ start: { x: 56, y: y - 80 }, end: { x: 539, y: y - 80 }, thickness: 0.5, color: ink });
    y -= 118;
  }
  line(page, 150, copy.takeaway, font, 13, ink);
  page.drawLine({ start: { x: 56, y: 128 }, end: { x: 539, y: 128 }, thickness: 0.5, color: ink });
  page.drawLine({ start: { x: 56, y: 108 }, end: { x: 539, y: 108 }, thickness: 0.5, color: ink });
  line(page, 72, copy.foot, font, 10, rgb(0.38, 0.37, 0.34));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, copy.file), await pdf.save());
}

const cjkPath = cjkCandidates.find((path) => existsSync(path));
const cjkBytes = cjkPath && cjkPath.endsWith(".ttf") ? readFileSync(cjkPath) : null;
await writeSheet(sheets.en, null);
if (cjkBytes) await writeSheet(sheets["zh-hans"], cjkBytes);
else if (!existsSync(join(outDir, sheets["zh-hans"].file))) {
  console.warn("No CJK TTF found; Chinese reading-sheet PDF was not regenerated.");
}
console.log("Reading-sheet PDFs ready in public/downloads.");
