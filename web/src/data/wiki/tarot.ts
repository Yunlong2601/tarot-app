import { article, type WikiArticle } from "./types.ts";

const cards = { href: "cards", label: { en: "All 78 card meanings", zh: "全部 78 张牌义" } };
const spreads = { href: "spreads", label: { en: "Spread library", zh: "牌阵目录" } };
const read = { href: "read", label: { en: "Read your own cards", zh: "阅读自己的牌" } };
const learn = { href: "learn", label: { en: "Learn tarot", zh: "学习塔罗" } };

export const TAROT_ARTICLES: WikiArticle[] = [
  article("tarot", "major-arcana", ["tarot/minor-arcana", "tarot/how-to-read", "numerology/life-path-1"], {
    title: "Major Arcana",
    summary: "The 22 Major Arcana cards name large life themes, from The Fool to The World, and sit beside the numbered Minor cards.",
    keywords: ["major arcana", "trumps", "fool", "world", "大阿尔卡那", "塔罗"],
    overview: [
      "The Major Arcana is the 22-card sequence numbered 0 to 21 in the Rider-Waite-Smith deck. Each card is a named figure or scene: The Fool, The Magician, The High Priestess, and so on through The World.",
      "Readers often treat a Major card as a louder theme in a spread. That is a reading habit, not a rule. A Minor card in a key position can matter just as much. Use the Major cards as a map of turning points you can compare with your own situation.",
    ],
    meaning: [
      "The sequence is often read as a journey: impulse, skill, inner knowing, structure, teaching, choice, will, courage, retreat, change, balance, pause, ending, tempering, bondage, rupture, hope, uncertainty, clarity, reckoning, and completion. Those are traditional story beats for reflection, not a forecast of events.",
      "On this site, each Major card has its own meaning page with upright and reversed notes, picture details and a short FAQ. Start there when a named card is already on the table.",
    ],
    prompts: [
      "Which Major card, if any, is in the spread, and what life theme does its picture actually show?",
      "If this card is a chapter title rather than a prediction, what chapter are you in?",
      "What would change if you read the same card as advice about attention rather than as fate?",
    ],
    faq: [
      ["How many Major Arcana cards are there?", "Twenty-two, numbered 0 to 21 in the Rider-Waite-Smith deck used on this site."],
      ["Do Major cards always outweigh Minor cards?", "No. Position, question and neighbouring cards still matter. A Major card is a strong theme, not an automatic verdict."],
    ],
  }, {
    title: "大阿尔卡那",
    summary: "22 张大阿尔卡那从愚人到世界，标出人生大主题，并与小阿尔卡那并列使用。",
    keywords: ["大阿尔卡那", "塔罗", "愚人", "世界", "major arcana"],
    overview: [
      "大阿尔卡那是韦特系牌组中编号 0 到 21 的 22 张牌。每张都有名字与画面：愚人、魔术师、女祭司，一直到世界。",
      "许多人把大牌读成牌阵里更响的主题。这是阅读习惯，不是铁律。关键位置上的小牌同样重要。可以把大牌当作转折主题的地图，用来对照自己的处境。",
    ],
    meaning: [
      "这一序列常被读成一段旅程：冲动、技能、内在知晓、结构、教导、选择、意志、勇气、退避、变化、平衡、暂停、结束、调和、束缚、破裂、希望、不确定、清明、清算与完成。这些是供反思的传统故事节拍，不是事件预报。",
      "本站每张大牌都有独立牌义页，含正逆位、画面细节与简短问答。牌已经抽出时，请从那些页面开始。",
    ],
    prompts: [
      "牌阵里有没有大牌？它的画面实际画出了什么主题？",
      "如果这张牌是章节标题而不是预言，你正处在哪一章？",
      "若把同一张牌读成注意力的提醒，而不是命运，会有什么不同？",
    ],
    faq: [
      ["大阿尔卡那有几张？", "本站使用的韦特系牌组共 22 张，编号 0 到 21。"],
      ["大牌是否一定压过小牌？", "不是。牌位、问题与邻牌仍然重要。大牌是较强的主题，不是自动判决。"],
    ],
  }, [cards, { href: "cards/major-00-fool", label: { en: "The Fool", zh: "愚人" } }, { href: "cards/major-21-world", label: { en: "The World", zh: "世界" } }, learn]),

  article("tarot", "minor-arcana", ["tarot/major-arcana", "tarot/four-suits", "tarot/court-cards"], {
    title: "Minor Arcana",
    summary: "The 56 Minor Arcana cards are four suits of Ace to Ten plus four court cards, covering everyday situations.",
    keywords: ["minor arcana", "pips", "ace to ten", "小阿尔卡那", "数字牌"],
    overview: [
      "The Minor Arcana holds 56 cards: Wands, Cups, Swords and Pentacles, each with Ace through Ten and four court cards. They describe ordinary scenes — work, talk, feeling, money, conflict — rather than the named figures of the Majors.",
      "Aces often open a suit's theme. Tens often show a theme at full stretch. The numbers in between are stages, not scores. Read the picture first: who is doing what, and what is missing.",
    ],
    meaning: [
      "Numbered Minor cards are sometimes called pips. In this deck they are illustrated scenes, so the image carries more than the number. Court cards (Page, Knight, Queen, King) can stand for a role, a style of action, or a person in the situation.",
      "Use the card library for each Minor card's upright and reversed notes. This wiki page is the map; the card pages are the entries.",
    ],
    prompts: [
      "Which suit dominates the spread, and what kind of life does that suit usually talk about?",
      "Is the numbered card showing a beginning, a middle, or a full load?",
      "If a court card appears, is it a role you are playing or a quality you need?",
    ],
    faq: [
      ["How many Minor Arcana cards are there?", "Fifty-six: four suits of fourteen cards each."],
      ["Are numbered cards less important than courts?", "No. A numbered scene can be the clearest picture of the question."],
    ],
  }, {
    title: "小阿尔卡那",
    summary: "56 张小阿尔卡那是四组花色的王牌到十，加上四张宫廷牌，描述日常处境。",
    keywords: ["小阿尔卡那", "数字牌", "王牌到十", "minor arcana"],
    overview: [
      "小阿尔卡那共 56 张：权杖、圣杯、宝剑与星币，每组从王牌到十，再加四张宫廷牌。它们描述工作、谈话、情绪、金钱与冲突等日常场面，而不是大牌上的命名人物。",
      "王牌常打开一组花色的主题。十常显示主题被拉满。中间的数字是阶段，不是分数。先看画面：谁在做什么，缺了什么。",
    ],
    meaning: [
      "数字小牌有时被称为点数牌。本牌组把它们画成场景，因此图像比数字更重要。宫廷牌（侍从、骑士、王后、国王）可以代表角色、行动风格，或处境中的某个人。",
      "每张小牌的正逆位说明在牌义库。本页是地图，牌页才是条目。",
    ],
    prompts: [
      "牌阵里哪一组花色最多？它通常在谈哪一类生活？",
      "这张数字牌显示的是开始、中段，还是已经满载？",
      "若出现宫廷牌，它是你正在扮演的角色，还是你需要的品质？",
    ],
    faq: [
      ["小阿尔卡那有几张？", "56 张：四组花色，每组 14 张。"],
      ["数字牌是否不如宫廷牌重要？", "不是。一张数字场景牌可能最能说清问题。"],
    ],
  }, [cards, spreads]),

  article("tarot", "four-suits", ["tarot/minor-arcana", "tarot/elements-in-tarot", "western-astrology/aries"], {
    title: "The four tarot suits",
    summary: "Wands, Cups, Swords and Pentacles group the Minor Arcana by energy, feeling, thought and material life.",
    keywords: ["wands", "cups", "swords", "pentacles", "suits", "权杖", "圣杯", "宝剑", "星币"],
    overview: [
      "The four suits are the grammar of the Minor Arcana. Wands speak of drive and making. Cups speak of feeling and relationship. Swords speak of thought, speech and conflict. Pentacles speak of body, work, money and the made world.",
      "A suit is a lens, not a verdict. Three Cups in a career question still talk about feeling and alliance. One Sword in a love question still talks about a thought or a cut.",
    ],
    meaning: [
      "Traditional elemental links used on this site are Wands with Fire, Cups with Water, Swords with Air and Pentacles with Earth. Those links help you compare cards; they do not rank the suits.",
      "Each suit has Ace to Ten and four courts. Open the card library and filter by suit when you want the full set of pictures.",
    ],
    prompts: [
      "Which suit is missing from the spread, and what might that silence be pointing to?",
      "If you renamed the suits as drive, feeling, thought and material life, which one is the question really about?",
      "Where do two suits in the same spread pull in different directions?",
    ],
    faq: [
      ["What are the four tarot suits?", "Wands, Cups, Swords and Pentacles, also called Batons, Chalices, Blades and Coins in older names."],
      ["Which suit is best?", "None. Each suit names a different kind of attention."],
    ],
  }, {
    title: "塔罗四花色",
    summary: "权杖、圣杯、宝剑与星币，把小阿尔卡那分成能量、情感、思想与物质生活。",
    keywords: ["权杖", "圣杯", "宝剑", "星币", "花色", "wands", "cups"],
    overview: [
      "四花色是小阿尔卡那的语法。权杖谈动力与制作，圣杯谈感受与关系，宝剑谈思想、言语与冲突，星币谈身体、工作、金钱与做成的世界。",
      "花色是透镜，不是判决。事业问题里出现三张圣杯，仍在谈感受与同盟。爱情问题里出现一张宝剑，仍在谈一个想法或一次切断。",
    ],
    meaning: [
      "本站沿用的传统元素对应是：权杖属火，圣杯属水，宝剑属风，星币属土。这些对应帮助比较牌，并不给花色排名。",
      "每组花色都有王牌到十与四张宫廷牌。需要看全套画面时，请打开牌义库并按花色浏览。",
    ],
    prompts: [
      "牌阵里缺了哪一组花色？这份沉默可能在指向什么？",
      "若把花色改称为动力、感受、思想与物质生活，问题真正属于哪一类？",
      "同一牌阵里，哪两组花色在往不同方向拉？",
    ],
    faq: [
      ["塔罗四花色是什么？", "权杖、圣杯、宝剑与星币；旧名也作杖、杯、剑与钱币。"],
      ["哪一组花色最好？", "没有最好。每组花色只是不同的注意力。"],
    ],
  }, [cards, { href: "tools/elements", label: { en: "Elemental dignities tool", zh: "元素尊贵工具" } }]),

  article("tarot", "court-cards", ["tarot/minor-arcana", "tarot/four-suits", "tarot/how-to-read"], {
    title: "Court cards",
    summary: "Page, Knight, Queen and King can describe a role, a style of action, or a person in the situation.",
    keywords: ["court cards", "page", "knight", "queen", "king", "宫廷牌", "侍从", "骑士"],
    overview: [
      "Each suit ends with four court cards: Page, Knight, Queen and King. In older decks the Page may be called Knave. They are people-shaped cards, which is why readers often project them onto someone else. They can also be a way you are acting.",
      "A useful first question is not “who is this?” but “what role is this?”. A Knight of Swords may be haste. A Queen of Pentacles may be practical care. Keep the question about your own situation.",
    ],
    meaning: [
      "Pages often show a student or messenger stance. Knights show motion and a single-minded style. Queens show inward mastery of the suit. Kings show outward command of the suit. These are teaching sketches, not personality diagnoses.",
      "All sixteen court cards have reference pages on this site, including picture notes. Use those pages when a court card is already drawn.",
    ],
    prompts: [
      "If this court card is a role rather than a person, what role is it?",
      "Does the card's suit match the kind of action the role is taking?",
      "What would a more balanced version of this court style look like this week?",
    ],
    faq: [
      ["How many court cards are in a tarot deck?", "Sixteen: Page, Knight, Queen and King in each of the four suits."],
      ["Must a court card mean another person?", "No. It can be a role, a mood of action, or a quality you are meeting in yourself."],
    ],
  }, {
    title: "宫廷牌",
    summary: "侍从、骑士、王后与国王可以描述角色、行动风格，或处境中的某个人。",
    keywords: ["宫廷牌", "侍从", "骑士", "王后", "国王", "court cards"],
    overview: [
      "每组花色末尾有四张宫廷牌：侍从、骑士、王后与国王。旧牌中侍从或称仆从。它们画成人物，所以读者常把它们投射到别人身上。它们也可以是你正在采取的方式。",
      "有用的第一个问题不是“这是谁”，而是“这是什么角色”。宝剑骑士可能是急促，星币王后可能是务实的照料。问题仍应落在你自己的处境。",
    ],
    meaning: [
      "侍从常显示学生或传讯的姿态。骑士显示行动与单一风格。王后显示花色向内的掌握。国王显示花色向外的指挥。这些是教学素描，不是人格诊断。",
      "本站十六张宫廷牌都有参考页，含画面笔记。已经抽到宫廷牌时，请打开那些页面。",
    ],
    prompts: [
      "如果这张宫廷牌是角色而不是某人，它是什么角色？",
      "牌的花色是否符合这个角色正在采取的行动？",
      "这一周，这种宫廷风格更平衡的样子会是什么？",
    ],
    faq: [
      ["一副塔罗有几张宫廷牌？", "十六张：四组花色各有侍从、骑士、王后与国王。"],
      ["宫廷牌是否一定指别人？", "不是。它可以是角色、行动的气氛，或你在自己身上遇见的品质。"],
    ],
  }, [cards, learn]),

  article("tarot", "reversed-cards", ["tarot/how-to-read", "tarot/major-arcana", "tarot/minor-arcana"], {
    title: "Reversed tarot cards",
    summary: "A reversed card is the same picture turned around. Readers use it as a change of emphasis, not as an automatic opposite.",
    keywords: ["reversed", "reversal", "upside down", "逆位", "逆牌"],
    overview: [
      "When a card lands upside down, the picture is unchanged and the orientation is new. Some readers skip reversals. Others read them as blocked, delayed, inward or simply quieter versions of the upright theme. Historical lists sometimes give a reversed card a quite different meaning.",
      "This site keeps both orientations on each card page. Compare them. Do not assume reverse always means “bad” or “the opposite”.",
    ],
    meaning: [
      "A practical method: read the upright meaning, then ask what changes when the same theme is turned inward, delayed, overdone or refused. Write that as a possibility, then check it against the question and the neighbouring cards.",
      "If you do not use reversals, say so before you shuffle. Consistency matters more than which school you pick.",
    ],
    prompts: [
      "What is still true in the picture, even though the card is upside down?",
      "Is the theme blocked, private, excessive, or simply less obvious?",
      "Would the reading change if you treated this card as upright?",
    ],
    faq: [
      ["Do reversed cards always mean the opposite?", "No. Many readers treat reversal as a shift of emphasis. Check the card's own reversed notes."],
      ["Should beginners use reversals?", "Only if they want the extra variable. A clear upright-only practice is valid."],
    ],
  }, {
    title: "塔罗逆位",
    summary: "逆位是同一画面转了方向。读者把它当作强调的变化，而不是自动的反义。",
    keywords: ["逆位", "逆牌", "reversed", "倒置"],
    overview: [
      "牌倒过来时，画面没有变，方向变了。有的读者不用逆位。有的把逆位读成受阻、延迟、向内，或正位主题较安静的版本。历史列表有时会给逆位完全不同的含义。",
      "本站每张牌页都保留两种方向。请对照阅读。不要假定逆位永远等于“坏”或“相反”。",
    ],
    meaning: [
      "一个实用方法：先读正位含义，再问同一主题转向内、延迟、过度或被拒绝时有何变化。把它写成一种可能，再对照问题与邻牌。",
      "若你不用逆位，洗牌前先说明。前后一致比选择哪一派更重要。",
    ],
    prompts: [
      "即使牌倒过来，画面里仍有什么是真的？",
      "这个主题是受阻、私密、过度，还是只是较不明显？",
      "如果把这张牌当正位读，解读会怎样改变？",
    ],
    faq: [
      ["逆位是否总是相反的意思？", "不是。许多读者把逆位当作强调的转移。请查看该牌自己的逆位说明。"],
      ["初学者要用逆位吗？", "只有在你想加入这个变量时才用。只读正位也可以是清楚的练习。"],
    ],
  }, [{ href: "learn/reversed-cards", label: { en: "Reversed cards lesson", zh: "逆位课程" } }, cards]),

  article("tarot", "how-to-read", ["tarot/spreads", "tarot/reversed-cards", "tarot/major-arcana"], {
    title: "How to read tarot for reflection",
    summary: "A simple loop: name the question, look at the pictures, read position by position, then write one observation.",
    keywords: ["how to read tarot", "beginner", "reflection", "如何读塔罗", "初学"],
    overview: [
      "Reading for reflection starts before the shuffle. Write a question you can actually look at: not “what will happen?”, but “what should I notice about this choice?”. Then draw the cards for a spread you understand.",
      "Look at each picture before you look up a meaning. Who is present, what are they holding, where is the light? Then read the card in its position. End by writing one sentence you can test in ordinary life.",
    ],
    meaning: [
      "Meanings on this site are reference notes, not a script. Two cards together can modify each other. A spread position tells you which part of the question a card is answering.",
      "Keep the entertainment disclaimer in view. A reading can help you think. It cannot replace a doctor, lawyer, accountant or anyone responsible for your safety.",
    ],
    prompts: [
      "What is the question, in one sentence, before any card is drawn?",
      "What do you see in the picture that a keyword list would miss?",
      "What one observation will you check against real events this week?",
    ],
    faq: [
      ["Do I need to memorise all 78 cards?", "No. Start with pictures, positions and a reliable reference. Memory grows with use."],
      ["Can tarot tell the future?", "This site treats tarot as entertainment and self-reflection, not prediction."],
    ],
  }, {
    title: "如何为反思而读塔罗",
    summary: "一个简单循环：写下问题，看画面，按牌位阅读，再写下一则观察。",
    keywords: ["如何读塔罗", "初学", "反思", "how to read tarot"],
    overview: [
      "为反思而读，从洗牌之前开始。写一个你真正能看的问题：不是“会发生什么”，而是“关于这个选择，我该注意什么”。然后为你理解的牌阵抽牌。",
      "先看画面，再查牌义。谁在场，手里拿着什么，光从哪里来？再把牌放回它的位置来读。最后写下一句可以在日常生活里核对的话。",
    ],
    meaning: [
      "本站牌义是参考笔记，不是剧本。两张牌可以互相修正。牌阵位置告诉你，这张牌在回答问题的哪一部分。",
      "请把娱乐声明放在眼前。阅读可以帮助思考，不能代替医生、律师、会计师，或任何对你安全负责的人。",
    ],
    prompts: [
      "在抽牌之前，问题能否写成一句话？",
      "画面里有什么是关键词列表会漏掉的？",
      "这一周，你要用真实发生的事核对哪一则观察？",
    ],
    faq: [
      ["必须背下 78 张牌吗？", "不必。先从画面、牌位和可靠参考开始。记忆会随使用增长。"],
      ["塔罗能预知未来吗？", "本站把塔罗当作娱乐与自我反思，并非预测。"],
    ],
  }, [learn, { href: "learn/how-to-read-tarot", label: { en: "How to read tarot lesson", zh: "如何读塔罗课程" } }, read]),

  article("tarot", "spreads", ["tarot/how-to-read", "tarot/major-arcana", "tarot/four-suits"], {
    title: "Tarot spreads",
    summary: "A spread is a set of named positions. The same card changes meaning when the position changes.",
    keywords: ["spreads", "three card", "celtic cross", "牌阵", "三牌阵"],
    overview: [
      "A spread is a layout with named places: past, present, future; situation, challenge, way forward; or a single card for the day. The position is part of the sentence. The Star in “what helps” is not the same reading as The Star in “what is leaving”.",
      "Start with one or three cards. Longer spreads add detail and also add noise. Choose a spread that matches the question, then stay with it until you have written something down.",
    ],
    meaning: [
      "This site's spread library lists each layout, its positions and a short purpose. Free practice on the web reader uses those same spreads. The mobile app has its own free and Premium spread limits; the website reader is a separate reference workspace.",
      "Do not invent a new position halfway through a reading. If the question changes, draw again with a clearer question.",
    ],
    prompts: [
      "Does this spread's positions actually match the question you asked?",
      "Which position is doing the most work in this reading?",
      "If you reduced the spread to one card, which position would you keep?",
    ],
    faq: [
      ["What is a tarot spread?", "A set of positions that give each drawn card a job in the question."],
      ["Is a bigger spread more accurate?", "No. A bigger spread is more detailed. Accuracy is the wrong word for a reflection practice."],
    ],
  }, {
    title: "塔罗牌阵",
    summary: "牌阵是一组有名字的位置。同一张牌换了位置，读法也会变。",
    keywords: ["牌阵", "三牌阵", "凯尔特十字", "spreads"],
    overview: [
      "牌阵是带名称的布局：过去、现在、未来；现状、挑战、前路；或一张每日牌。位置是句子的一部分。星星出现在“什么有帮助”，与出现在“什么正在离开”，不是同一种读法。",
      "从一张或三张开始。更长的牌阵增加细节，也增加噪音。选一个匹配问题的牌阵，然后待到你写下一些东西。",
    ],
    meaning: [
      "本站牌阵目录列出每种布局、位置与简短用途。网页阅读区使用同一套牌阵。手机应用另有免费与 Premium 牌阵限制；网站阅读区是分开的参考工作台。",
      "不要在阅读中途发明新位置。如果问题变了，用更清楚的问题重新抽牌。",
    ],
    prompts: [
      "这个牌阵的位置是否真的匹配你问的问题？",
      "这次阅读里，哪个位置做的工作最多？",
      "若把牌阵减成一张牌，你会留下哪个位置？",
    ],
    faq: [
      ["什么是塔罗牌阵？", "一组位置，让每张抽出的牌在问题里承担一份工作。"],
      ["牌阵越大是否越准？", "不是。更大的牌阵只是更细。对反思练习来说，“准不准”并不是合适的词。"],
    ],
  }, [spreads, { href: "spreads/three", label: { en: "Past, Present, Future", zh: "过去、现在、未来" } }, read]),

  article("tarot", "elements-in-tarot", ["tarot/four-suits", "bazi/five-elements-cycle", "western-astrology/aries"], {
    title: "Elements in tarot",
    summary: "Fire, Water, Air and Earth link the four suits to a simple way of comparing cards in a spread.",
    keywords: ["elements", "fire", "water", "air", "earth", "dignities", "元素", "四元素"],
    overview: [
      "In the elemental scheme used with this deck, Wands are Fire, Cups are Water, Swords are Air and Pentacles are Earth. Major cards also carry traditional elemental or planetary notes on their reference pages.",
      "Elemental dignities are a comparison method: neighbouring cards can support or strain each other depending on their elements. Use the method as a prompt to look again, not as a scoring system.",
    ],
    meaning: [
      "Fire and Air often sit easily together, as do Water and Earth. Fire and Water, or Air and Earth, are traditionally less comfortable pairs. Two cards of the same element can amplify a theme. These are reading habits from later occult tarot, not laboratory facts.",
      "The free elemental dignities tool on this site lets you place cards and see the traditional relationships. The BaZi wiki uses a different five-element cycle; do not mix the two systems without saying so.",
    ],
    prompts: [
      "Which elements are present, and which one is missing?",
      "Do two neighbouring cards support each other, or do they strain?",
      "If you ignored elements and only read pictures, would the story change?",
    ],
    faq: [
      ["What element is each tarot suit?", "Wands Fire, Cups Water, Swords Air, Pentacles Earth, in the scheme used on this site."],
      ["Are tarot elements the same as BaZi Five Elements?", "No. Tarot uses four Western elements. BaZi uses Wood, Fire, Earth, Metal and Water."],
    ],
  }, {
    title: "塔罗中的元素",
    summary: "火、水、风、土把四花色连起来，便于比较牌阵中的牌。",
    keywords: ["元素", "火", "水", "风", "土", "尊贵", "elements"],
    overview: [
      "本牌组使用的元素方案里，权杖属火，圣杯属水，宝剑属风，星币属土。大牌在参考页上也有传统的元素或行星笔记。",
      "元素尊贵是一种比较方法：邻牌会因元素而互相支持或拉扯。把它当作再看一眼的提示，而不是计分系统。",
    ],
    meaning: [
      "火与风常较容易相处，水与土亦然。火与水、风与土在传统上较不舒适。两张同元素的牌可能放大主题。这些是后世神秘学塔罗的阅读习惯，不是实验室事实。",
      "本站免费元素工具可以摆牌并查看传统关系。八字百科使用另一套五行循环；混用两套系统时请先说明。",
    ],
    prompts: [
      "出现了哪些元素，缺了哪一种？",
      "两张邻牌是互相支持，还是互相拉扯？",
      "如果不管元素、只读画面，故事会不会改变？",
    ],
    faq: [
      ["每组塔罗花色对应什么元素？", "本站方案：权杖火、圣杯水、宝剑风、星币土。"],
      ["塔罗元素是否等于八字五行？", "不是。塔罗用西方四元素。八字用木火土金水。"],
    ],
  }, [{ href: "tools/elements", label: { en: "Elemental dignities tool", zh: "元素尊贵工具" } }, cards]),
];
