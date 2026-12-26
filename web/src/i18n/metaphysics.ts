import type { Locale } from "./index";

export interface MetaCopy {
  disclaimer: string;
  entertainment: string;
  localOnly: string;
  sampleNote: string;
  calculate: string;
  resetSample: string;
  solar: string;
  lunar: string;
  calendar: string;
  date: string;
  time: string;
  leapMonth: string;
  year: string;
  month: string;
  day: string;
  gender: string;
  male: string;
  female: string;
  timeSlot: string;
  invalid: string;
  proEyebrow: string;
  proTitle: string;
  proText: string;
  proCta: string;
  exportMd: string;
  print: string;
  copied: string;
  baziTitle: string;
  baziH1: string;
  baziLead: string;
  baziDescription: string;
  baziCrumb: string;
  pillars: string;
  yearPillar: string;
  monthPillar: string;
  dayPillar: string;
  timePillar: string;
  stem: string;
  branch: string;
  nayin: string;
  tenGods: string;
  hidden: string;
  elements: string;
  dayMaster: string;
  zodiac: string;
  almanac: string;
  almanacLead: string;
  yi: string;
  ji: string;
  chong: string;
  sha: string;
  jieQi: string;
  pengZu: string;
  wood: string;
  fire: string;
  earth: string;
  metal: string;
  water: string;
  ziweiTitle: string;
  ziweiH1: string;
  ziweiLead: string;
  ziweiDescription: string;
  ziweiCrumb: string;
  palaces: string;
  majorStars: string;
  minorStars: string;
  brightness: string;
  bodyPalace: string;
  soul: string;
  body: string;
  fiveClass: string;
  emptyStars: string;
  toolsGroup: string;
  baziTile: string;
  baziTileText: string;
  ziweiTile: string;
  ziweiTileText: string;
  open: string;
  proPageTitle: string;
  proPageH1: string;
  proPageLead: string;
  proPageBody: string;
  proPageNote: string;
  backTools: string;
}

const en: MetaCopy = {
  disclaimer: "For entertainment and self-reflection only. These charts are not predictions, and they are not medical, legal, financial or other professional advice.",
  entertainment: "Entertainment and self-reflection, not predictions.",
  localOnly: "Everything is calculated in this browser. Birth details are not uploaded.",
  sampleNote: "A sample chart is shown so you can see the layout. Replace it with your own birth details.",
  calculate: "Draw the chart",
  resetSample: "Show sample chart",
  solar: "Gregorian date",
  lunar: "Lunar date",
  calendar: "Calendar",
  date: "Birth date",
  time: "Birth time",
  leapMonth: "Leap month",
  year: "Year",
  month: "Month",
  day: "Day",
  gender: "Gender",
  male: "Male",
  female: "Female",
  timeSlot: "Birth hour",
  invalid: "Please enter a valid date, time and hour.",
  proEyebrow: "Printable pack",
  proTitle: "Pro Printable Report / Reflection Pack",
  proText: "Keep a quieter copy of this chart for journaling: palace prompts, a notes page and a print layout. The free tools stay free.",
  proCta: "See the Pro printable pack",
  exportMd: "Export Markdown",
  print: "Print / Save PDF",
  copied: "Markdown downloaded.",
  baziTitle: "BaZi Four Pillars and daily lunar almanac · ShenTarot",
  baziH1: "BaZi and the daily almanac",
  baziLead: "Enter a birth date and time to see the Four Pillars, Five Elements, Ten Gods and Nayin, plus today's lunar almanac. Use it as a mirror for reflection.",
  baziDescription: "Free browser BaZi calculator: Four Pillars, Five Elements, Ten Gods, Nayin, zodiac and today's lunar almanac. For entertainment and self-reflection.",
  baziCrumb: "BaZi and almanac",
  pillars: "Four Pillars",
  yearPillar: "Year pillar",
  monthPillar: "Month pillar",
  dayPillar: "Day pillar",
  timePillar: "Hour pillar",
  stem: "Heavenly Stem",
  branch: "Earthly Branch",
  nayin: "Nayin",
  tenGods: "Ten Gods",
  hidden: "Hidden stems",
  elements: "Five Elements",
  dayMaster: "Day master",
  zodiac: "Zodiac animal",
  almanac: "Today's lunar almanac",
  almanacLead: "Traditional yi and ji lists for today. Treat them as cultural notes for reflection, not instructions.",
  yi: "Yi (favourable notes)",
  ji: "Ji (caution notes)",
  chong: "Clash",
  sha: "Sha direction",
  jieQi: "Solar term",
  pengZu: "Pengzu notes",
  wood: "Wood",
  fire: "Fire",
  earth: "Earth",
  metal: "Metal",
  water: "Water",
  ziweiTitle: "Zi Wei Dou Shu 12-palace astrolabe · ShenTarot",
  ziweiH1: "Zi Wei Dou Shu astrolabe",
  ziweiLead: "Build a 12-palace chart from birth date, hour and gender. Read the major stars and brightness as prompts for self-reflection.",
  ziweiDescription: "Free browser Zi Wei Dou Shu chart: 12 palaces, major stars, brightness, Markdown export and a printable reading sheet. For entertainment and self-reflection.",
  ziweiCrumb: "Zi Wei Dou Shu",
  palaces: "Twelve palaces",
  majorStars: "Major stars",
  minorStars: "Supporting stars",
  brightness: "Brightness",
  bodyPalace: "Body palace",
  soul: "Life ruler",
  body: "Body ruler",
  fiveClass: "Five Elements class",
  emptyStars: "No major star in this palace",
  toolsGroup: "Chinese metaphysics",
  baziTile: "BaZi and lunar almanac",
  baziTileText: "Four Pillars, Five Elements and today's yi and ji notes.",
  ziweiTile: "Zi Wei Dou Shu chart",
  ziweiTileText: "A 12-palace astrolabe with major stars and reflection prompts.",
  open: "Open",
  proPageTitle: "Pro printable report and reflection pack · ShenTarot",
  proPageH1: "Pro Printable Report / Reflection Pack",
  proPageLead: "A quieter print layout for BaZi and Zi Wei charts, with space for your own notes.",
  proPageBody: "The free BaZi and Zi Wei tools already calculate in your browser and can print a simple sheet. The Pro pack is the planned keepsake version: palace prompts, a notes page and a cleaner PDF layout. No payment is taken on this page.",
  proPageNote: "This page does not invent a price or open checkout. When the pack is ready, the owner will publish the real offer here.",
  backTools: "Back to free tools",
};

