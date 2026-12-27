import { article, type WikiArticle } from "./types.ts";

const tools = { href: "tools/i-ching", label: { en: "I Ching casting tool", zh: "易经起卦工具" } };

function trigram(
  slug: string,
  related: string[],
  enTitle: string,
  zhTitle: string,
  enSummary: string,
  zhSummary: string,
  imageEn: string,
  imageZh: string,
  natureEn: string,
  natureZh: string,
): WikiArticle {
  return article("i-ching", slug, related, {
    title: enTitle,
    summary: enSummary,
    keywords: [enTitle, slug, "i ching", "trigram", "bagua", zhTitle, "八卦"],
    overview: [
      `${enTitle} is one of the eight trigrams of the I Ching. A trigram is three stacked lines, each either solid (yang) or broken (yin). ${imageEn}`,
      `Traditional notes associate this trigram with ${natureEn}. Use the image as a way to look at a situation, not as a command from heaven.`,
    ],
    meaning: [
      `When ${enTitle} appears as the lower or upper trigram of a hexagram, it colours the reading from below (inner, earlier) or above (outer, later). The same three lines can feel different depending on that place.`,
      "The eight trigrams combine into 64 hexagrams. This wiki covers the trigrams, changing lines and a casting guide. It does not replace a full hexagram commentary.",
    ],
    prompts: [
      `Where in the current situation do you see the quality of ${enTitle}?`,
      "Is this quality in the inner stance, the outer circumstance, or both?",
      "What would a smaller, kinder version of this trigram look like today?",
    ],
    faq: [
      [`What is ${enTitle} in the I Ching?`, enSummary],
      ["Does a trigram predict an event?", "No. On this site the I Ching is a contemplative image language for entertainment and self-reflection."],
    ],
  }, {
    title: zhTitle,
    summary: zhSummary,
    keywords: [zhTitle, slug, "易经", "八卦", enTitle],
    overview: [
      `${zhTitle}是《易经》八卦之一。卦由三爻叠成，每爻或阳或阴。${imageZh}`,
      `传统笔记把此卦联系到${natureZh}。把意象当作观察处境的方式，而不是上天的命令。`,
    ],
    meaning: [
      `当${zhTitle}作为六画卦的下卦或上卦出现时，它从下方（内、先）或上方（外、后）给解读染色。同样三爻，位置不同，感受也不同。`,
      "八卦两两相叠成六十四卦。本百科覆盖八卦、变爻与起卦说明，并不代替完整的卦辞注释。",
    ],
    prompts: [
      `在眼前的处境里，你在何处看见${zhTitle}的品质？`,
      "这种品质是在内在姿态、外在环境，还是两者都有？",
      "今天，这个卦更小、更温和的版本会是什么样子？",
    ],
    faq: [
      [`易经中的${zhTitle}是什么？`, zhSummary],
      ["八卦会预测事件吗？", "不会。本站把易经当作娱乐与自我反思的意象语言。"],
    ],
  }, [tools]);
}

