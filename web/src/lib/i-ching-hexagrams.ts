/** Original reflection notes for the 64 King Wen hexagrams. Entertainment
 * and self-reflection only; not a prediction. */
export interface HexagramCopy {
  n: number;
  zh: string;
  pinyin: string;
  en: string;
  enGuide: string;
  zhGuide: string;
}

export const HEXAGRAMS: HexagramCopy[] = [
  { n: 1, zh: "乾", pinyin: "Qián", en: "The Creative", enGuide: "A strong, initiating current. Notice where you already have the energy to begin, and where force would only tire you.", zhGuide: "这是一股开创的力量。看看你已经有力气开始的地方，以及一味用力只会让自己疲倦的地方。" },
  { n: 2, zh: "坤", pinyin: "Kūn", en: "The Receptive", enGuide: "A time to receive, support and give things room. Ask what wants to grow if you stop pushing it.", zhGuide: "这是承接、支持和留出空间的时候。问问自己：如果不再催促，什么会自己生长。" },
  { n: 3, zh: "屯", pinyin: "Zhūn", en: "Difficulty at the Beginning", enGuide: "The first steps are tangled. Slow down, gather help, and do not demand a finished shape too soon.", zhGuide: "起步时容易纠缠。放慢一点，寻求帮助，不要太早要求事情立刻成形。" },
  { n: 4, zh: "蒙", pinyin: "Méng", en: "Youthful Folly", enGuide: "You may be learning in the dark. Ask a clear question, then listen more than you speak.", zhGuide: "你可能还在摸索。先问一个清楚的问题，然后多听少说。" },
  { n: 5, zh: "需", pinyin: "Xū", en: "Waiting", enGuide: "The moment is not ripe. Use the pause to prepare, eat, rest, and keep your nerve.", zhGuide: "时机尚未成熟。用这段等待来准备、吃饭、休息，并稳住心神。" },
  { n: 6, zh: "讼", pinyin: "Sòng", en: "Conflict", enGuide: "A dispute wants a winner. Look for the point you can settle, and the point that is not worth the cost.", zhGuide: "争执容易变成争输赢。找出可以了结的一点，以及不值得付出代价的一点。" },
  { n: 7, zh: "师", pinyin: "Shī", en: "The Army", enGuide: "Shared effort needs a clear aim and a fair lead. Check whether the people involved know why they are here.", zhGuide: "共同行动需要清楚的目标和公正的带领。确认相关的人是否知道自己为何在此。" },
  { n: 8, zh: "比", pinyin: "Bǐ", en: "Holding Together", enGuide: "Belonging is built by showing up. Choose the circle you can actually keep faith with.", zhGuide: "归属感来自持续出现。选择一个你真正能守信的圈子。" },
  { n: 9, zh: "小畜", pinyin: "Xiǎo Chù", en: "Small Taming", enGuide: "Small restraints are gathering. Tend the details you can influence and let the larger weather pass.", zhGuide: "细小的约束正在聚集。照料你能影响的细节，让更大的风波过去。" },
  { n: 10, zh: "履", pinyin: "Lǚ", en: "Treading", enGuide: "You are walking close to power or risk. Courtesy and careful steps matter more than display.", zhGuide: "你正走在力量或风险旁边。礼貌和谨慎的步伐，比炫耀更重要。" },
  { n: 11, zh: "泰", pinyin: "Tài", en: "Peace", enGuide: "Heaven and earth meet. Enjoy the ease, and remember that open times still need tending.", zhGuide: "天地相交，较为通畅。享受这份轻松，也记得顺遂时仍需照料。" },
  { n: 12, zh: "否", pinyin: "Pǐ", en: "Standstill", enGuide: "The way feels blocked. Withdraw a little, keep your integrity, and do not force a closed door.", zhGuide: "道路感觉受阻。稍稍退开，守住自己，不要硬推一扇关着的门。" },
  { n: 13, zh: "同人", pinyin: "Tóng Rén", en: "Fellowship", enGuide: "Look beyond your usual circle. Shared purpose grows when people meet in the open.", zhGuide: "把目光放到熟悉的圈子之外。人们在公开处相遇时，共同的目标才会生长。" },
  { n: 14, zh: "大有", pinyin: "Dà Yǒu", en: "Great Possession", enGuide: "Much is in your hands. Use it generously, and do not confuse abundance with permission to ignore others.", zhGuide: "你手中有许多资源。慷慨地使用，不要把丰盛当成可以忽视他人的许可。" },
  { n: 15, zh: "谦", pinyin: "Qiān", en: "Modesty", enGuide: "A quieter stance opens doors. Let the work speak, and leave room for other people.", zhGuide: "放低姿态反而开门。让事情本身说话，也给别人留出位置。" },
  { n: 16, zh: "豫", pinyin: "Yù", en: "Enthusiasm", enGuide: "Energy wants to move. Share the lift, and do not spend it all on the first rush.", zhGuide: "能量想要流动。分享这份振奋，不要在第一波冲动里耗尽。" },
  { n: 17, zh: "随", pinyin: "Suí", en: "Following", enGuide: "Follow what is timely, not what is loud. Check that you still choose, even while you adapt.", zhGuide: "跟随合时的事物，而不是最响的声音。即使在适应，也确认自己仍在选择。" },
  { n: 18, zh: "蛊", pinyin: "Gǔ", en: "Work on the Decayed", enGuide: "Something old needs repair. Name the neglected part, then do one honest piece of the work.", zhGuide: "有些旧事需要修补。说出被忽略的部分，然后踏实做其中一件。" },
  { n: 19, zh: "临", pinyin: "Lín", en: "Approach", enGuide: "Something is drawing near. Meet it with attention, before the chance becomes a demand.", zhGuide: "有事物正在靠近。在机会变成催促之前，先用注意力去迎接。" },
  { n: 20, zh: "观", pinyin: "Guān", en: "Contemplation", enGuide: "Step back and look. What you notice now may matter more than what you do next.", zhGuide: "退后一步去看。此刻你注意到的，可能比下一步行动更重要。" },
  { n: 21, zh: "噬嗑", pinyin: "Shì Kè", en: "Biting Through", enGuide: "An obstacle sits between you and clarity. Deal with it directly, without cruelty.", zhGuide: "有障碍挡在你和清楚之间。直接处理它，但不要刻薄。" },
  { n: 22, zh: "贲", pinyin: "Bì", en: "Grace", enGuide: "Form and beauty have a place. Ask whether the polish serves the substance, or hides it.", zhGuide: "形式与美感有其位置。问问修饰是在服务实质，还是在遮盖实质。" },
  { n: 23, zh: "剥", pinyin: "Bō", en: "Splitting Apart", enGuide: "A structure is wearing thin. Keep what is sound, and do not cling to the peeling layer.", zhGuide: "结构正在变薄。留下仍然结实的部分，不要抓住正在剥落的表层。" },
  { n: 24, zh: "复", pinyin: "Fù", en: "Return", enGuide: "A turning point back toward yourself. One small return is enough to begin again.", zhGuide: "这是回到自己的转折。一次小小的回归，就足以重新开始。" },
  { n: 25, zh: "无妄", pinyin: "Wú Wàng", en: "Innocence", enGuide: "Act without a hidden scheme. Unexpected events ask for honesty more than control.", zhGuide: "行动时不要暗藏算计。意外之事更需要诚实，而不是控制。" },
  { n: 26, zh: "大畜", pinyin: "Dà Chù", en: "Great Taming", enGuide: "Great strength needs a vessel. Store, study, and wait until the force can be used well.", zhGuide: "强大的力量需要容器。先积蓄、学习，等到力量能被好好使用。" },
  { n: 27, zh: "颐", pinyin: "Yí", en: "Nourishment", enGuide: "Watch what you take in: food, words, company. Nourish what you want to become.", zhGuide: "留意你摄入的东西：食物、言语、相处的人。滋养你想成为的样子。" },
  { n: 28, zh: "大过", pinyin: "Dà Guò", en: "Great Exceeding", enGuide: "The load is unusual. Seek extra support, and do not pretend the beam is not bending.", zhGuide: "负担超出平常。寻求额外支持，不要假装横梁没有弯曲。" },
  { n: 29, zh: "坎", pinyin: "Kǎn", en: "The Abysmal Water", enGuide: "You are in repeated difficulty. Keep moving through, one honest step at a time.", zhGuide: "你处在反复的困难中。一步一步、诚实地走过去。" },
  { n: 30, zh: "离", pinyin: "Lí", en: "The Clinging Fire", enGuide: "Clarity depends on what you attach to. Choose a light that does not burn the house.", zhGuide: "清明取决于你依附什么。选择一种不会烧掉房子的光。" },
  { n: 31, zh: "咸", pinyin: "Xián", en: "Influence", enGuide: "Feeling moves first. Notice the pull, then decide how you want to respond.", zhGuide: "感受先于行动。察觉那股吸引，再决定你要如何回应。" },
  { n: 32, zh: "恒", pinyin: "Héng", en: "Duration", enGuide: "Lasting things are kept by rhythm, not by strain. Return to the practice that still fits.", zhGuide: "长久之物靠节奏维持，而不是靠硬撑。回到仍然适合你的练习。" },
  { n: 33, zh: "遁", pinyin: "Dùn", en: "Retreat", enGuide: "A timely withdrawal protects what matters. Leaving is sometimes the most responsible move.", zhGuide: "适时退避能保护重要的东西。离开有时是最负责任的一步。" },
  { n: 34, zh: "大壮", pinyin: "Dà Zhuàng", en: "Great Power", enGuide: "Strength is available. Use it with restraint, or it will spend itself on the wrong wall.", zhGuide: "力量已经可用。有节制地使用，否则它会撞上不该撞的墙。" },
  { n: 35, zh: "晋", pinyin: "Jìn", en: "Progress", enGuide: "Light is rising. Move forward in daylight, and let others see the work.", zhGuide: "光正在升起。在明处前进，也让别人看见这项工作。" },
  { n: 36, zh: "明夷", pinyin: "Míng Yí", en: "Darkening of the Light", enGuide: "Keep your inner light quiet for a while. Protect clarity until it is safer to show it.", zhGuide: "暂时把内在的光收好。在更安全之前，先保护这份清明。" },
  { n: 37, zh: "家人", pinyin: "Jiā Rén", en: "The Family", enGuide: "The nearest circle sets the tone. Speak plainly at home, and keep the small promises.", zhGuide: "最近的圈子决定气氛。在亲近的人面前把话说清楚，并守住小小的承诺。" },
  { n: 38, zh: "睽", pinyin: "Kuí", en: "Opposition", enGuide: "Views pull apart. Look for the small likeness that still lets you stay in the same room.", zhGuide: "看法正在分开。找出仍能让你们同处一室的那一点相似。" },
  { n: 39, zh: "蹇", pinyin: "Jiǎn", en: "Obstruction", enGuide: "The path is awkward. Turn toward help, and do not shame yourself for needing it.", zhGuide: "道路并不顺。转向可以求助的人，不要因为需要帮助而责怪自己。" },
  { n: 40, zh: "解", pinyin: "Xiè", en: "Deliverance", enGuide: "Tension can loosen now. Forgive what can be forgiven, and put the rest down.", zhGuide: "紧张可以松开了。能原谅的就原谅，其余的放下。" },
  { n: 41, zh: "损", pinyin: "Sǔn", en: "Decrease", enGuide: "Less can restore balance. Give up a surplus so the essential thing can breathe.", zhGuide: "减少可以恢复平衡。放下多余，让真正重要的事得以呼吸。" },
  { n: 42, zh: "益", pinyin: "Yì", en: "Increase", enGuide: "Help is circulating. Receive it, and pass some of it on.", zhGuide: "帮助正在流动。接受它，也把一部分传递出去。" },
  { n: 43, zh: "夬", pinyin: "Guài", en: "Breakthrough", enGuide: "A decision wants to be spoken. Be firm, and do not turn resolve into attack.", zhGuide: "有个决定需要说出口。坚定，但不要把决心变成攻击。" },
  { n: 44, zh: "姤", pinyin: "Gòu", en: "Coming to Meet", enGuide: "Something unexpected arrives. Meet it with awareness before it takes the whole room.", zhGuide: "意外的事物来到面前。在它占满整个空间之前，先清醒地迎接。" },
  { n: 45, zh: "萃", pinyin: "Cuì", en: "Gathering Together", enGuide: "People and resources collect. Give the gathering a purpose, or it will scatter.", zhGuide: "人和资源正在汇聚。给这次聚集一个目的，否则它会散去。" },
  { n: 46, zh: "升", pinyin: "Shēng", en: "Pushing Upward", enGuide: "Growth is gradual. Keep climbing without despising the lower steps.", zhGuide: "生长是渐进的。继续向上，也不要轻视下面的台阶。" },
  { n: 47, zh: "困", pinyin: "Kùn", en: "Oppression", enGuide: "Resources feel tight. Speak less, keep faith with yourself, and wait for a wider breath.", zhGuide: "资源感觉紧。少说一点，守住自己，等待一口气能喘得更开。" },
  { n: 48, zh: "井", pinyin: "Jǐng", en: "The Well", enGuide: "The source is still there. Repair the bucket, and share the water without muddying it.", zhGuide: "源头还在。修好水桶，分享井水，也不要把水搅浑。" },
  { n: 49, zh: "革", pinyin: "Gé", en: "Revolution", enGuide: "A change of skin is due. Make it when the old form truly no longer holds.", zhGuide: "该换一层皮了。等到旧的形式确实撑不住时，再做这个改变。" },
  { n: 50, zh: "鼎", pinyin: "Dǐng", en: "The Cauldron", enGuide: "Raw material can become a meal. Tend the vessel, the fire, and the people you feed.", zhGuide: "生的材料可以成为一餐。照料容器、火候，以及你要喂养的人。" },
  { n: 51, zh: "震", pinyin: "Zhèn", en: "The Arousing Thunder", enGuide: "A shock wakes you. After the startle, choose the next action with a steady hand.", zhGuide: "震动把你唤醒。惊吓之后，用稳定的手选择下一步。" },
  { n: 52, zh: "艮", pinyin: "Gèn", en: "Keeping Still", enGuide: "Stop. Stillness is not failure; it is how the mountain keeps its shape.", zhGuide: "停下来。静止不是失败，山就是这样保持形状的。" },
  { n: 53, zh: "渐", pinyin: "Jiàn", en: "Development", enGuide: "Advance like a tree: slowly, in season, with roots. Do not skip the middle.", zhGuide: "像树一样前进：缓慢、合时、有根。不要跳过中间。" },
  { n: 54, zh: "归妹", pinyin: "Guī Mèi", en: "The Marrying Maiden", enGuide: "A bond is forming on uneven terms. Ask whether the arrangement honours both people.", zhGuide: "一段关系正在不平等的条件下形成。问问这个安排是否尊重双方。" },
  { n: 55, zh: "丰", pinyin: "Fēng", en: "Abundance", enGuide: "The noon light is full. Use the brightness, and prepare for the hour when it softens.", zhGuide: "正午的光很满。使用这份明亮，也准备光线变柔的时刻。" },
  { n: 56, zh: "旅", pinyin: "Lǚ", en: "The Wanderer", enGuide: "You are between places. Travel light, stay courteous, and do not unpack as if you had arrived.", zhGuide: "你正走在两地之间。轻装、有礼，不要把行囊摊开得像已经安顿。" },
  { n: 57, zh: "巽", pinyin: "Xùn", en: "The Gentle Wind", enGuide: "Influence works by persistence, not blast. Repeat the quiet instruction until it lands.", zhGuide: "影响来自持续，而不是猛吹。把轻声的提醒重复到它落地。" },
  { n: 58, zh: "兑", pinyin: "Duì", en: "The Joyous Lake", enGuide: "Joy wants company. Speak kindly, and do not trade honesty for easy cheer.", zhGuide: "喜悦需要同伴。温和地说话，不要用轻易的热闹换掉诚实。" },
  { n: 59, zh: "涣", pinyin: "Huàn", en: "Dispersion", enGuide: "What was frozen can melt. Let stiffness dissolve, then gather people around a shared centre.", zhGuide: "冻结的东西可以融化。让僵硬散开，再把人聚到一个共同的中心。" },
  { n: 60, zh: "节", pinyin: "Jié", en: "Limitation", enGuide: "A boundary makes the form. Set a limit you can keep, not a punishment.", zhGuide: "界限让事物成形。定一个你守得住的限度，而不是一种惩罚。" },
  { n: 61, zh: "中孚", pinyin: "Zhōng Fú", en: "Inner Truth", enGuide: "Trust starts inside. Say the true thing, even if it is small.", zhGuide: "信任从内心开始。把真实的话说出来，即使它很小。" },
  { n: 62, zh: "小过", pinyin: "Xiǎo Guò", en: "Small Exceeding", enGuide: "Small matters need extra care. Aim slightly lower, and finish the modest task well.", zhGuide: "小事需要格外小心。目标略放低一点，把眼前这件不大的事做好。" },
  { n: 63, zh: "既济", pinyin: "Jì Jì", en: "After Completion", enGuide: "The crossing is done, and disorder can return. Keep watch after the success.", zhGuide: "渡河已经完成，混乱仍可能回来。成功之后继续看守。" },
  { n: 64, zh: "未济", pinyin: "Wèi Jì", en: "Before Completion", enGuide: "The work is almost across. Stay careful at the last step; the far bank is not yet underfoot.", zhGuide: "事情几乎已经渡过。最后一步仍要小心，对岸还没有踩实。" },
];

export const hexagramCopy = (n: number) => HEXAGRAMS[n - 1]!;

export function hexagramGuide(n: number, lang: string) {
  const h = hexagramCopy(n);
  const zh = lang === "zh-hans" || lang === "zh-hant";
  return {
    name: zh ? h.zh : h.en,
    alt: zh ? `${h.en} · ${h.pinyin}` : `${h.zh} · ${h.pinyin}`,
    guide: zh ? h.zhGuide : h.enGuide,
  };
}