const zhHans: MetaCopy = {
  disclaimer: "仅供娱乐和自我反思。这些排盘不是预测，也不能代替医疗、法律、财务或其他专业建议。",
  entertainment: "仅供娱乐和自我反思，并非预测。",
  localOnly: "全部在此浏览器中计算。出生资料不会上传。",
  sampleNote: "页面先显示一张示例盘，方便查看版式。你可以改成自己的出生资料。",
  calculate: "排出命盘",
  resetSample: "显示示例盘",
  solar: "公历日期",
  lunar: "农历日期",
  calendar: "历法",
  date: "出生日期",
  time: "出生时间",
  leapMonth: "闰月",
  year: "年",
  month: "月",
  day: "日",
  gender: "性别",
  male: "男",
  female: "女",
  timeSlot: "出生时辰",
  invalid: "请填写有效的日期、时间和时辰。",
  proEyebrow: "打印包",
  proTitle: "Pro 打印报告 / 反思资料包",
  proText: "把这张盘留成更安静的纸本：宫位提问、笔记页和打印版式。免费工具仍然免费。",
  proCta: "查看 Pro 打印资料包",
  exportMd: "导出 Markdown",
  print: "打印 / 保存 PDF",
  copied: "Markdown 已下载。",
  baziTitle: "八字四柱与每日老黄历 · ShenTarot",
  baziH1: "八字与每日老黄历",
  baziLead: "输入出生日期和时间，查看四柱、五行、十神、纳音，以及今日宜忌。把它当作一面自我对照的镜子。",
  baziDescription: "免费浏览器八字工具：四柱、五行、十神、纳音、生肖与每日老黄历宜忌。仅供娱乐和自我反思。",
  baziCrumb: "八字与黄历",
  pillars: "四柱",
  yearPillar: "年柱",
  monthPillar: "月柱",
  dayPillar: "日柱",
  timePillar: "时柱",
  stem: "天干",
  branch: "地支",
  nayin: "纳音",
  tenGods: "十神",
  hidden: "藏干",
  elements: "五行",
  dayMaster: "日主",
  zodiac: "生肖",
  almanac: "每日老黄历",
  almanacLead: "今日传统宜忌，只作文化笔记和自我反思，不是行动指令。",
  yi: "宜",
  ji: "忌",
  chong: "冲",
  sha: "煞",
  jieQi: "节气",
  pengZu: "彭祖百忌",
  wood: "木",
  fire: "火",
  earth: "土",
  metal: "金",
  water: "水",
  ziweiTitle: "紫微斗数十二宫排盘 · ShenTarot",
  ziweiH1: "紫微斗数排盘",
  ziweiLead: "按出生日期、时辰和性别排出十二宫。主星与亮度只作为自我反思的提示。",
  ziweiDescription: "免费浏览器紫微斗数工具：十二宫、主星、亮度、导出 Markdown 与打印阅读页。仅供娱乐和自我反思。",
  ziweiCrumb: "紫微斗数",
  palaces: "十二宫",
  majorStars: "主星",
  minorStars: "辅星",
  brightness: "亮度",
  bodyPalace: "身宫",
  soul: "命主",
  body: "身主",
  fiveClass: "五行局",
  emptyStars: "此宫无主星",
  toolsGroup: "中式命理",
  baziTile: "八字与老黄历",
  baziTileText: "四柱、五行，以及今日宜忌笔记。",
  ziweiTile: "紫微斗数排盘",
  ziweiTileText: "十二宫星盘、主星与反思提问。",
  open: "打开",
  proPageTitle: "Pro 打印报告与反思资料包 · ShenTarot",
  proPageH1: "Pro 打印报告 / 反思资料包",
  proPageLead: "为八字和紫微盘准备的更安静打印版，并留出自己写笔记的位置。",
  proPageBody: "免费的八字和紫微工具已在浏览器中计算，也可以打印简易页。Pro 资料包是计划中的收藏版：宫位提问、笔记页和更干净的 PDF 版式。本页不收款。",
  proPageNote: "本页不编造价格，也不打开结账。资料包准备好后，由所有者在此公布真实方案。",
  backTools: "返回免费工具",
};

function clone(base: MetaCopy, over: Partial<MetaCopy>): MetaCopy {
  return { ...base, ...over };
}

