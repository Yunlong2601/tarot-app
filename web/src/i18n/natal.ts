import type { Locale } from "./index";

export interface NatalCopy {
  disclaimer: string;
  entertainment: string;
  localOnly: string;
  sampleNote: string;
  natalTitle: string;
  natalH1: string;
  natalLead: string;
  natalDescription: string;
  natalCrumb: string;
  natalTile: string;
  natalTileText: string;
  tabNatal: string;
  tabSynastry: string;
  birthDate: string;
  birthTime: string;
  city: string;
  customCity: string;
  latitude: string;
  longitude: string;
  timezoneNote: string;
  zodiac: string;
  tropical: string;
  sidereal: string;
  calculate: string;
  resetSample: string;
  invalid: string;
  big3: string;
  sun: string;
  moon: string;
  rising: string;
  planets: string;
  houses: string;
  aspects: string;
  prompts: string;
  body: string;
  sign: string;
  degree: string;
  house: string;
  retrograde: string;
  print: string;
  exportMd: string;
  personA: string;
  personB: string;
  synastryLead: string;
  keyAspects: string;
  noKeyAspects: string;
  timezone: string;
  wheelTitle: string;
  synastryWheel: string;
}

const en: NatalCopy = {
  disclaimer: "For entertainment and self-reflection only. This chart is not a prediction, and it is not medical, legal, financial or other professional advice.",
  entertainment: "Entertainment and self-reflection, not predictions.",
  localOnly: "Everything is calculated in this browser. Birth details are not uploaded.",
  sampleNote: "A sample chart is shown so you can see the layout. Replace it with your own birth details.",
  natalTitle: "Western natal chart and synastry · ShenTarot",
  natalH1: "Natal chart and synastry",
  natalLead: "Enter a birth date, time and place to draw a Western natal wheel, then optionally compare two charts. Use the placements as prompts for reflection.",
  natalDescription: "Free browser natal chart: Sun, Moon, Rising, planets, houses, aspects, synastry, Markdown export and a printable sheet. For entertainment and self-reflection.",
  natalCrumb: "Natal chart",
  natalTile: "Natal chart and synastry",
  natalTileText: "A Western birth wheel with Big 3, houses, aspects and an optional two-chart comparison.",
  tabNatal: "Natal chart",
  tabSynastry: "Compare two charts (Synastry)",
  birthDate: "Birth date",
  birthTime: "Birth time",
  city: "City or place",
  customCity: "Custom coordinates",
  latitude: "Latitude",
  longitude: "Longitude",
  timezoneNote: "The timezone is looked up from the coordinates, including historical daylight saving.",
  zodiac: "Zodiac",
  tropical: "Tropical",
  sidereal: "Sidereal",
  calculate: "Draw the chart",
  resetSample: "Show sample chart",
  invalid: "Please enter a valid date, time, latitude and longitude.",
  big3: "Big 3",
  sun: "Sun",
  moon: "Moon",
  rising: "Rising",
  planets: "Planetary placements",
  houses: "House cusps",
  aspects: "Major aspects",
  prompts: "Self-reflection prompts",
  body: "Body",
  sign: "Sign",
  degree: "Degree",
  house: "House",
  retrograde: "Retrograde",
  print: "Print / Save PDF",
  exportMd: "Export Markdown",
  personA: "Person A",
  personB: "Person B",
  synastryLead: "Compare Sun, Moon, Venus and Mars contacts between two charts. There is no score: the aspects are conversation prompts.",
  keyAspects: "Key Sun, Moon, Venus and Mars aspects",
  noKeyAspects: "No major Sun, Moon, Venus or Mars contacts within the usual orbs.",
  timezone: "Timezone",
  wheelTitle: "Natal wheel",
  synastryWheel: "Synastry overlay",
};

