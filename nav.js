// Menu plein écran du téléphone
const menu = document.querySelector("dialog.menu");
document.querySelector("[data-menu]")?.addEventListener("click", () => menu.showModal());
menu?.addEventListener("click", (e) => {
  if (e.target === menu || e.target.closest("[data-fermer], a")) menu.close();
});

// Une adresse comme securite.html#perdu ou actualites.html#ledger ouvre le bon volet
function ouvrir() {
  const cible = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!cible) return;
  const volet = cible.matches("details") ? cible : cible.querySelector(":scope > details");
  if (volet && !volet.open) {
    volet.open = true;
    cible.scrollIntoView();
  }
}
addEventListener("hashchange", ouvrir);
ouvrir();