const copy: Record<Locale, MetaCopy> = {
  en,
  "zh-hans": zhHans,
  "zh-hant": clone(zhHans, {
    disclaimer: "僅供娛樂和自我反思。這些排盤不是預測，也不能代替醫療、法律、財務或其他專業建議。",
    entertainment: "僅供娛樂和自我反思，並非預測。",
    localOnly: "全部在此瀏覽器中計算。出生資料不會上傳。",
    sampleNote: "頁面先顯示一張示例盤，方便查看版式。你可以改成自己的出生資料。",
    calculate: "排出命盤",
    resetSample: "顯示示例盤",
    solar: "國曆日期",
    lunar: "農曆日期",
    leapMonth: "閏月",
    timeSlot: "出生時辰",
    invalid: "請填寫有效的日期、時間和時辰。",
    proTitle: "Pro 列印報告 / 反思資料包",
    proText: "把這張盤留成更安靜的紙本：宮位提問、筆記頁和列印版式。免費工具仍然免費。",
    proCta: "查看 Pro 列印資料包",
    exportMd: "匯出 Markdown",
    print: "列印 / 儲存 PDF",
    copied: "Markdown 已下載。",
    baziTitle: "八字四柱與每日農民曆 · ShenTarot",
    baziH1: "八字與每日農民曆",
    baziLead: "輸入出生日期和時間，查看四柱、五行、十神、納音，以及今日宜忌。把它當作一面自我對照的鏡子。",
    baziDescription: "免費瀏覽器八字工具：四柱、五行、十神、納音、生肖與每日宜忌。僅供娛樂和自我反思。",
    almanac: "每日農民曆",
    almanacLead: "今日傳統宜忌，只作文化筆記和自我反思，不是行動指令。",
    ziweiTitle: "紫微斗數十二宮排盤 · ShenTarot",
    ziweiH1: "紫微斗數排盤",
    ziweiLead: "按出生日期、時辰和性別排出十二宮。主星與亮度只作為自我反思的提示。",
    ziweiDescription: "免費瀏覽器紫微斗數工具：十二宮、主星、亮度、匯出 Markdown 與列印閱讀頁。僅供娛樂和自我反思。",
    toolsGroup: "中式命理",
    baziTile: "八字與農民曆",
    ziweiTile: "紫微斗數排盤",
    emptyStars: "此宮無主星",
    proPageTitle: "Pro 列印報告與反思資料包 · ShenTarot",
    proPageH1: "Pro 列印報告 / 反思資料包",
    proPageLead: "為八字和紫微盤準備的更安靜列印版，並留出自己寫筆記的位置。",
    proPageBody: "免費的八字和紫微工具已在瀏覽器中計算，也可以列印簡易頁。Pro 資料包是計劃中的收藏版：宮位提問、筆記頁和更乾淨的 PDF 版式。本頁不收款。",
    proPageNote: "本頁不編造價格，也不打開結帳。資料包準備好後，由所有者在此公布真實方案。",
    backTools: "返回免費工具",
  }),
  es: clone(en, {
    disclaimer: "Solo para entretenimiento y autorreflexión. Estas cartas no son predicciones ni consejo médico, legal, financiero u otro consejo profesional.",
    entertainment: "Entretenimiento y autorreflexión, no predicciones.",
    localOnly: "Todo se calcula en este navegador. Los datos de nacimiento no se suben.",
    sampleNote: "Se muestra una carta de ejemplo para ver el diseño. Sustitúyela por tus datos.",
    calculate: "Trazar la carta", resetSample: "Mostrar carta de ejemplo",
    solar: "Fecha gregoriana", lunar: "Fecha lunar", calendar: "Calendario", date: "Fecha de nacimiento", time: "Hora de nacimiento",
    leapMonth: "Mes bisiesto lunar", year: "Año", month: "Mes", day: "Día", gender: "Género", male: "Hombre", female: "Mujer",
    timeSlot: "Hora china", invalid: "Introduce una fecha, hora y franja válidas.",
    proEyebrow: "Pack imprimible", proTitle: "Informe Pro imprimible / pack de reflexión",
    proText: "Guarda una copia más serena para el diario: preguntas por palacio, una página de notas y un diseño de impresión. Las herramientas gratuitas siguen siendo gratuitas.",
    proCta: "Ver el pack imprimible Pro", exportMd: "Exportar Markdown", print: "Imprimir / Guardar PDF", copied: "Markdown descargado.",
    baziTitle: "BaZi, cuatro pilares y almanaque lunar · ShenTarot", baziH1: "BaZi y el almanaque diario",
    baziLead: "Introduce fecha y hora de nacimiento para ver los Cuatro Pilares, los Cinco Elementos, los Diez Dioses y el Nayin, más el almanaque lunar de hoy.",
    baziDescription: "Calculadora BaZi gratuita en el navegador, con almanaque lunar. Entretenimiento y autorreflexión.",
    baziCrumb: "BaZi y almanaque", pillars: "Cuatro Pilares", yearPillar: "Pilar del año", monthPillar: "Pilar del mes", dayPillar: "Pilar del día", timePillar: "Pilar de la hora",
    stem: "Tronco celestial", branch: "Rama terrestre", nayin: "Nayin", tenGods: "Diez Dioses", hidden: "Tallos ocultos", elements: "Cinco Elementos",
    dayMaster: "Maestro del día", zodiac: "Animal del zodiaco", almanac: "Almanaque lunar de hoy",
    almanacLead: "Listas tradicionales de yi y ji para hoy. Son notas culturales para reflexionar, no instrucciones.",
    yi: "Yi (notas favorables)", ji: "Ji (notas de cautela)", chong: "Choque", sha: "Dirección Sha", jieQi: "Término solar", pengZu: "Notas de Pengzu",
    wood: "Madera", fire: "Fuego", earth: "Tierra", metal: "Metal", water: "Agua",
    ziweiTitle: "Astrolabio Zi Wei Dou Shu de 12 palacios · ShenTarot", ziweiH1: "Astrolabio Zi Wei Dou Shu",
    ziweiLead: "Construye una carta de 12 palacios con fecha, hora y género. Lee las estrellas mayores como invitaciones a la reflexión.",
    ziweiDescription: "Carta Zi Wei Dou Shu gratuita: 12 palacios, estrellas, exportación Markdown e impresión. Entretenimiento y autorreflexión.",
    ziweiCrumb: "Zi Wei Dou Shu", palaces: "Doce palacios", majorStars: "Estrellas mayores", minorStars: "Estrellas de apoyo",
    brightness: "Brillo", bodyPalace: "Palacio del cuerpo", soul: "Regente de vida", body: "Regente del cuerpo", fiveClass: "Clase de cinco elementos",
    emptyStars: "No hay estrella mayor en este palacio", toolsGroup: "Metafísica china",
    baziTile: "BaZi y almanaque lunar", baziTileText: "Cuatro Pilares, Cinco Elementos y las notas yi y ji de hoy.",
    ziweiTile: "Carta Zi Wei Dou Shu", ziweiTileText: "Astrolabio de 12 palacios con estrellas mayores y preguntas de reflexión.",
    open: "Abrir", proPageTitle: "Informe Pro imprimible y pack de reflexión · ShenTarot",
    proPageH1: "Informe Pro imprimible / pack de reflexión",
    proPageLead: "Un diseño de impresión más sereno para cartas BaZi y Zi Wei, con espacio para tus notas.",
    proPageBody: "Las herramientas gratuitas ya calculan en el navegador y pueden imprimir una hoja simple. El pack Pro es la versión de recuerdo prevista. Esta página no cobra.",
    proPageNote: "Esta página no inventa un precio ni abre un pago. Cuando el pack esté listo, el propietario publicará la oferta real aquí.",
    backTools: "Volver a las herramientas gratuitas",
  }),
  de: clone(en, {
    disclaimer: "Nur zur Unterhaltung und Selbstreflexion. Diese Tafeln sind keine Vorhersagen und keine medizinische, rechtliche, finanzielle oder sonstige fachliche Beratung.",
    entertainment: "Unterhaltung und Selbstreflexion, keine Vorhersagen.",
    localOnly: "Alles wird in diesem Browser berechnet. Geburtsdaten werden nicht hochgeladen.",
    sampleNote: "Eine Beispieltafel zeigt das Layout. Ersetzen Sie sie durch Ihre eigenen Angaben.",
    calculate: "Tafel erstellen", resetSample: "Beispieltafel zeigen",
    solar: "Gregorianisches Datum", lunar: "Monddatum", calendar: "Kalender", date: "Geburtsdatum", time: "Geburtszeit",
    leapMonth: "Schaltmonat", year: "Jahr", month: "Monat", day: "Tag", gender: "Geschlecht", male: "Männlich", female: "Weiblich",
    timeSlot: "Geburtsstunde", invalid: "Bitte gültiges Datum, Uhrzeit und Stunde eingeben.",
    proEyebrow: "Druckpaket", proTitle: "Pro-Druckbericht / Reflexionspaket",
    proText: "Eine ruhigere Druckfassung mit Palastfragen, Notizseite und Drucklayout. Die freien Werkzeuge bleiben frei.",
    proCta: "Pro-Druckpaket ansehen", exportMd: "Markdown exportieren", print: "Drucken / PDF speichern", copied: "Markdown heruntergeladen.",
    baziTitle: "BaZi Vier Pfeiler und Mondalmanach · ShenTarot", baziH1: "BaZi und der Tagesalmanach",
    baziLead: "Geburtsdatum und -zeit eingeben, um die Vier Pfeiler, Fünf Elemente, Zehn Götter und Nayin sowie den heutigen Mondalmanach zu sehen.",
    baziDescription: "Kostenloser BaZi-Rechner im Browser mit Mondalmanach. Unterhaltung und Selbstreflexion.",
    baziCrumb: "BaZi und Almanach", pillars: "Vier Pfeiler", yearPillar: "Jahrespfeiler", monthPillar: "Monatspfeiler", dayPillar: "Tagespfeiler", timePillar: "Stundenpfeiler",
    stem: "Himmelsstamm", branch: "Erdzweig", nayin: "Nayin", tenGods: "Zehn Götter", hidden: "Verborgene Stämme", elements: "Fünf Elemente",
    dayMaster: "Tagesmeister", zodiac: "Tierkreiszeichen", almanac: "Heutiger Mondalmanach",
    almanacLead: "Traditionelle Yi- und Ji-Listen für heute. Kulturnotizen zur Reflexion, keine Anweisungen.",
    yi: "Yi (günstige Notizen)", ji: "Ji (Vorsichtshinweise)", chong: "Konflikt", sha: "Sha-Richtung", jieQi: "Sonnenabschnitt", pengZu: "Pengzu-Notizen",
    wood: "Holz", fire: "Feuer", earth: "Erde", metal: "Metall", water: "Wasser",
    ziweiTitle: "Zi Wei Dou Shu mit 12 Palästen · ShenTarot", ziweiH1: "Zi Wei Dou Shu Astrolabium",
    ziweiLead: "Eine Tafel mit 12 Palästen aus Datum, Stunde und Geschlecht. Die Hauptsterne dienen als Impulse zur Selbstreflexion.",
    ziweiDescription: "Kostenlose Zi-Wei-Dou-Shu-Tafel: 12 Paläste, Hauptsterne, Markdown-Export und Druckbogen. Unterhaltung und Selbstreflexion.",
    ziweiCrumb: "Zi Wei Dou Shu", palaces: "Zwölf Paläste", majorStars: "Hauptsterne", minorStars: "Begleitsterne",
    brightness: "Helligkeit", bodyPalace: "Körperpalast", soul: "Lebensherrscher", body: "Körperherrscher", fiveClass: "Fünf-Elemente-Klasse",
    emptyStars: "Kein Hauptstern in diesem Palast", toolsGroup: "Chinesische Metaphysik",
    baziTile: "BaZi und Mondalmanach", baziTileText: "Vier Pfeiler, Fünf Elemente und die heutigen Yi- und Ji-Notizen.",
    ziweiTile: "Zi Wei Dou Shu Tafel", ziweiTileText: "Astrolabium mit 12 Palästen, Hauptsternen und Reflexionsfragen.",
    open: "Öffnen", proPageTitle: "Pro-Druckbericht und Reflexionspaket · ShenTarot",
    proPageH1: "Pro-Druckbericht / Reflexionspaket",
    proPageLead: "Ein ruhigeres Drucklayout für BaZi- und Zi-Wei-Tafeln mit Platz für eigene Notizen.",
    proPageBody: "Die freien Werkzeuge rechnen bereits im Browser und können ein einfaches Blatt drucken. Das Pro-Paket ist die geplante Erinnerungsfassung. Diese Seite nimmt keine Zahlung an.",
    proPageNote: "Diese Seite erfindet keinen Preis und öffnet keine Kasse. Wenn das Paket bereit ist, veröffentlicht der Eigentümer das echte Angebot hier.",
    backTools: "Zurück zu den freien Werkzeugen",
  }),
  ja: clone(en, {
    disclaimer: "娯楽と自己省察のためのものです。これらの盤は予言ではなく、医療・法律・財務その他の専門的助言でもありません。",
    entertainment: "娯楽と自己省察のためであり、予言ではありません。",
    localOnly: "計算はこのブラウザ内だけで行われます。出生情報は送信されません。",
    sampleNote: "レイアウト確認用のサンプル盤を表示しています。ご自身の出生情報に置き換えてください。",
    calculate: "盤を出す", resetSample: "サンプル盤を表示",
    solar: "新暦", lunar: "旧暦", calendar: "暦", date: "生年月日", time: "出生時刻",
    leapMonth: "閏月", year: "年", month: "月", day: "日", gender: "性別", male: "男性", female: "女性",
    timeSlot: "出生時辰", invalid: "有効な日付・時刻・時辰を入力してください。",
    proEyebrow: "印刷パック", proTitle: "Pro 印刷レポート / 省察パック",
    proText: "宮ごとの問い、メモ頁、印刷レイアウトで静かに残せる版です。無料ツールは無料のままです。",
    proCta: "Pro 印刷パックを見る", exportMd: "Markdown を書き出す", print: "印刷 / PDF 保存", copied: "Markdown をダウンロードしました。",
    baziTitle: "八字四柱と毎日の暦注 · ShenTarot", baziH1: "八字と毎日の暦",
    baziLead: "生年月日と時刻から四柱・五行・十神・納音と、今日の旧暦の宜忌を表示します。自己省察の鏡として使ってください。",
    baziDescription: "ブラウザで使える無料の八字ツール。四柱、五行、十神、納音、十二支、毎日の宜忌。娯楽と自己省察のため。",
    baziCrumb: "八字と暦注", pillars: "四柱", yearPillar: "年柱", monthPillar: "月柱", dayPillar: "日柱", timePillar: "時柱",
    stem: "天干", branch: "地支", nayin: "納音", tenGods: "十神", hidden: "蔵干", elements: "五行",
    dayMaster: "日主", zodiac: "十二支", almanac: "今日の旧暦注",
    almanacLead: "今日の伝統的な宜忌です。行動の指示ではなく、省察のための文化的なメモです。",
    yi: "宜", ji: "忌", chong: "冲", sha: "煞", jieQi: "節気", pengZu: "彭祖百忌",
    wood: "木", fire: "火", earth: "土", metal: "金", water: "水",
    ziweiTitle: "紫微斗数十二宮盤 · ShenTarot", ziweiH1: "紫微斗数の命盤",
    ziweiLead: "生年月日・時辰・性別から十二宮を出します。主星と明るさは自己省察の手がかりです。",
    ziweiDescription: "無料の紫微斗数ツール。十二宮、主星、明るさ、Markdown 書き出し、印刷用シート。娯楽と自己省察のため。",
    ziweiCrumb: "紫微斗数", palaces: "十二宮", majorStars: "主星", minorStars: "輔星",
    brightness: "明るさ", bodyPalace: "身宮", soul: "命主", body: "身主", fiveClass: "五行局",
    emptyStars: "この宮に主星はありません", toolsGroup: "中国命理",
    baziTile: "八字と暦注", baziTileText: "四柱、五行、今日の宜忌メモ。",
    ziweiTile: "紫微斗数の命盤", ziweiTileText: "十二宮の盤、主星、省察の問い。",
    open: "開く", proPageTitle: "Pro 印刷レポートと省察パック · ShenTarot",
    proPageH1: "Pro 印刷レポート / 省察パック",
    proPageLead: "八字と紫微の盤を、自分のメモ欄つきで静かに印刷するための版です。",
    proPageBody: "無料ツールはすでにブラウザで計算し、簡易シートを印刷できます。Pro パックは予定している保存用の版です。このページでは決済しません。",
    proPageNote: "このページは価格を作らず、購入手続きも開きません。準備ができたら所有者が正式な案内をここに出します。",
    backTools: "無料ツールに戻る",
  }),
  fr: clone(en, {
    disclaimer: "Uniquement pour le divertissement et la réflexion personnelle. Ces thèmes ne sont pas des prédictions, ni un avis médical, juridique, financier ou professionnel.",
    entertainment: "Divertissement et réflexion personnelle, pas des prédictions.",
    localOnly: "Tout est calculé dans ce navigateur. Les données de naissance ne sont pas envoyées.",
    sampleNote: "Un thème d'exemple montre la mise en page. Remplacez-le par vos informations.",
    calculate: "Tracer le thème", resetSample: "Afficher le thème d'exemple",
    solar: "Date grégorienne", lunar: "Date lunaire", calendar: "Calendrier", date: "Date de naissance", time: "Heure de naissance",
    leapMonth: "Mois intercalaire", year: "Année", month: "Mois", day: "Jour", gender: "Genre", male: "Homme", female: "Femme",
    timeSlot: "Heure chinoise", invalid: "Indiquez une date, une heure et une plage valides.",
    proEyebrow: "Dossier imprimable", proTitle: "Rapport Pro imprimable / dossier de réflexion",
    proText: "Une copie plus calme pour le journal : questions par palais, page de notes et mise en page d'impression. Les outils gratuits restent gratuits.",
    proCta: "Voir le dossier imprimable Pro", exportMd: "Exporter en Markdown", print: "Imprimer / Enregistrer en PDF", copied: "Markdown téléchargé.",
    baziTitle: "BaZi, quatre piliers et almanach lunaire · ShenTarot", baziH1: "BaZi et l'almanach du jour",
    baziLead: "Indiquez date et heure de naissance pour voir les Quatre Piliers, les Cinq Éléments, les Dix Dieux et le Nayin, plus l'almanach lunaire du jour.",
    baziDescription: "Calculateur BaZi gratuit dans le navigateur, avec almanach lunaire. Divertissement et réflexion personnelle.",
    baziCrumb: "BaZi et almanach", pillars: "Quatre Piliers", yearPillar: "Pilier de l'année", monthPillar: "Pilier du mois", dayPillar: "Pilier du jour", timePillar: "Pilier de l'heure",
    stem: "Tronc céleste", branch: "Branche terrestre", nayin: "Nayin", tenGods: "Dix Dieux", hidden: "Tiges cachées", elements: "Cinq Éléments",
    dayMaster: "Maître du jour", zodiac: "Animal du zodiaque", almanac: "Almanach lunaire du jour",
    almanacLead: "Listes traditionnelles yi et ji du jour. Notes culturelles pour réfléchir, pas des consignes.",
    yi: "Yi (notes favorables)", ji: "Ji (notes de prudence)", chong: "Choc", sha: "Direction Sha", jieQi: "Terme solaire", pengZu: "Notes de Pengzu",
    wood: "Bois", fire: "Feu", earth: "Terre", metal: "Métal", water: "Eau",
    ziweiTitle: "Astrolabe Zi Wei Dou Shu à 12 palais · ShenTarot", ziweiH1: "Astrolabe Zi Wei Dou Shu",
    ziweiLead: "Composez un thème à 12 palais à partir de la date, de l'heure et du genre. Les étoiles majeures servent de pistes de réflexion.",
    ziweiDescription: "Thème Zi Wei Dou Shu gratuit : 12 palais, étoiles, export Markdown et feuille imprimable. Divertissement et réflexion personnelle.",
    ziweiCrumb: "Zi Wei Dou Shu", palaces: "Douze palais", majorStars: "Étoiles majeures", minorStars: "Étoiles d'appui",
    brightness: "Éclat", bodyPalace: "Palais du corps", soul: "Maître de vie", body: "Maître du corps", fiveClass: "Classe des cinq éléments",
    emptyStars: "Pas d'étoile majeure dans ce palais", toolsGroup: "Métaphysique chinoise",
    baziTile: "BaZi et almanach lunaire", baziTileText: "Quatre Piliers, Cinq Éléments et les notes yi et ji du jour.",
    ziweiTile: "Thème Zi Wei Dou Shu", ziweiTileText: "Astrolabe à 12 palais avec étoiles majeures et questions de réflexion.",
    open: "Ouvrir", proPageTitle: "Rapport Pro imprimable et dossier de réflexion · ShenTarot",
    proPageH1: "Rapport Pro imprimable / dossier de réflexion",
    proPageLead: "Une mise en page d'impression plus calme pour les thèmes BaZi et Zi Wei, avec de la place pour vos notes.",
    proPageBody: "Les outils gratuits calculent déjà dans le navigateur et peuvent imprimer une feuille simple. Le dossier Pro est la version souvenir prévue. Cette page n'encaisse rien.",
    proPageNote: "Cette page n'invente pas de prix et n'ouvre pas de paiement. Quand le dossier sera prêt, le propriétaire publiera l'offre réelle ici.",
    backTools: "Retour aux outils gratuits",
  }),
  ru: clone(en, {
    disclaimer: "Только для развлечения и саморефлексии. Эти карты не являются предсказаниями и не заменяют медицинскую, юридическую, финансовую или иную профессиональную консультацию.",
    entertainment: "Развлечение и саморефлексия, а не предсказания.",
    localOnly: "Всё считается в этом браузере. Данные рождения никуда не отправляются.",
    sampleNote: "Показана учебная карта, чтобы был виден макет. Замените её своими данными.",
    calculate: "Построить карту", resetSample: "Показать учебную карту",
    solar: "Григорианская дата", lunar: "Лунная дата", calendar: "Календарь", date: "Дата рождения", time: "Время рождения",
    leapMonth: "Високосный месяц", year: "Год", month: "Месяц", day: "День", gender: "Пол", male: "Мужской", female: "Женский",
    timeSlot: "Час рождения", invalid: "Укажите верные дату, время и час.",
    proEyebrow: "Печатный набор", proTitle: "Печатный отчёт Pro / набор для размышления",
    proText: "Более спокойная бумажная копия: вопросы по дворцам, страница заметок и макет печати. Бесплатные инструменты остаются бесплатными.",
    proCta: "Смотреть печатный набор Pro", exportMd: "Экспорт Markdown", print: "Печать / сохранить PDF", copied: "Markdown скачан.",
    baziTitle: "Бацзы, четыре столпа и лунный альманах · ShenTarot", baziH1: "Бацзы и альманах дня",
    baziLead: "Введите дату и время рождения, чтобы увидеть четыре столпа, пять элементов, десять богов и на-инь, а также сегодняшний лунный альманах.",
    baziDescription: "Бесплатный калькулятор бацзы в браузере с лунным альманахом. Развлечение и саморефлексия.",
    baziCrumb: "Бацзы и альманах", pillars: "Четыре столпа", yearPillar: "Столп года", monthPillar: "Столп месяца", dayPillar: "Столп дня", timePillar: "Столп часа",
    stem: "Небесный ствол", branch: "Земная ветвь", nayin: "На-инь", tenGods: "Десять богов", hidden: "Скрытые стволы", elements: "Пять элементов",
    dayMaster: "Хозяин дня", zodiac: "Знак зодиака", almanac: "Сегодняшний лунный альманах",
    almanacLead: "Традиционные списки и и цзи на сегодня. Это культурные заметки для размышления, а не указания.",
    yi: "И (благоприятные заметки)", ji: "Цзи (заметки осторожности)", chong: "Столкновение", sha: "Направление ша", jieQi: "Солнечный срок", pengZu: "Заметки Пэнцзу",
    wood: "Дерево", fire: "Огонь", earth: "Земля", metal: "Металл", water: "Вода",
    ziweiTitle: "Цзы вэй доу шу, 12 дворцов · ShenTarot", ziweiH1: "Астролябия Цзы вэй доу шу",
    ziweiLead: "Постройте карту из 12 дворцов по дате, часу и полу. Главные звёзды служат поводом для саморефлексии.",
    ziweiDescription: "Бесплатная карта Цзы вэй доу шу: 12 дворцов, звёзды, экспорт Markdown и печатный лист. Развлечение и саморефлексия.",
    ziweiCrumb: "Цзы вэй доу шу", palaces: "Двенадцать дворцов", majorStars: "Главные звёзды", minorStars: "Вспомогательные звёзды",
    brightness: "Яркость", bodyPalace: "Дворец тела", soul: "Хозяин жизни", body: "Хозяин тела", fiveClass: "Класс пяти элементов",
    emptyStars: "В этом дворце нет главной звезды", toolsGroup: "Китайская метафизика",
    baziTile: "Бацзы и лунный альманах", baziTileText: "Четыре столпа, пять элементов и сегодняшние заметки и и цзи.",
    ziweiTile: "Карта Цзы вэй доу шу", ziweiTileText: "Астролябия из 12 дворцов с главными звёздами и вопросами для размышления.",
    open: "Открыть", proPageTitle: "Печатный отчёт Pro и набор для размышления · ShenTarot",
    proPageH1: "Печатный отчёт Pro / набор для размышления",
    proPageLead: "Более спокойный печатный макет для карт бацзы и цзы вэй с местом для своих заметок.",
    proPageBody: "Бесплатные инструменты уже считают в браузере и могут напечатать простой лист. Набор Pro — запланированная памятная версия. Эта страница не принимает оплату.",
    proPageNote: "Эта страница не выдумывает цену и не открывает оплату. Когда набор будет готов, владелец опубликует настоящее предложение здесь.",
    backTools: "Назад к бесплатным инструментам",
  }),
};