const zhHans: NatalCopy = {
  disclaimer: "仅供娱乐和自我反思。这张星盘不是预测，也不能代替医疗、法律、财务或其他专业建议。",
  entertainment: "仅供娱乐和自我反思，并非预测。",
  localOnly: "全部在此浏览器中计算。出生资料不会上传。",
  sampleNote: "页面先显示一张示例盘，方便查看版式。你可以改成自己的出生资料。",
  natalTitle: "西洋本命盘与合盘 · ShenTarot",
  natalH1: "本命盘与合盘",
  natalLead: "输入出生日期、时间和地点，排出西洋本命盘，也可以对照两张盘。把落点当作自我反思的提示。",
  natalDescription: "免费浏览器本命盘：太阳、月亮、上升、行星、宫位、相位、合盘、Markdown 导出与打印页。仅供娱乐和自我反思。",
  natalCrumb: "本命盘",
  natalTile: "本命盘与合盘",
  natalTileText: "西洋出生星盘，含三大重点、宫位、相位，以及可选的双盘对照。",
  tabNatal: "本命盘",
  tabSynastry: "对照两张盘（合盘）",
  birthDate: "出生日期",
  birthTime: "出生时间",
  city: "城市或地点",
  customCity: "自定义坐标",
  latitude: "纬度",
  longitude: "经度",
  timezoneNote: "时区由经纬度推算，并计入历史夏令时。",
  zodiac: "黄道",
  tropical: "回归黄道",
  sidereal: "恒星黄道",
  calculate: "排出星盘",
  resetSample: "显示示例盘",
  invalid: "请填写有效的日期、时间、纬度和经度。",
  big3: "三大重点",
  sun: "太阳",
  moon: "月亮",
  rising: "上升",
  planets: "行星落点",
  houses: "宫头",
  aspects: "主要相位",
  prompts: "自我反思提问",
  body: "星体",
  sign: "星座",
  degree: "度数",
  house: "宫位",
  retrograde: "逆行",
  print: "打印 / 保存 PDF",
  exportMd: "导出 Markdown",
  personA: "甲方",
  personB: "乙方",
  synastryLead: "对照两张盘里太阳、月亮、金星和火星的相位。这里没有分数，相位只作为对话提示。",
  keyAspects: "太阳、月亮、金星、火星的主要相位",
  noKeyAspects: "在常用容许度内，没有太阳、月亮、金星或火星的主要相位。",
  timezone: "时区",
  wheelTitle: "本命星盘",
  synastryWheel: "合盘叠图",
};

function clone(base: NatalCopy, over: Partial<NatalCopy>): NatalCopy {
  return { ...base, ...over };
}

