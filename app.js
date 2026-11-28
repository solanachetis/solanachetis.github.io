// Recherche et filtres par thème dans le lexique (ignore accents et majuscules)
const search = document.querySelector("[data-search]");
const gchips = [...document.querySelectorAll("[data-gfilter]")];
const entries = [...document.querySelectorAll("[data-gloss] > div")];
const empty = document.querySelector("[data-empty]");
const gcount = document.querySelector("[data-gloss-count]");
const greset = document.querySelector("[data-gloss-reset]");
const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
let gfiltre = "";
let gfiltreNom = "";

function applyGloss() {
  const q = plain(search ? search.value.trim() : "");
  let shown = 0;
  for (const e of entries) {
    const hit = (!gfiltre || e.dataset.theme === gfiltre) && (!q || plain(e.textContent).includes(q));
    e.hidden = !hit;
    if (hit) shown++;
  }
  if (empty) empty.hidden = shown > 0;
  if (gcount) {
    const plur = shown > 1 ? "mots affichés" : "mot affiché";
    if (gfiltre && q) gcount.textContent = `${shown} ${plur} dans « ${gfiltreNom} » pour « ${search.value.trim()} »`;
    else if (gfiltre) gcount.textContent = `${shown} ${plur} dans « ${gfiltreNom} »`;
    else if (q) gcount.textContent = `${shown} ${plur} pour « ${search.value.trim()} »`;
    else gcount.textContent = `${shown} ${plur}`;
  }
  if (greset) greset.hidden = !gfiltre && !q;
}

for (const chip of gchips) {
  chip.addEventListener("click", () => {
    gfiltre = chip.dataset.gfilter;
    gfiltreNom = chip.textContent.trim();
    for (const c of gchips) {
      c.classList.toggle("is-on", c === chip);
      c.setAttribute("aria-pressed", String(c === chip));
    }
    applyGloss();
  });
}
greset?.addEventListener("click", () => {
  gfiltre = "";
  gfiltreNom = "";
  if (search) search.value = "";
  for (const c of gchips) {
    const all = c.dataset.gfilter === "";
    c.classList.toggle("is-on", all);
    c.setAttribute("aria-pressed", String(all));
  }
  applyGloss();
});
search?.addEventListener("input", applyGloss);

// Solana en direct : chiffres publics du réseau via PublicNode
const RPC = "https://solana-rpc.publicnode.com";
const live = document.querySelector(".live");
const tpsEl = document.querySelector("[data-tps]");
const slotEl = document.querySelector("[data-slot]");
const noteEl = document.querySelector("[data-live-note]");
const fr = new Intl.NumberFormat("fr-FR");

async function rpc(method, params = []) {
  const r = await fetch(RPC, {
    signal: AbortSignal.timeout(8000),
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  if (!r.ok) throw new Error("RPC");
  const j = await r.json();
  if (!j.result) throw new Error(j.error?.message || "RPC");
  return j.result;
}

function offline() {
  live.classList.add("is-off");
  noteEl.textContent = "Chiffres en direct indisponibles pour le moment.";
}

async function refreshTps() {
  try {
    const [s] = await rpc("getRecentPerformanceSamples", [1]);
    tpsEl.textContent = fr.format(Math.round(s.numTransactions / s.samplePeriodSecs));
  } catch { offline(); }
}

async function refreshSlot() {
  try {
    slotEl.textContent = fr.format(await rpc("getSlot"));
    live.classList.remove("is-off");
  } catch { offline(); }
}

if (live) {
  refreshTps();
  refreshSlot();
  setInterval(refreshTps, 30000);
  setInterval(() => document.hidden || refreshSlot(), 12000);
}