export const metaCopy = (locale: Locale): MetaCopy => copy[locale] ?? en;

export const STEM_LABEL: Record<string, { en: string; zh: string; element: string }> = {
  甲: { en: "Jia", zh: "甲", element: "wood" }, 乙: { en: "Yi", zh: "乙", element: "wood" },
  丙: { en: "Bing", zh: "丙", element: "fire" }, 丁: { en: "Ding", zh: "丁", element: "fire" },
  戊: { en: "Wu", zh: "戊", element: "earth" }, 己: { en: "Ji", zh: "己", element: "earth" },
  庚: { en: "Geng", zh: "庚", element: "metal" }, 辛: { en: "Xin", zh: "辛", element: "metal" },
  壬: { en: "Ren", zh: "壬", element: "water" }, 癸: { en: "Gui", zh: "癸", element: "water" },
};

export const BRANCH_LABEL: Record<string, { en: string; zh: string; animal: string }> = {
  子: { en: "Zi", zh: "子", animal: "Rat" }, 丑: { en: "Chou", zh: "丑", animal: "Ox" },
  寅: { en: "Yin", zh: "寅", animal: "Tiger" }, 卯: { en: "Mao", zh: "卯", animal: "Rabbit" },
  辰: { en: "Chen", zh: "辰", animal: "Dragon" }, 巳: { en: "Si", zh: "巳", animal: "Snake" },
  午: { en: "Wu", zh: "午", animal: "Horse" }, 未: { en: "Wei", zh: "未", animal: "Goat" },
  申: { en: "Shen", zh: "申", animal: "Monkey" }, 酉: { en: "You", zh: "酉", animal: "Rooster" },
  戌: { en: "Xu", zh: "戌", animal: "Dog" }, 亥: { en: "Hai", zh: "亥", animal: "Pig" },
};

