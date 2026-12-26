// Build-time only: keep filesystem-backed shared data out of the browser bundle.
import { APP_SPREADS, cardIds, slug, spreadIds } from './data';
import { firstSentence, i18n, LEARN_SLUGS, type Locale } from '../i18n';
import { BASE } from '../config';
import { CARD_REFERENCE_ALIASES } from './workspace';
import type { SearchEntry } from './search';

const searchAliases: Partial<Record<string, readonly string[]>> = {
  cups_queen: ['qoc'],
  cups_king: ['koc'],
  ...CARD_REFERENCE_ALIASES,
};

export function buildSearchIndex(locale: Locale): SearchEntry[] {
  const L = i18n(locale), english = i18n('en');
  return [
    ...cardIds.map(id => ({id, type:'cards' as const, title:L.cards[id]!.name,
      href:L.url(`cards/${slug(id)}`), description:firstSentence(L.cards[id]!.upright),
      keywords:[id, english.cards[id]!.name, ...L.cards[id]!.keywords, ...english.cards[id]!.keywords], aliases:[english.cards[id]!.name, ...(searchAliases[id] ?? [])], image:`${BASE}cards/art/${id}.jpg`})),
    ...spreadIds.map(id => ({id, type:'spreads' as const, title:L.content.spreads[id].name,
      href:L.url(`spreads/${slug(id)}`), description:L.content.spreads[id].blurb,
      keywords:[id, english.content.spreads[id].name, ...L.content.spreads[id].positions], aliases:[english.content.spreads[id].name], diagram:APP_SPREADS[id].layout})),
    ...LEARN_SLUGS.map(id => ({id, type:'learn' as const, title:L.learn.guides[id].title,
      href:L.url(`learn/${id}`), description:L.learn.guides[id].description,
      keywords:[id, english.learn.guides[id].title], aliases:[english.learn.guides[id].title]})),
    {id:'connected-reading',type:'learn' as const,title:L.growth.exampleTitle,href:L.url('learn/connected-reading'),description:L.growth.exampleLead,keywords:['connect cards',english.growth.exampleTitle]},
    {id:'blog',type:'learn' as const,title:L.funnel.blogH1,href:L.url('blog'),description:L.funnel.blogLead,keywords:['journal','blog',english.funnel.blogH1]},
    {id:'pro',type:'learn' as const,title:L.funnel.proH1,href:L.url('pro'),description:L.funnel.proLead,keywords:['pro pack','journal',english.funnel.proH1]},
  ];
}
