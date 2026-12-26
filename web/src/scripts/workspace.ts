import { createReadingDesk } from '../lib/reading-desk';
import type { DeskCopy } from '../i18n/reading-desk';
import type { SpreadPoint } from '../lib/spread-stage';
import { DRAW_TRANSFER_KEY, readDrawTransfer } from '../lib/draw-transfer';
import type { DrawCopy } from '../i18n/draw';
import { connectionPairs, changeSpread, losesCards, blank, validDraft, sameDraft, hasWork, setPick, movePick, STORAGE_KEY, saveDraft, type Draft, type Spread } from '../lib/workspace';
import { createCardPicker } from '../lib/card-picker';
import { openDialog, setupDialog } from '../lib/dialogs';
import type interactionCopy from '../i18n/en/interactions.json';
import { applyExample } from '../lib/example';
import type growth from '../i18n/en/growth.json';
import type journey from '../i18n/en/journey.json';
import { fill } from '../i18n/fill';
import type { ReaderCard } from '../lib/data';
import type en from '../i18n/en/workspace.json';
import type funnel from '../i18n/en/funnel.json';
import { reflectionMarkdown } from '../lib/workspace-export';
type Config = { desk:DeskCopy; draw:DrawCopy; i: typeof interactionCopy; j: typeof journey; g: typeof growth; f: typeof funnel; deck: (ReaderCard & {englishName:string})[]; spreads: (Spread & {layout?:SpreadPoint[]})[]; w: typeof en; base: string; cardsUrl: string; up: string; rev: string; more: string };
for (const root of document.querySelectorAll<HTMLElement>('[data-workspace]')) {
  void (async () => {
  const cfg: Config = JSON.parse(root.dataset.config!);
  const { w, j } = cfg;
  root.hidden = false;
  const loading=document.querySelector<HTMLElement>('[data-workspace-loading]');
  const find = <T extends HTMLElement>(q: string) => root.querySelector<T>(q)!;
  const spread = find<HTMLSelectElement>('[data-spread]');
  const question = find<HTMLTextAreaElement>('[data-question]');
  const impression = find<HTMLTextAreaElement>('[data-impression]');
  const reflection = find<HTMLTextAreaElement>('[data-reflection]');
  const status = find<HTMLElement>('[data-status]');
  const draftStatus = find<HTMLElement>('[data-draft-status]');
  const slots = find<HTMLElement>('[data-slots]');
  const meanings = find<HTMLElement>('[data-meanings]');
  function confirmOverwrite(message:string,label:string):Promise<boolean> {
    const dialog=find<HTMLDialogElement>('[data-overwrite-dialog]');
    find<HTMLElement>('[data-overwrite-message]').textContent=message;
    const confirm=find<HTMLButtonElement>('[data-overwrite-confirm]');confirm.textContent=label;
    return new Promise(resolve=>{
      let accepted=false;
      const finish=(value:boolean)=>{accepted=value;dialog.close();};
      dialog.addEventListener('close',()=>resolve(accepted),{once:true});
      find<HTMLButtonElement>('[data-overwrite-cancel]').onclick=()=>finish(false);
      confirm.onclick=()=>finish(true);
      dialog.oncancel=event=>{event.preventDefault();finish(false);};
      openDialog(dialog);
      find<HTMLButtonElement>('[data-overwrite-cancel]').focus();
    });
  }
  setupDialog(find<HTMLDialogElement>('[data-overwrite-dialog]'));
  const draftKey = `${STORAGE_KEY}-draft`;
  const ids = cfg.deck.map(c => c.id);
  const currentSpread = () => cfg.spreads.find(s => s.id === draft.spread)!;
  let draft: Draft = blank(cfg.spreads.find(s => s.id === 'three')!);
  const openPicker=createCardPicker(find<HTMLDialogElement>('#card-picker'),cfg.deck,cfg.i,()=>draft,(index,id,reversed)=>{
    if(setPick(draft,index,id,reversed)){desk.select(index);persistDraft();renderSlots(index,'select');}
  });
  const desk=createReadingDesk(root,cfg,()=>draft,(index,trigger)=>openPicker(index,trigger));
  function writingState() {
    [question,impression,reflection].forEach((input,index)=>{
      input.style.height='auto';
      const line=parseFloat(getComputedStyle(input).lineHeight)||24;
      input.style.height=`${Math.min(Math.max(input.scrollHeight,line*(index===0?2:3)+24),line*6+24)}px`;
      const counter=find<HTMLElement>(`[data-counter-for="${['question','impression','reflection'][index]}"]`);
      counter.hidden=input.value.length<4000;counter.textContent=fill(cfg.i.counter,{n:input.value.length,total:5000});
    });
  }
  function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', cls = '') {
    const e = document.createElement(tag); e.textContent = text; e.className = cls; return e;
  }
  function fields() { draft.question = question.value; draft.impression = impression.value; draft.reflection = reflection.value; }
  function persistDraft() {
    fields();
    try { if (saveDraft(sessionStorage, draftKey, draft)) { draftStatus.textContent=hasWork(draft)?cfg.i.draftKept:'';return true; } }
    catch {}
    draftStatus.textContent = w.storageError; return false;
  }
  function hydrate() { spread.value = draft.spread; question.value = draft.question; impression.value = draft.impression; reflection.value = draft.reflection; renderSlots(); writingState(); }
  function renderSlots(focusIndex?: number, action?: string) {
    slots.replaceChildren();
    const positions = currentSpread().positions;
    draft.cards.forEach((p, i) => {
      const fieldset = el('fieldset', '', 'card-slot');
      fieldset.append(el('legend', `${i + 1}. ${positions[i]}`));
      const pick=el('button','','card-pick-trigger');pick.type='button';pick.dataset.pick=String(i);pick.setAttribute('aria-haspopup','dialog');
      const chosen=cfg.deck.find(c=>c.id===p.id);fieldset.dataset.selected=String(!!chosen);
      if(focusIndex===i&&action==='select')pick.classList.add('card-placed');
      const image=el('img');image.loading='lazy';image.src=chosen?`${cfg.base}cards/art/${chosen.id}.jpg`:`${cfg.base}ritual-card-back.svg`;image.alt='';image.width=62;image.height=106;image.classList.toggle('reversed-art',!!chosen&&p.reversed);
      const text=el('span');text.append(el('small',cfg.i.pickerTitle),el('strong',chosen?.name??w.selectCard),el('small',chosen?(p.reversed?cfg.rev:cfg.up):cfg.i.pickerHelp));
      pick.append(image,text,el('span',chosen?'✓':'↗'));pick.onclick=()=>openPicker(i,pick);fieldset.append(pick);
      const reverseLabel = el('label', '', 'check-label'); const check = el('input'); check.type = 'checkbox'; check.checked = p.reversed; check.dataset.reverse = String(i);
      check.onchange = () => { setPick(draft, i, p.id, check.checked); persistDraft(); renderSlots(i, 'reverse'); };
      reverseLabel.append(check, document.createTextNode(cfg.rev)); fieldset.append(reverseLabel);
      const actions = el('div', '', 'action-row');
      [-1, 1].forEach(delta => { const button = el('button', delta < 0 ? w.moveUp : w.moveDown, 'btn btn-ghost btn-sm'); button.type = 'button'; button.disabled = i + delta < 0 || i + delta >= draft.cards.length; button.dataset.move = String(delta); button.onclick = () => { movePick(draft, i, delta); persistDraft(); renderSlots(i + delta, String(delta)); }; actions.append(button); });
      fieldset.append(actions); slots.append(fieldset);
    });
    renderMeanings();
    if (focusIndex !== undefined) {
      const fieldset = slots.children[focusIndex];
      const selector = action === 'select' ? '[data-pick]' : action === 'reverse' ? '[data-reverse]' : `[data-move="${action}"]`;
      const target = fieldset?.querySelector<HTMLElement>(`${selector}:not(:disabled)`)
        ?? fieldset?.querySelector<HTMLElement>('[data-pick]');
      if (find<HTMLDetailsElement>('[data-card-editor]').open) target?.focus();
      else desk.focus(focusIndex);
    }
  }
  function renderMeanings() {
    find<HTMLElement>("[data-ready]").textContent=fill(j.ready,{n:draft.cards.filter(p=>p.id).length,total:draft.cards.length});
    meanings.replaceChildren();
    const selected = draft.cards.map((p, i) => ({ p, i, c: cfg.deck.find(c => c.id === p.id) })).filter(x => x.c);
    for (const { p, i, c: card } of selected) {
      const c = card!;
      const panel = el('article', '', 'panel reference-card');panel.dataset.position=String(i);panel.id=`reading-card-${i}`;panel.tabIndex=-1;
      const img = el('img'); img.loading = 'lazy'; img.src = `${cfg.base}cards/art/${c.id}.jpg`; img.alt = c.name; img.width = 150; img.height = 257; img.classList.toggle('reversed-art', p.reversed);
      const body = el('div');
      body.append(el('p', `${i + 1}. ${currentSpread().positions[i]}`, 'eyebrow'), el('h3', c.name), el('p', p.reversed ? cfg.rev : cfg.up, 'muted'), el('p', p.reversed ? c.rev : c.up));
      const prompt = el('details'); prompt.append(el('summary', w.practice));
      prompt.append(el('p', fill(w.positionPrompt, { position: currentSpread().positions[i]! })), el('p', p.reversed ? c.revQ : c.upQ));
      const link = el('a', cfg.more); link.href = `${cfg.cardsUrl}/${c.slug}${p.reversed ? '?orientation=reversed#card-meanings' : ''}`;
      body.append(prompt, link); panel.append(img, body); meanings.append(panel);
    }
    desk.render();
  }
  function positionLabel(index:number) {
    const pick=draft.cards[index]!; const card=cfg.deck.find(c=>c.id===pick.id)!;
    return `${index+1}. ${currentSpread().positions[index]} — ${card.name} (${pick.reversed ? cfg.rev : cfg.up})`;
  }
  function pairPrompt(first:number,second:number) {
    return fill(w.connectionPrompt,{first:cfg.deck.find(c=>c.id===draft.cards[first]!.id)!.name,second:cfg.deck.find(c=>c.id===draft.cards[second]!.id)!.name});
  }
  function connectionText() {
    const pairs=connectionPairs(draft);
    return pairs.length ? [w.connections,j.connectionIntro,...pairs.flatMap(([a,b])=>[`${positionLabel(a)} → ${positionLabel(b)}`,pairPrompt(a,b)]),j.wholeSpread] : [];
  }
  function text() {
    fields();
    const s = currentSpread();
    return [w.title, s.name, '', `${w.question}: ${draft.question}`, `${w.impression}: ${draft.impression}`, '', ...draft.cards.map((p, i) => { const c = cfg.deck.find(c => c.id === p.id); return `${i + 1}. ${s.positions[i]}: ${c ? `${c.name} — ${p.reversed ? cfg.rev : cfg.up}\n${p.reversed ? c.rev : c.up}` : w.selectCard}`; }), '', ...connectionText(), '', `${w.reflection}:\n${draft.reflection}`, '', w.practiceHint, w.disclaimer].join('\n');
  }
  function markdown() {
    fields();
    const s = currentSpread();
    const cards = Object.fromEntries(cfg.deck.map(c => [c.id, { name: c.name, up: c.up, rev: c.rev }]));
    return reflectionMarkdown({ title: w.title, question: w.question, impression: w.impression, reflection: w.reflection, selectCard: w.selectCard, practiceHint: w.practiceHint, disclaimer: w.disclaimer, upright: cfg.up, reversed: cfg.rev }, s.name, s.positions, draft, cards, connectionText());
  }
  function download(name: string, body: string, type: string) {
    const url = URL.createObjectURL(new Blob([body], { type })); const a = el('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function selectSpread(next: Spread) {
    fields();
    if (losesCards(draft,next) && !await confirmOverwrite(j.shrinkWarning,next.name)) {
      spread.value=draft.spread; status.textContent=j.cancelled; return;
    }
    draft=changeSpread(draft,next); hydrate(); if(persistDraft()) status.textContent=j.spreadKept;
  }
  spread.onchange = async () => { await selectSpread(cfg.spreads.find(s=>s.id===spread.value)!); };
  [question, impression, reflection].forEach(input => input.addEventListener('input', ()=>{input.setCustomValidity('');input.removeAttribute('aria-invalid');writingState();persistDraft();}));
  root.querySelectorAll<HTMLButtonElement>('[data-question-prompt]').forEach(button=>button.onclick=()=>{
    const start=question.selectionStart??question.value.length,end=question.selectionEnd??start;
    if(question.value.length-(end-start)+button.dataset.questionPrompt!.length>5000){
      question.setCustomValidity(cfg.i.limitError);question.setAttribute('aria-invalid','true');draftStatus.textContent=cfg.i.limitError;question.focus();question.reportValidity();return;
    }
    question.setRangeText(button.dataset.questionPrompt!,start,end,'end');
    question.dispatchEvent(new Event('input'));question.focus();
  });
  find<HTMLButtonElement>('[data-skip]').onclick = () => desk.focus(0);
  find<HTMLButtonElement>('[data-save]').onclick = async () => {
    fields();
    const invalid=[question,impression,reflection].find(input=>!input.checkValidity());if(invalid){invalid.focus();invalid.reportValidity();return;}
    try {
      let old:unknown=null;try{old=JSON.parse(localStorage.getItem(STORAGE_KEY)??'null');}catch{}
      if(validDraft(old,cfg.spreads,ids) && !sameDraft(old,draft) && !await confirmOverwrite(j.saveWarning,w.save)){status.textContent=j.cancelled;return;}
      status.textContent=saveDraft(localStorage,STORAGE_KEY,draft)?w.saved:w.storageError;
    }catch{status.textContent=w.storageError;}
  };
  find<HTMLButtonElement>('[data-restore]').onclick = async () => {
    try { const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'); if (!validDraft(saved, cfg.spreads, ids)) { status.textContent = w.invalid; return; } fields(); if(hasWork(draft) && !sameDraft(draft,saved) && !await confirmOverwrite(j.restoreWarning,w.restore)){status.textContent=j.cancelled;return;} draft = saved; hydrate(); persistDraft(); status.textContent = w.restored; }
    catch { status.textContent = w.invalid; }
  };
  find<HTMLButtonElement>('[data-delete]').onclick = () => {
    try { localStorage.removeItem(STORAGE_KEY); sessionStorage.removeItem(draftKey); draft = blank(currentSpread()); hydrate(); draftStatus.textContent = ''; status.textContent = w.deleted; }
    catch { status.textContent = w.storageError; }
  };
  find<HTMLButtonElement>('[data-copy]').onclick = async () => { try { await navigator.clipboard.writeText(text()); status.textContent = w.copied; } catch { status.textContent = w.copyError; } };
  find<HTMLButtonElement>('[data-export]').onclick = () => {
    download('shentarot-reflection.txt', text(), 'text/plain;charset=utf-8'); status.textContent = w.exported;
  };
  find<HTMLButtonElement>('[data-export-md]').onclick = () => {
    download('shentarot-reflection.md', markdown(), 'text/markdown;charset=utf-8'); status.textContent = cfg.f.exportedMarkdown;
  };
  function preparePrint() {
    fields();
    const area = find<HTMLElement>('[data-print-reading]');
    const s = currentSpread();
    const sheet = el('section'); sheet.className = 'sheet';
    sheet.append(el('p', cfg.f.sheetBrand), el('h1', w.title), el('p', s.name));
    sheet.append(el('p', `${w.question}: ${draft.question || '—'}`), el('p', `${w.impression}: ${draft.impression || '—'}`));
    const list = el('ol');
    draft.cards.forEach((pick, i) => {
      const item = el('li');
      const card = cfg.deck.find(c => c.id === pick.id);
      item.append(el('b', s.positions[i] || ''), el('p', card ? `${card.name} — ${pick.reversed ? cfg.rev : cfg.up}` : w.selectCard));
      if (card) item.append(el('p', pick.reversed ? card.rev : card.up));
      list.append(item);
    });
    sheet.append(list, el('p', `${w.reflection}:`), el('p', draft.reflection || '—'), el('p', w.disclaimer), el('p', cfg.f.sheetDisclaimer));
    area.replaceChildren(sheet);
  }
  find<HTMLButtonElement>('[data-print]').onclick = () => { preparePrint(); window.print(); };
  window.addEventListener('beforeprint', preparePrint);
  try { const saved: unknown = JSON.parse(sessionStorage.getItem(draftKey) ?? 'null'); if (validDraft(saved, cfg.spreads, ids)) draft = saved; else if (saved) status.textContent = w.invalid; }
  catch { status.textContent = w.storageError; }
  hydrate();
  // Initialization is complete even when a seed needs the reader's confirmation.
  if (loading) loading.hidden = true;
  // A deep link deliberately seeds slot one without discarding other saved work.
  const params = new URLSearchParams(location.search);
  let transferred = false;
  if (params.get('draw') === '1') {
    let incoming: Draft | null = null;
    try { incoming = readDrawTransfer(sessionStorage, cfg.spreads, ids); } catch {}
    if (incoming) {
      const next = { ...incoming, impression: draft.impression, reflection: draft.reflection };
      if (!hasWork(draft) || sameDraft(draft, next) || await confirmOverwrite(cfg.draw.transferWarning, cfg.draw.continueDraw)) {
        draft = next; transferred = true; status.textContent = cfg.draw.transferLoaded;
      } else status.textContent = j.cancelled;
    } else status.textContent = cfg.draw.transferInvalid;
    try { sessionStorage.removeItem(DRAW_TRANSFER_KEY); } catch {}
  }
  const requestedSpread = cfg.spreads.find(s => s.id === params.get('spread'));
  const card = cfg.deck.find(c => c.id === params.get('card'));
  if (requestedSpread && requestedSpread.id !== draft.spread) {
    await selectSpread(requestedSpread);
  }
  const existing=card ? draft.cards.findIndex(p=>p.id===card.id) : -1;
  const orientation=params.get('orientation');
  if(card && existing>=0 && (orientation==='upright'||orientation==='reversed') && draft.cards[existing]!.reversed!==(orientation==='reversed')) {
    if(await confirmOverwrite(j.orientationWarning,card.name)) { setPick(draft,existing,card.id,orientation==='reversed'); status.textContent=j.orientationUpdated; }
    else status.textContent=j.cancelled;
  }
  if (card && existing<0) {
    const empty = draft.cards.findIndex(p => !p.id);
    if (empty >= 0) setPick(draft, empty, card.id, params.get('orientation') === 'reversed');
    // If full, ask before replacing the first card.
    else if (await confirmOverwrite(w.replaceWarning,card.name)) setPick(draft, 0, card.id, params.get('orientation') === 'reversed');
  }
  const example = params.get('example');
  if (example === 'creative' || example === 'creative-timeline') {
    if (!draft.cards.some(p => p.id) || await confirmOverwrite(cfg.g.exampleWarning,cfg.g.exampleQuestion)) {
      draft = applyExample(draft, cfg.g.exampleQuestion, example === 'creative-timeline' ? 'three' : undefined);
      status.textContent = cfg.g.exampleLoaded;
    } else status.textContent = cfg.g.exampleKept;
  }
  // Consume seed parameters once so refresh/delete cannot re-seed old cards.
  if (params.has('card') || params.has('spread') || params.has('example') || params.has('draw')) history.replaceState(null, '', location.pathname);
  hydrate(); persistDraft();
  if (transferred) {
    const heading = find<HTMLElement>('[data-reference-title]');
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start', behavior: 'instant' });
  } else if (params.get('draw') === '1') spread.focus({ preventScroll: true });
  })().catch(()=>{
    root.hidden = true;
    const loading = document.querySelector<HTMLElement>('[data-workspace-loading]');
    if (loading) loading.hidden = false;
    const failed = document.querySelector<HTMLElement>('[data-workspace-failed]');
    if (failed) failed.hidden = false;
    const pending = document.querySelector<HTMLElement>('[data-workspace-pending]');
    if (pending) pending.hidden = true;
  });
}