export const TEN_GOD_EN: Record<string, string> = {
  比肩: "Friend", 劫财: "Rob Wealth", 食神: "Eating God", 伤官: "Hurting Officer",
  偏财: "Indirect Wealth", 正财: "Direct Wealth", 七杀: "Seven Killings", 正官: "Direct Officer",
  偏印: "Indirect Resource", 正印: "Direct Resource", 日主: "Day master",
};

export const ZODIAC_EN: Record<string, string> = {
  鼠: "Rat", 牛: "Ox", 虎: "Tiger", 兔: "Rabbit", 龙: "Dragon", 蛇: "Snake",
  马: "Horse", 羊: "Goat", 猴: "Monkey", 鸡: "Rooster", 狗: "Dog", 猪: "Pig",
};

export const PALACE_LABEL: Record<string, { en: string; zh: string }> = {
  soul: { en: "Life Palace", zh: "命宫" }, 命宫: { en: "Life Palace", zh: "命宫" },
  siblings: { en: "Siblings", zh: "兄弟" }, 兄弟: { en: "Siblings", zh: "兄弟" },
  spouse: { en: "Spouse", zh: "夫妻" }, 夫妻: { en: "Spouse", zh: "夫妻" },
  children: { en: "Children", zh: "子女" }, 子女: { en: "Children", zh: "子女" },
  wealth: { en: "Wealth", zh: "财帛" }, 财帛: { en: "Wealth", zh: "财帛" },
  health: { en: "Health", zh: "疾厄" }, 疾厄: { en: "Health", zh: "疾厄" },
  surface: { en: "Travel", zh: "迁移" }, 迁移: { en: "Travel", zh: "迁移" },
  friends: { en: "Friends", zh: "仆役" }, 仆役: { en: "Friends", zh: "仆役" },
  career: { en: "Career", zh: "官禄" }, 官禄: { en: "Career", zh: "官禄" },
  property: { en: "Property", zh: "田宅" }, 田宅: { en: "Property", zh: "田宅" },
  spirit: { en: "Fortune", zh: "福德" }, 福德: { en: "Fortune", zh: "福德" },
  parents: { en: "Parents", zh: "父母" }, 父母: { en: "Parents", zh: "父母" },
};

