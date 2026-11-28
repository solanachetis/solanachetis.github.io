// Filtres par catégorie, compteur en direct et recherche dans le dApp Store en français
const chips = [...document.querySelectorAll("[data-filter]")];
const cats = [...document.querySelectorAll("[data-cat]")];
const search = document.querySelector("[data-app-search]");
const empty = document.querySelector("[data-app-empty]");
const countEl = document.querySelector("[data-app-count]");
const resetBtn = document.querySelector("[data-app-reset]");
const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
let filtre = "";
let filtreNom = "";

function apply() {
  const q = plain(search.value.trim());
  let shown = 0;
  let visibleCats = 0;
  for (const cat of cats) {
    let inCat = 0;
    for (const card of cat.querySelectorAll(".card")) {
      const hit = (!filtre || cat.dataset.cat === filtre) && (!q || plain(card.textContent).includes(q));
      card.hidden = !hit;
      if (hit) inCat++;
    }
    cat.hidden = inCat === 0;
    if (inCat > 0) visibleCats++;
    shown += inCat;
  }
  empty.hidden = shown > 0;
  if (countEl) {
    const plurApp = shown > 1 ? "apps affichées" : "app affichée";
    if (filtre && q) countEl.textContent = `${shown} ${plurApp} dans « ${filtreNom} » pour « ${search.value.trim()} »`;
    else if (filtre) countEl.textContent = `${shown} ${plurApp} dans « ${filtreNom} »`;
    else if (q) countEl.textContent = `${shown} ${plurApp} pour « ${search.value.trim()} »`;
    else countEl.textContent = `${shown} ${plurApp} dans ${visibleCats} catégories`;
  }
  if (resetBtn) resetBtn.hidden = !filtre && !q;
}

for (const chip of chips) {
  chip.addEventListener("click", () => {
    filtre = chip.dataset.filter;
    filtreNom = chip.textContent.trim();
    for (const c of chips) c.classList.toggle("is-on", c === chip);
    for (const c of chips) c.setAttribute("aria-pressed", String(c === chip));
    apply();
  });
}
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    filtre = "";
    filtreNom = "";
    search.value = "";
    for (const c of chips) {
      const all = c.dataset.filter === "";
      c.classList.toggle("is-on", all);
      c.setAttribute("aria-pressed", String(all));
    }
    apply();
  });
}
search.addEventListener("input", apply);
