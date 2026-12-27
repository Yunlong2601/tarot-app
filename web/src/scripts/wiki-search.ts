const root = document.querySelector<HTMLElement>("[data-wiki-search]");
if (root) {
  const input = root.querySelector<HTMLInputElement>("[data-wiki-query]");
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-wiki-filter]")];
  const cards = [...document.querySelectorAll<HTMLElement>("[data-wiki-card]")];
  const count = root.querySelector<HTMLElement>("[data-wiki-count]");
  const empty = root.querySelector<HTMLElement>("[data-wiki-empty]");
  const template = count?.dataset.template ?? "{n}";
  let practice = "all";

  const haystack = (card: HTMLElement) => (card.dataset.search ?? "").toLowerCase();

  const apply = () => {
    const query = (input?.value ?? "").trim().toLowerCase();
    const tokens = query.split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const matchesPractice = practice === "all" || card.dataset.practice === practice;
      const text = haystack(card);
      const matchesQuery = tokens.every((token) => text.includes(token));
      const visible = matchesPractice && matchesQuery;
      card.hidden = !visible;
      if (visible) shown++;
    }
    if (count) count.textContent = template.replace("{n}", String(shown));
    if (empty) empty.hidden = shown !== 0;
  };

  input?.addEventListener("input", apply);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      practice = button.dataset.wikiFilter ?? "all";
      buttons.forEach((other) => other.setAttribute("aria-pressed", other === button ? "true" : "false"));
      apply();
    });
  });
  apply();
}