export const STAR_LABEL: Record<string, { en: string; zh: string }> = {
  emperor: { en: "Zi Wei", zh: "紫微" }, 紫微: { en: "Zi Wei", zh: "紫微" },
  advisor: { en: "Tian Ji", zh: "天机" }, 天机: { en: "Tian Ji", zh: "天机" },
  sun: { en: "Tai Yang", zh: "太阳" }, 太阳: { en: "Tai Yang", zh: "太阳" },
  warrior: { en: "Wu Qu", zh: "武曲" }, 武曲: { en: "Wu Qu", zh: "武曲" },
  fortunate: { en: "Tian Tong", zh: "天同" }, 天同: { en: "Tian Tong", zh: "天同" },
  judge: { en: "Lian Zhen", zh: "廉贞" }, 廉贞: { en: "Lian Zhen", zh: "廉贞" },
  empress: { en: "Tian Fu", zh: "天府" }, 天府: { en: "Tian Fu", zh: "天府" },
  moon: { en: "Tai Yin", zh: "太阴" }, 太阴: { en: "Tai Yin", zh: "太阴" },
  wolf: { en: "Tan Lang", zh: "贪狼" }, 贪狼: { en: "Tan Lang", zh: "贪狼" },
  advocator: { en: "Ju Men", zh: "巨门" }, 巨门: { en: "Ju Men", zh: "巨门" },
  minister: { en: "Tian Xiang", zh: "天相" }, 天相: { en: "Tian Xiang", zh: "天相" },
  sage: { en: "Tian Liang", zh: "天梁" }, 天梁: { en: "Tian Liang", zh: "天梁" },
  marshal: { en: "Qi Sha", zh: "七杀" }, 七杀: { en: "Qi Sha", zh: "七杀" },
  rebel: { en: "Po Jun", zh: "破军" }, 破军: { en: "Po Jun", zh: "破军" },
};

