// Recherche dans le dApp Store en français : ouvre les catégories qui contiennent une réponse
const cats = [...document.querySelectorAll("[data-cat]")];
const search = document.querySelector("[data-app-search]");
const empty = document.querySelector("[data-app-empty]");
const countEl = document.querySelector("[data-app-count]");
const resetBtn = document.querySelector("[data-app-reset]");
const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const depart = countEl.textContent;
const ouvertes = cats.map((c) => c.open);

function apply() {
  const q = plain(search.value.trim());
  let shown = 0;
  cats.forEach((cat, n) => {
    const dansTitre = q && plain(cat.querySelector("summary h3").textContent).includes(q);
    let inCat = 0;
    for (const card of cat.querySelectorAll(".card")) {
      const hit = !q || dansTitre || plain(card.textContent).includes(q);
      card.hidden = !hit;
      if (hit) inCat++;
    }
    cat.hidden = inCat === 0;
    cat.open = q ? inCat > 0 : ouvertes[n];
    shown += inCat;
  });
  empty.hidden = shown > 0;
  countEl.textContent = q ? `${shown} ${shown > 1 ? "apps trouvées" : "app trouvée"} pour « ${search.value.trim()} »` : depart;
  resetBtn.hidden = !q;
}

resetBtn.addEventListener("click", () => {
  search.value = "";
  apply();
  search.focus();
});
search.addEventListener("input", apply);