export const ICHING_ARTICLES: WikiArticle[] = [
  trigram("qian", ["i-ching/kun", "i-ching/changing-lines", "i-ching/casting-guide"],
    "Qian — Heaven", "乾 — 天",
    "Qian is three solid yang lines: heaven, creative force, strength that needs a sense of timing.",
    "乾是三阳爻：天、创造之力，以及需要时机感的刚健。",
    "The image is unbroken heaven: continuous, initiating, high.",
    "意象是不断的天：持续、开创、高远。",
    "the creative, the father figure, and the northwest in the later heaven arrangement",
    "创造、父象，以及后天八卦中的西北"),
  trigram("kun", ["i-ching/qian", "i-ching/gen", "i-ching/dui"],
    "Kun — Earth", "坤 — 地",
    "Kun is three broken yin lines: earth, receptivity, the power of carrying and completing.",
    "坤是三阴爻：地、承载，以及完成与负载的力量。",
    "The image is open earth: yielding, spacious, able to bring things to form.",
    "意象是敞开的地：柔顺、宽广，能让事物成形。",
    "the receptive, the mother figure, and the southwest",
    "承载、母象，以及西南"),
  trigram("zhen", ["i-ching/xun", "i-ching/gen", "i-ching/changing-lines"],
    "Zhen — Thunder", "震 — 雷",
    "Zhen is thunder: a yang line under two yin lines, the shock that starts movement.",
    "震是雷：一阳在下、二阴在上，启动行动的震动。",
    "The image is thunder rising from below: arousal, alarm, the first movement.",
    "意象是从下方升起的雷：发动、惊醒、最初的动。",
    "arousing movement, the eldest son, and the east",
    "发动、长子，以及东方"),
  trigram("xun", ["i-ching/zhen", "i-ching/li", "i-ching/dui"],
    "Xun — Wind", "巽 — 风",
    "Xun is wind or wood: a yin line under two yang lines, gentle penetration and gradual influence.",
    "巽是风或木：一阴在下、二阳在上，柔和的渗入与渐进的影响。",
    "The image is wind that enters everywhere: subtle, persistent, not always loud.",
    "意象是无孔不入的风：细微、持续，并不总是喧哗。",
    "gentle penetration, the eldest daughter, and the southeast",
    "渗入、长女，以及东南"),
  trigram("kan", ["i-ching/li", "i-ching/zhen", "i-ching/changing-lines"],
    "Kan — Water", "坎 — 水",
    "Kan is water in a pit: a yang line between two yin lines, danger, depth and the need for sincerity.",
    "坎是陷中之水：一阳在二阴之间，危险、深度，以及真诚的必要。",
    "The image is water that fills a hollow: risk, feeling, the unknown depth.",
    "意象是注满坑陷的水：风险、感受、未知的深度。",
    "the abyss, the middle son, and the north",
    "险陷、中男，以及北方"),
  trigram("li", ["i-ching/kan", "i-ching/xun", "western-astrology/sun"],
    "Li — Fire", "离 — 火",
    "Li is fire or clinging light: a yin line between two yang lines, clarity, vision and dependence on fuel.",
    "离是火或附着的光：一阴在二阳之间，清明、看见，以及对照明之物的依赖。",
    "The image is flame that clings to what it burns: brightness that needs a source.",
    "意象是附着于所燃之物的火焰：需要来源的明亮。",
    "clarity, the middle daughter, and the south",
    "光明、中女，以及南方"),
  trigram("gen", ["i-ching/dui", "i-ching/kun", "i-ching/zhen"],
    "Gen — Mountain", "艮 — 山",
    "Gen is the mountain: a yang line above two yin lines, stillness, a stop, and a boundary that protects.",
    "艮是山：一阳在上、二阴在下，静止、停止，以及保护性的界限。",
    "The image is a mountain that does not move: keeping still, ending, sitting with a limit.",
    "意象是不动的山：止、结束、与限度同坐。",
    "stillness, the youngest son, and the northeast",
    "静止、少男，以及东北"),
  trigram("dui", ["i-ching/gen", "i-ching/kun", "i-ching/xun"],
    "Dui — Lake", "兑 — 泽",
    "Dui is the lake: a yin line above two yang lines, joy, speech, exchange and the pleasure of meeting.",
    "兑是泽：一阴在上、二阳在下，喜悦、言语、交换与相遇之乐。",
    "The image is an open lake: shared feeling, conversation, a surface that reflects.",
    "意象是敞开的泽：共享的感受、交谈、能映照的水面。",
    "joy, the youngest daughter, and the west",
    "喜悦、少女，以及西方"),

  article("i-ching", "changing-lines", ["i-ching/casting-guide", "i-ching/qian", "i-ching/kun"], {
    title: "Changing lines in the I Ching",
    summary: "A changing line is an old yin or old yang that turns into its opposite and produces a second hexagram.",
    keywords: ["changing lines", "moving lines", "old yin", "old yang", "变爻", "动爻"],
    overview: [
      "In many casting methods, a line can be stable or changing. Young yang and young yin stay as they are. Old yang (often counted as 9) becomes yin. Old yin (often counted as 6) becomes yang. The changed lines produce a second hexagram, sometimes called the relating or transformed figure.",
      "Readers treat changing lines as the places of greatest tension or movement in the question. A hexagram with no changing lines is read as a more stable picture. Neither case is a command.",
    ],
    meaning: [
      "The line texts of the I Ching comment on each of the six places. When a line is changing, that comment is often given extra weight. When several lines change, judgement is harder; some teachers read only the original hexagram, others also read the transformed one.",
      "For reflection, write the original figure, mark the changing lines, then write the transformed figure. Ask what is moving, and what remains after the change. Do not treat the second figure as a guaranteed future.",
    ],
    prompts: [
      "Which line, if any, is under the most pressure in the question you asked?",
      "If that line changed, what in the situation would actually be different?",
      "What stays the same between the original and the transformed figure?",
    ],
    faq: [
      ["What is a changing line?", "A line cast as old yin or old yang, which turns into its opposite and helps form a second hexagram."],
      ["Must every reading have changing lines?", "No. Some casts produce only stable lines. That is still a complete figure."],
    ],
  }, {
    title: "易经变爻",
    summary: "变爻是老阴或老阳，会变成相反的爻，并形成第二个卦。",
    keywords: ["变爻", "动爻", "老阴", "老阳", "changing lines"],
    overview: [
      "许多起卦法里，一爻可以稳定或变动。少阳与少阴保持原样。老阳（常记为 9）变成阴。老阴（常记为 6）变成阳。变动的爻形成第二个卦，有时称为之卦。",
      "读者把变爻当作问题中张力或移动最大的地方。没有变爻的卦被读成较稳定的画面。两种情况都不是命令。",
    ],
    meaning: [
      "《易经》爻辞评论六个位置。当一爻变动时，那条爻辞常被加重。若多爻皆变，判断更难；有的老师只读本卦，有的也读之卦。",
      "为了反思，写下本卦，标出变爻，再写下之卦。请问什么在动，变化之后还剩下什么。不要把第二个卦当作保证的未来。",
    ],
    prompts: [
      "在你问的问题里，哪一爻承受的压力最大？",
      "如果那一爻改变，处境里真正会有什么不同？",
      "本卦与之卦之间，什么保持不变？",
    ],
    faq: [
      ["什么是变爻？", "起出的老阴或老阳，会变成相反的爻，并参与形成第二个卦。"],
      ["每次解读都必须有变爻吗？", "不必。有的卦只有静爻，那仍然是完整的卦。"],
    ],
  }, [tools]),

  article("i-ching", "casting-guide", ["i-ching/changing-lines", "i-ching/qian", "tarot/how-to-read"], {
    title: "I Ching casting guide",
    summary: "A simple, respectful way to cast a hexagram for reflection: write the question, build six lines, then read image before omen.",
    keywords: ["casting", "yarrow", "three coins", "how to consult i ching", "起卦", "金钱卦"],
    overview: [
      "Consulting the I Ching begins with a question you can live with. Write it down. Traditional methods include yarrow stalks and the three-coin method. Both produce six lines from the bottom up. This page describes the coin method because it is the one most people can try with ordinary coins.",
      "Assign heads and tails agreed values, such as 2 for one side and 3 for the other. Toss three coins six times. Each toss sums to 6, 7, 8 or 9: old yin, young yang, young yin, old yang. Draw the first line at the bottom. Mark changing lines. Then read the hexagram image, the judgement, and any changing line texts you have in a reliable translation.",
    ],
    meaning: [
      "The yarrow method is slower and was the classical procedure. Coins are a later, simpler substitute. Neither method makes the answer true. The value is the pause: a written question, a made figure, a second look.",
      "The free I Ching tool on this site casts with three coins in the browser and shows the primary, changing and relating hexagrams. You can also use physical coins with this guide, then return to the trigram pages. Keep the disclaimer: entertainment and self-reflection, not predictions.",
    ],
    prompts: [
      "Can you write the question without asking the book to decide for you?",
      "After the figure is made, what do you see before you look up a commentary?",
      "What action remains yours, even after a striking line text?",
    ],
    faq: [
      ["How do you cast a hexagram with coins?", "Toss three coins six times, record each sum from the bottom line upward, and mark 6 and 9 as changing lines."],
      ["Is the I Ching a fortune-telling toy?", "This site treats it as a classic of images for contemplation, not as a prediction service."],
    ],
  }, {
    title: "易经起卦指南",
    summary: "一种简单而尊重的反思起卦法：写下问题，排出六爻，先读意象，再读吉凶话语。",
    keywords: ["起卦", "蓍草", "金钱卦", "如何问易", "casting"],
    overview: [
      "问易从你能与之共处的问题开始。把它写下来。传统方法包括蓍草与金钱卦。两者都从下往上排出六爻。本页说明金钱卦，因为多数人用普通硬币就能尝试。",
      "先约定正反面的数值，例如一面为 2、一面为 3。掷三枚硬币六次。每次总和为 6、7、8 或 9：老阴、少阳、少阴、老阳。第一爻画在最下。标出变爻。然后阅读卦象、卦辞，以及你手头可靠译本中的变爻爻辞。",
    ],
    meaning: [
      "蓍草法更慢，是古典程序。金钱卦是后来较简单的替代。两种方法都不能使答案变成真理。价值在于停顿：写下的问题、排出的卦、再看一眼。",
      "本站免费易经工具在浏览器中用金钱卦起卦，并显示本卦、变爻与之卦。你也可以按此指南用实体硬币尝试，再回到八卦页面。请记住声明：仅供参考与自我反思，并非预测。",
    ],
    prompts: [
      "你能否写下问题，而不要求书替你做决定？",
      "卦排出之后、查阅注释之前，你看见了什么？",
      "即使爻辞令人震动，哪一个行动仍然属于你？",
    ],
    faq: [
      ["如何用硬币起卦？", "掷三枚硬币六次，从下往上记录每次总和，并把 6 与 9 标为变爻。"],
      ["易经是算命玩具吗？", "本站把它当作沉思用的意象经典，而不是预测服务。"],
    ],
  }, [tools]),
];