export const BRIGHTNESS_LABEL: Record<string, { en: string; zh: string }> = {
  "[+3]": { en: "Temple", zh: "庙" }, 庙: { en: "Temple", zh: "庙" },
  "[+2]": { en: "Prosperous", zh: "旺" }, 旺: { en: "Prosperous", zh: "旺" },
  "[+1]": { en: "Advantage", zh: "得" }, 得: { en: "Advantage", zh: "得" },
  "[0]": { en: "Benefit", zh: "利" }, 利: { en: "Benefit", zh: "利" },
  "[-1]": { en: "Average", zh: "平" }, 平: { en: "Average", zh: "平" },
  "[-2]": { en: "Weak", zh: "不" }, 不: { en: "Weak", zh: "不" },
  "[-3]": { en: "Fallen", zh: "陷" }, 陷: { en: "Fallen", zh: "陷" },
};

export const PALACE_PROMPTS: Record<string, { en: string; zh: string }> = {
  soul: { en: "What quality do you want to practise in how you meet the day?", zh: "今天你想练习哪一种面对日子的态度？" },
  命宫: { en: "What quality do you want to practise in how you meet the day?", zh: "今天你想练习哪一种面对日子的态度？" },
  siblings: { en: "Where could a peer relationship use more honesty or ease?", zh: "哪一段同伴关系需要更多坦诚或轻松？" },
  兄弟: { en: "Where could a peer relationship use more honesty or ease?", zh: "哪一段同伴关系需要更多坦诚或轻松？" },
  spouse: { en: "What kind of partnership feels nourishing rather than performative?", zh: "什么样的相处让你感到被滋养，而不是在表演？" },
  夫妻: { en: "What kind of partnership feels nourishing rather than performative?", zh: "什么样的相处让你感到被滋养，而不是在表演？" },
  children: { en: "What are you creating, mentoring or hoping to grow?", zh: "你正在创造、带领或希望慢慢养成的是什么？" },
  子女: { en: "What are you creating, mentoring or hoping to grow?", zh: "你正在创造、带领或希望慢慢养成的是什么？" },
  wealth: { en: "Which resource — time, skill or money — deserves a clearer boundary?", zh: "时间、技能或金钱里，哪一项需要更清楚的边界？" },
  财帛: { en: "Which resource — time, skill or money — deserves a clearer boundary?", zh: "时间、技能或金钱里，哪一项需要更清楚的边界？" },
  health: { en: "What small rhythm would help your body feel more accompanied?", zh: "哪一个小节奏能让身体觉得被好好陪伴？" },
  疾厄: { en: "What small rhythm would help your body feel more accompanied?", zh: "哪一个小节奏能让身体觉得被好好陪伴？" },
  surface: { en: "Where are you being asked to move, travel or change rooms?", zh: "生活里哪一处正在请你移动、出行或换一个空间？" },
  迁移: { en: "Where are you being asked to move, travel or change rooms?", zh: "生活里哪一处正在请你移动、出行或换一个空间？" },
  friends: { en: "Which community asks for your presence without asking you to disappear?", zh: "哪一个群体需要你在场，却不必让你消失自己？" },
  仆役: { en: "Which community asks for your presence without asking you to disappear?", zh: "哪一个群体需要你在场，却不必让你消失自己？" },
  career: { en: "What work feels meaningful even when nobody is scoring it?", zh: "即使没人打分，哪一件工作仍让你觉得有意义？" },
  官禄: { en: "What work feels meaningful even when nobody is scoring it?", zh: "即使没人打分，哪一件工作仍让你觉得有意义？" },
  property: { en: "What would make your home feel more like a place you can rest?", zh: "怎样能让住处更像一个可以真正休息的地方？" },
  田宅: { en: "What would make your home feel more like a place you can rest?", zh: "怎样能让住处更像一个可以真正休息的地方？" },
  spirit: { en: "What restores your inner weather when the week gets loud?", zh: "一周变得嘈杂时，什么能让你心里的天气重新安静？" },
  福德: { en: "What restores your inner weather when the week gets loud?", zh: "一周变得嘈杂时，什么能让你心里的天气重新安静？" },
  parents: { en: "Which inherited story are you ready to keep, and which can you set down?", zh: "哪一段承接下来的故事你愿意留下，哪一段可以放下？" },
  父母: { en: "Which inherited story are you ready to keep, and which can you set down?", zh: "哪一段承接下来的故事你愿意留下，哪一段可以放下？" },
};