const copy: Record<Locale, NatalCopy> = {
  en,
  "zh-hans": zhHans,
  "zh-hant": clone(zhHans, {
    disclaimer: "僅供娛樂和自我反思。這張星盤不是預測，也不能代替醫療、法律、財務或其他專業建議。",
    entertainment: "僅供娛樂和自我反思，並非預測。",
    localOnly: "全部在此瀏覽器中計算。出生資料不會上傳。",
    sampleNote: "頁面先顯示一張示例盤，方便查看版式。你可以改成自己的出生資料。",
    natalTitle: "西洋本命盤與合盤 · ShenTarot",
    natalH1: "本命盤與合盤",
    natalLead: "輸入出生日期、時間和地點，排出西洋本命盤，也可以對照兩張盤。把落點當作自我反思的提示。",
    natalDescription: "免費瀏覽器本命盤：太陽、月亮、上升、行星、宮位、相位、合盤、Markdown 匯出與列印頁。僅供娛樂和自我反思。",
    natalCrumb: "本命盤",
    natalTile: "本命盤與合盤",
    natalTileText: "西洋出生星盤，含三大重點、宮位、相位，以及可選的雙盤對照。",
    tabSynastry: "對照兩張盤（合盤）",
    customCity: "自訂座標",
    timezoneNote: "時區由經緯度推算，並計入歷史夏令時。",
    tropical: "回歸黃道",
    sidereal: "恆星黃道",
    calculate: "排出星盤",
    resetSample: "顯示示例盤",
    invalid: "請填寫有效的日期、時間、緯度和經度。",
    big3: "三大重點",
    rising: "上升",
    planets: "行星落點",
    houses: "宮頭",
    aspects: "主要相位",
    prompts: "自我反思提問",
    retrograde: "逆行",
    print: "列印 / 儲存 PDF",
    exportMd: "匯出 Markdown",
    synastryLead: "對照兩張盤裡太陽、月亮、金星和火星的相位。這裡沒有分數，相位只作為對話提示。",
    keyAspects: "太陽、月亮、金星、火星的主要相位",
    noKeyAspects: "在常用容許度內，沒有太陽、月亮、金星或火星的主要相位。",
    synastryWheel: "合盤疊圖",
  }),
  es: clone(en, {
    disclaimer: "Solo para entretenimiento y autorreflexión. Esta carta no es una predicción ni un consejo médico, legal, financiero u otro consejo profesional.",
    entertainment: "Entretenimiento y autorreflexión, no predicciones.",
    localOnly: "Todo se calcula en este navegador. Los datos de nacimiento no se suben.",
    sampleNote: "Se muestra una carta de ejemplo. Sustitúyela por tus propios datos.",
    natalTitle: "Carta natal occidental y sinastría · ShenTarot",
    natalH1: "Carta natal y sinastría",
    natalLead: "Introduce fecha, hora y lugar de nacimiento para dibujar una rueda natal y, si quieres, comparar dos cartas.",
    natalDescription: "Carta natal gratuita en el navegador: Sol, Luna, Ascendente, planetas, casas, aspectos y sinastría. Entretenimiento y autorreflexión.",
    natalCrumb: "Carta natal",
    natalTile: "Carta natal y sinastría",
    natalTileText: "Rueda natal occidental con los tres puntos clave, casas, aspectos y comparación opcional.",
    tabNatal: "Carta natal",
    tabSynastry: "Comparar dos cartas (Sinastría)",
    birthDate: "Fecha de nacimiento",
    birthTime: "Hora de nacimiento",
    city: "Ciudad o lugar",
    customCity: "Coordenadas propias",
    latitude: "Latitud",
    longitude: "Longitud",
    timezoneNote: "La zona horaria se obtiene de las coordenadas, incluido el horario de verano histórico.",
    zodiac: "Zodiaco",
    tropical: "Tropical",
    sidereal: "Sidéreo",
    calculate: "Dibujar la carta",
    resetSample: "Mostrar carta de ejemplo",
    invalid: "Introduce una fecha, hora, latitud y longitud válidas.",
    big3: "Los tres puntos clave",
    sun: "Sol",
    moon: "Luna",
    rising: "Ascendente",
    planets: "Posiciones planetarias",
    houses: "Cúspides de casas",
    aspects: "Aspectos mayores",
    prompts: "Preguntas de reflexión",
    body: "Cuerpo",
    sign: "Signo",
    degree: "Grado",
    house: "Casa",
    retrograde: "Retrógrado",
    print: "Imprimir / Guardar PDF",
    exportMd: "Exportar Markdown",
    personA: "Persona A",
    personB: "Persona B",
    synastryLead: "Compara contactos de Sol, Luna, Venus y Marte entre dos cartas. No hay puntuación.",
    keyAspects: "Aspectos clave de Sol, Luna, Venus y Marte",
    noKeyAspects: "No hay contactos mayores de Sol, Luna, Venus o Marte dentro de los orbes habituales.",
    timezone: "Zona horaria",
    wheelTitle: "Rueda natal",
    synastryWheel: "Superposición de sinastría",
  }),
  de: clone(en, {
    disclaimer: "Nur zur Unterhaltung und Selbstreflexion. Dieses Horoskop ist keine Vorhersage und keine medizinische, rechtliche, finanzielle oder sonstige Fachberatung.",
    entertainment: "Unterhaltung und Selbstreflexion, keine Vorhersagen.",
    localOnly: "Alles wird in diesem Browser berechnet. Geburtsdaten werden nicht hochgeladen.",
    sampleNote: "Ein Beispielhoroskop zeigt das Layout. Ersetze es durch deine eigenen Angaben.",
    natalTitle: "Westliches Geburtshoroskop und Synastrie · ShenTarot",
    natalH1: "Geburtshoroskop und Synastrie",
    natalLead: "Geburtsdatum, Uhrzeit und Ort eingeben, um ein westliches Radix zu zeichnen und optional zwei Horoskope zu vergleichen.",
    natalDescription: "Kostenloses Geburtshoroskop im Browser: Sonne, Mond, Aszendent, Planeten, Häuser, Aspekte und Synastrie. Unterhaltung und Selbstreflexion.",
    natalCrumb: "Geburtshoroskop",
    natalTile: "Geburtshoroskop und Synastrie",
    natalTileText: "Westliches Geburtsrad mit den drei Hauptpunkten, Häusern, Aspekten und optionalem Vergleich.",
    tabNatal: "Geburtshoroskop",
    tabSynastry: "Zwei Horoskope vergleichen (Synastrie)",
    birthDate: "Geburtsdatum",
    birthTime: "Geburtszeit",
    city: "Stadt oder Ort",
    customCity: "Eigene Koordinaten",
    latitude: "Breite",
    longitude: "Länge",
    timezoneNote: "Die Zeitzone wird aus den Koordinaten ermittelt, inklusive historischer Sommerzeit.",
    zodiac: "Tierkreis",
    tropical: "Tropisch",
    sidereal: "Siderisch",
    calculate: "Horoskop zeichnen",
    resetSample: "Beispielhoroskop zeigen",
    invalid: "Bitte gültiges Datum, Uhrzeit, Breite und Länge eingeben.",
    big3: "Die drei Hauptpunkte",
    sun: "Sonne",
    moon: "Mond",
    rising: "Aszendent",
    planets: "Planetenstände",
    houses: "Häuserspitzen",
    aspects: "Hauptaspekte",
    prompts: "Fragen zur Selbstreflexion",
    body: "Körper",
    sign: "Zeichen",
    degree: "Grad",
    house: "Haus",
    retrograde: "Rückläufig",
    print: "Drucken / PDF speichern",
    exportMd: "Markdown exportieren",
    personA: "Person A",
    personB: "Person B",
    synastryLead: "Vergleiche Sonne-, Mond-, Venus- und Mars-Kontakte zweier Horoskope. Es gibt keine Punktzahl.",
    keyAspects: "Wichtige Sonne-, Mond-, Venus- und Mars-Aspekte",
    noKeyAspects: "Keine Hauptkontakte von Sonne, Mond, Venus oder Mars innerhalb der üblichen Orben.",
    timezone: "Zeitzone",
    wheelTitle: "Geburtshoroskop-Rad",
    synastryWheel: "Synastrie-Überlagerung",
  }),
  ja: clone(en, {
    disclaimer: "娯楽と自己省察のためだけに使ってください。このチャートは予測ではなく、医療・法律・財務などの専門的助言でもありません。",
    entertainment: "娯楽と自己省察のためであり、予測ではありません。",
    localOnly: "計算はこのブラウザ内で行われます。出生データは送信されません。",
    sampleNote: "レイアウト確認用のサンプルを表示しています。ご自身の出生データに置き換えてください。",
    natalTitle: "西洋式ネイタルチャートとシナストリー · ShenTarot",
    natalH1: "ネイタルチャートとシナストリー",
    natalLead: "生年月日・時刻・出生地から西洋式のホロスコープを描き、必要なら二つのチャートを比べます。",
    natalDescription: "ブラウザで使える無料のネイタルチャート。太陽・月・上昇宮、惑星、ハウス、アスペクト、シナストリー。娯楽と自己省察のため。",
    natalCrumb: "ネイタルチャート",
    natalTile: "ネイタルチャートとシナストリー",
    natalTileText: "ビッグスリー、ハウス、アスペクト、任意の二つのチャート比較。",
    tabNatal: "ネイタルチャート",
    tabSynastry: "二つのチャートを比べる（シナストリー）",
    birthDate: "生年月日",
    birthTime: "出生時刻",
    city: "都市または地点",
    customCity: "座標を直接入力",
    latitude: "緯度",
    longitude: "経度",
    timezoneNote: "タイムゾーンは座標から求め、過去の夏時間も考慮します。",
    zodiac: "黄道",
    tropical: "トロピカル",
    sidereal: "サイデリアル",
    calculate: "チャートを描く",
    resetSample: "サンプルを表示",
    invalid: "有効な日付、時刻、緯度、経度を入力してください。",
    big3: "ビッグスリー",
    sun: "太陽",
    moon: "月",
    rising: "上昇宮",
    planets: "惑星の位置",
    houses: "ハウスカスプ",
    aspects: "主要アスペクト",
    prompts: "自己省察の問い",
    body: "天体",
    sign: "サイン",
    degree: "度数",
    house: "ハウス",
    retrograde: "逆行",
    print: "印刷 / PDF保存",
    exportMd: "Markdownを書き出す",
    personA: "Aさん",
    personB: "Bさん",
    synastryLead: "二つのチャートの太陽・月・金星・火星の関係を比べます。点数は付けません。",
    keyAspects: "太陽・月・金星・火星の主なアスペクト",
    noKeyAspects: "通常のオーブ内に、太陽・月・金星・火星の主要アスペクトはありません。",
    timezone: "タイムゾーン",
    wheelTitle: "ネイタルホイール",
    synastryWheel: "シナストリー重ね図",
  }),
  fr: clone(en, {
    disclaimer: "Uniquement pour le divertissement et la réflexion personnelle. Ce thème n'est pas une prédiction, ni un avis médical, juridique, financier ou professionnel.",
    entertainment: "Divertissement et réflexion personnelle, pas des prédictions.",
    localOnly: "Tout est calculé dans ce navigateur. Les données de naissance ne sont pas envoyées.",
    sampleNote: "Un thème d'exemple montre la mise en page. Remplacez-le par vos propres données.",
    natalTitle: "Thème natal occidental et synastrie · ShenTarot",
    natalH1: "Thème natal et synastrie",
    natalLead: "Indiquez date, heure et lieu de naissance pour dessiner une roue natale, puis comparez deux thèmes si vous le souhaitez.",
    natalDescription: "Thème natal gratuit dans le navigateur : Soleil, Lune, Ascendant, planètes, maisons, aspects et synastrie. Divertissement et réflexion personnelle.",
    natalCrumb: "Thème natal",
    natalTile: "Thème natal et synastrie",
    natalTileText: "Roue natale occidentale avec les trois points clés, maisons, aspects et comparaison facultative.",
    tabNatal: "Thème natal",
    tabSynastry: "Comparer deux thèmes (Synastrie)",
    birthDate: "Date de naissance",
    birthTime: "Heure de naissance",
    city: "Ville ou lieu",
    customCity: "Coordonnées libres",
    latitude: "Latitude",
    longitude: "Longitude",
    timezoneNote: "Le fuseau horaire est déduit des coordonnées, y compris l'heure d'été historique.",
    zodiac: "Zodiaque",
    tropical: "Tropical",
    sidereal: "Sidéral",
    calculate: "Dessiner le thème",
    resetSample: "Afficher le thème d'exemple",
    invalid: "Indiquez une date, une heure, une latitude et une longitude valides.",
    big3: "Les trois points clés",
    sun: "Soleil",
    moon: "Lune",
    rising: "Ascendant",
    planets: "Positions planétaires",
    houses: "Cuspides des maisons",
    aspects: "Aspects majeurs",
    prompts: "Questions de réflexion",
    body: "Corps",
    sign: "Signe",
    degree: "Degré",
    house: "Maison",
    retrograde: "Rétrograde",
    print: "Imprimer / Enregistrer en PDF",
    exportMd: "Exporter en Markdown",
    personA: "Personne A",
    personB: "Personne B",
    synastryLead: "Comparez les contacts Soleil, Lune, Vénus et Mars entre deux thèmes. Il n'y a pas de score.",
    keyAspects: "Aspects clés Soleil, Lune, Vénus et Mars",
    noKeyAspects: "Aucun contact majeur Soleil, Lune, Vénus ou Mars dans les orbes habituels.",
    timezone: "Fuseau horaire",
    wheelTitle: "Roue natale",
    synastryWheel: "Superposition de synastrie",
  }),
  ru: clone(en, {
    disclaimer: "Только для развлечения и саморефлексии. Эта карта не является предсказанием и не заменяет медицинскую, юридическую, финансовую или иную профессиональную консультацию.",
    entertainment: "Развлечение и саморефлексия, а не предсказания.",
    localOnly: "Все считается в этом браузере. Данные рождения не загружаются.",
    sampleNote: "Показана примерная карта, чтобы увидеть макет. Замените ее своими данными рождения.",
    natalTitle: "Западная натальная карта и синастрия · ShenTarot",
    natalH1: "Натальная карта и синастрия",
    natalLead: "Введите дату, время и место рождения, чтобы построить западную натальную карту и при желании сравнить две карты.",
    natalDescription: "Бесплатная натальная карта в браузере: Солнце, Луна, асцендент, планеты, дома, аспекты и синастрия. Развлечение и саморефлексия.",
    natalCrumb: "Натальная карта",
    natalTile: "Натальная карта и синастрия",
    natalTileText: "Западная карта рождения с большой тройкой, домами, аспектами и необязательным сравнением.",
    tabNatal: "Натальная карта",
    tabSynastry: "Сравнить две карты (синастрия)",
    birthDate: "Дата рождения",
    birthTime: "Время рождения",
    city: "Город или место",
    customCity: "Свои координаты",
    latitude: "Широта",
    longitude: "Долгота",
    timezoneNote: "Часовой пояс определяется по координатам, включая историческое летнее время.",
    zodiac: "Зодиак",
    tropical: "Тропический",
    sidereal: "Сидерический",
    calculate: "Построить карту",
    resetSample: "Показать пример",
    invalid: "Введите корректные дату, время, широту и долготу.",
    big3: "Большая тройка",
    sun: "Солнце",
    moon: "Луна",
    rising: "Асцендент",
    planets: "Положения планет",
    houses: "Куспиды домов",
    aspects: "Мажорные аспекты",
    prompts: "Вопросы для саморефлексии",
    body: "Тело",
    sign: "Знак",
    degree: "Градус",
    house: "Дом",
    retrograde: "Ретроградность",
    print: "Печать / сохранить PDF",
    exportMd: "Экспорт Markdown",
    personA: "Человек A",
    personB: "Человек B",
    synastryLead: "Сравните контакты Солнца, Луны, Венеры и Марса двух карт. Оценки нет.",
    keyAspects: "Ключевые аспекты Солнца, Луны, Венеры и Марса",
    noKeyAspects: "В обычных орбисах нет мажорных контактов Солнца, Луны, Венеры или Марса.",
    timezone: "Часовой пояс",
    wheelTitle: "Натальное колесо",
    synastryWheel: "Наложение синастрии",
  }),
};

