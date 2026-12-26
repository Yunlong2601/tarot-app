export type ExportCard = { name: string; up: string; rev: string };

export type ExportDraft = {
  question: string;
  impression: string;
  reflection: string;
  cards: { id: string | null; reversed: boolean }[];
};

export type ExportCopy = {
  title: string;
  question: string;
  impression: string;
  reflection: string;
  selectCard: string;
  practiceHint: string;
  disclaimer: string;
  upright: string;
  reversed: string;
};

export function reflectionText(
  copy: ExportCopy,
  spreadName: string,
  positions: string[],
  draft: ExportDraft,
  cards: Record<string, ExportCard>,
  connections: string[],
) {
  const lines = [
    copy.title,
    spreadName,
    "",
    `${copy.question}: ${draft.question}`,
    `${copy.impression}: ${draft.impression}`,
    "",
    ...draft.cards.map((pick, i) => {
      const card = pick.id ? cards[pick.id] : undefined;
      const body = card ? `${card.name} — ${pick.reversed ? copy.reversed : copy.upright}\n${pick.reversed ? card.rev : card.up}` : copy.selectCard;
      return `${i + 1}. ${positions[i]}: ${body}`;
    }),
    "",
    ...connections,
    "",
    `${copy.reflection}:\n${draft.reflection}`,
    "",
    copy.practiceHint,
    copy.disclaimer,
  ];
  return lines.join("\n");
}

export function reflectionMarkdown(
  copy: ExportCopy,
  spreadName: string,
  positions: string[],
  draft: ExportDraft,
  cards: Record<string, ExportCard>,
  connections: string[],
) {
  const cardBlocks = draft.cards.map((pick, i) => {
    const card = pick.id ? cards[pick.id] : undefined;
    if (!card) return `### ${i + 1}. ${positions[i]}\n\n_${copy.selectCard}_`;
    const orientation = pick.reversed ? copy.reversed : copy.upright;
    const meaning = pick.reversed ? card.rev : card.up;
    return `### ${i + 1}. ${positions[i]}\n\n**${card.name}** · ${orientation}\n\n${meaning}`;
  });
  return [
    `# ${copy.title}`,
    "",
    `**${spreadName}**`,
    "",
    `## ${copy.question}`,
    "",
    draft.question || "—",
    "",
    `## ${copy.impression}`,
    "",
    draft.impression || "—",
    "",
    "## Cards",
    "",
    ...cardBlocks.flatMap((block) => [block, ""]),
    ...(connections.length ? ["## Connections", "", ...connections, ""] : []),
    `## ${copy.reflection}`,
    "",
    draft.reflection || "—",
    "",
    "---",
    "",
    copy.practiceHint,
    "",
    copy.disclaimer,
    "",
  ].join("\n");
}