export const TIME_SLOT_LABELS = {
  en: ["Early Zi 00:00–01:00", "Chou 01:00–03:00", "Yin 03:00–05:00", "Mao 05:00–07:00", "Chen 07:00–09:00", "Si 09:00–11:00", "Wu 11:00–13:00", "Wei 13:00–15:00", "Shen 15:00–17:00", "You 17:00–19:00", "Xu 19:00–21:00", "Hai 21:00–23:00", "Late Zi 23:00–00:00"],
  zh: ["早子时 00:00–01:00", "丑时 01:00–03:00", "寅时 03:00–05:00", "卯时 05:00–07:00", "辰时 07:00–09:00", "巳时 09:00–11:00", "午时 11:00–13:00", "未时 13:00–15:00", "申时 15:00–17:00", "酉时 17:00–19:00", "戌时 19:00–21:00", "亥时 21:00–23:00", "晚子时 23:00–00:00"],
};

export const ALMANAC_EN: Record<string, string> = {
  纳采: "Propose marriage", 订盟: "Make a pledge", 祭祀: "Offer rites", 祈福: "Pray for blessing",
  求嗣: "Pray for children", 开光: "Consecrate", 出行: "Travel", 解除: "Clear away",
  拆卸: "Dismantle", 修造: "Repair or build", 动土: "Break ground", 安床: "Set a bed",
  栽种: "Plant", 纳畜: "Bring in livestock", 入宅: "Move house", 移徙: "Relocate",
  开市: "Open a market", 交易: "Trade", 立券: "Sign a contract", 挂匾: "Hang a plaque",
  纳财: "Receive wealth", 开仓: "Open a granary", 出货财: "Ship goods", 安葬: "Burial",
  启钻: "Open a grave", 修坟: "Repair a grave", 立碑: "Set a stone", 谢土: "Thank the earth",
  沐浴: "Bathe", 理发: "Cut hair", 整手足甲: "Trim nails", 扫舍: "Sweep the house",
  入学: "Begin study", 赴任: "Take up a post", 见贵: "Meet a patron", 求医: "Seek treatment",
  治病: "Treat illness", 嫁娶: "Wedding", 进人口: "Add household members", 出火: "Move the hearth",
  入殓: "Place in coffin", 移柩: "Move a coffin", 破土: "Break earth for burial", 安香: "Install incense",
  经络: "Spin or weave", 酝酿: "Brew", 捕捉: "Hunt or catch", 畋猎: "Hunt",
  取渔: "Fish", 结网: "Make nets", 牧养: "Herd", 教牛马: "Train animals",
  会亲友: "Meet friends", 求财: "Seek wealth", 开渠: "Open a channel", 穿井: "Dig a well",
  造仓: "Build a granary", 塞穴: "Seal holes", 平治道涂: "Level a road", 修饰垣墙: "Repair walls",
  伐木: "Fell timber", 作灶: "Build a stove", 造庙: "Build a shrine", 造桥: "Build a bridge",
  开厕: "Build a privy", 造屋: "Build a house", 合脊: "Set a roof ridge", 开柱眼: "Cut pillar holes",
  穿屏扇: "Make screens", 盖屋: "Roof a house", 塑绘: "Sculpt or paint", 斋醮: "Hold a rite",
  酬神: "Thank the gods", 造车器: "Make a cart", 雕刻: "Carve", 起基: "Lay a foundation",
  定磉: "Set foundation stones", 竖柱: "Raise pillars", 上梁: "Raise a beam", 开井开池: "Open a well or pond",
  作陂: "Build a dam", 补垣: "Patch a wall",
  破屋坏垣: "Pull down a wall", 坏垣: "Break a wall", 开生坟: "Prepare a grave", 合寿木: "Prepare a coffin",
  除服: "End mourning", 成服: "Begin mourning",
};