export const natalCopy = (lang: Locale) => copy[lang] ?? en;

export const BODY_LABEL: Record<string, { en: string; zh: string }> = {
  sun: { en: "Sun", zh: "太阳" },
  moon: { en: "Moon", zh: "月亮" },
  mercury: { en: "Mercury", zh: "水星" },
  venus: { en: "Venus", zh: "金星" },
  mars: { en: "Mars", zh: "火星" },
  jupiter: { en: "Jupiter", zh: "木星" },
  saturn: { en: "Saturn", zh: "土星" },
  uranus: { en: "Uranus", zh: "天王星" },
  neptune: { en: "Neptune", zh: "海王星" },
  pluto: { en: "Pluto", zh: "冥王星" },
  northnode: { en: "North Node", zh: "北交点" },
  southnode: { en: "South Node", zh: "南交点" },
  ascendant: { en: "Ascendant", zh: "上升" },
  midheaven: { en: "Midheaven", zh: "天顶" },
};

export const SIGN_LABEL: Record<string, { en: string; zh: string }> = {
  aries: { en: "Aries", zh: "白羊座" },
  taurus: { en: "Taurus", zh: "金牛座" },
  gemini: { en: "Gemini", zh: "双子座" },
  cancer: { en: "Cancer", zh: "巨蟹座" },
  leo: { en: "Leo", zh: "狮子座" },
  virgo: { en: "Virgo", zh: "处女座" },
  libra: { en: "Libra", zh: "天秤座" },
  scorpio: { en: "Scorpio", zh: "天蝎座" },
  sagittarius: { en: "Sagittarius", zh: "射手座" },
  capricorn: { en: "Capricorn", zh: "摩羯座" },
  aquarius: { en: "Aquarius", zh: "水瓶座" },
  pisces: { en: "Pisces", zh: "双鱼座" },
};

