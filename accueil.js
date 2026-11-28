// Sélecteur d'intention sur la page d'accueil (Atelier Matériel)
const intentBox = document.querySelector("[data-intent-box]");
if (intentBox) {
  const INTENTS = [
    {
      titre: "Étape 1 : configurer le Seed Vault et vos 24 mots",
      texte: "Le parcours débutant en 5 étapes, basé sur le centre d’aide officiel de Solana Mobile.",
      cta: "Démarrer le guide →",
      href: "demarrer.html",
    },
    {
      titre: "Fiche complète, prix officiel et garantie",
      texte: "Ce que le Seeker apporte vraiment, où le commander sans risque (500 $), garantie 1 an et retours 14 jours.",
      cta: "Voir la fiche Seeker →",
      href: "seeker.html#acheter",
    },
    {
      titre: "Ne cliquez pas : analysez le message ici",
      texte: "Testez le message suspect ci-dessous ou suivez la procédure d’urgence si vos 24 mots ont été exposés.",
      cta: "Procédure d’urgence →",
      href: "securite.html#perdu",
    },
  ];
  const tabs = [...intentBox.querySelectorAll("[data-intent]")];
  const titreEl = intentBox.querySelector("[data-intent-title]");
  const texteEl = intentBox.querySelector("[data-intent-text]");
  const ctaEl = intentBox.querySelector("[data-intent-cta]");

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = INTENTS[Number(btn.dataset.intent)];
      if (!item) return;
      tabs.forEach((b) => {
        const actif = b === btn;
        b.classList.toggle("is-on", actif);
        b.setAttribute("aria-selected", String(actif));
      });
      titreEl.textContent = item.titre;
      texteEl.textContent = item.texte;
      ctaEl.textContent = item.cta;
      ctaEl.href = item.href;
    });
  });
}
