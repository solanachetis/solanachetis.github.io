// Une seule vidéo à la fois : en lancer une met les autres en pause
document.addEventListener("play", (e) => {
  document.querySelectorAll("video").forEach((v) => v !== e.target && v.pause());
}, true);