export const ASPECT_LABEL: Record<string, { en: string; zh: string }> = {
  conjunction: { en: "conjunction", zh: "合相" },
  opposition: { en: "opposition", zh: "对分相" },
  trine: { en: "trine", zh: "三分相" },
  square: { en: "square", zh: "四分相" },
  sextile: { en: "sextile", zh: "六分相" },
};

export function bodyLabel(key: string, zh: boolean) {
  const row = BODY_LABEL[key];
  return row ? (zh ? row.zh : row.en) : key;
}
export function signLabel(key: string, zh: boolean) {
  const row = SIGN_LABEL[key];
  return row ? (zh ? row.zh : row.en) : key;
}
export function aspectLabel(key: string, zh: boolean) {
  const row = ASPECT_LABEL[key];
  return row ? (zh ? row.zh : row.en) : key;
}

export function natalPrompts(sun: string, moon: string, rising: string, zh: boolean): string[] {
  if (zh) {
    return [
      `太阳在${sun}：这一周，哪一种表达方式最像你真正想被看见的样子？`,
      `月亮在${moon}：什么能让你在私下里感到被安顿，而不必表演坚强？`,
      `上升在${rising}：别人第一眼看见的你，和你私下的节奏有何不同？`,
      "哪一个相位让你想起一段关系里反复出现的课题，而不是一个定论？",
    ];
  }
  return [
    `Sun in ${sun}: which way of showing up this week feels closest to how you want to be seen?`,
    `Moon in ${moon}: what helps you feel privately settled, without having to perform strength?`,
    `Rising in ${rising}: how does the first impression you give differ from your private pace?`,
    "Which aspect reminds you of a repeating relationship theme, rather than a verdict?",
  ];
}

export function synastryPrompt(a: string, aspect: string, b: string, zh: boolean): string {
  if (zh) return `${a}${aspect}${b}：这段接触更像互相看见，还是互相推动？你可以怎样把张力说清楚？`;
  return `${a} ${aspect} ${b}: does this contact feel like being seen, or being pushed? How could you name the tension clearly?`;
}
