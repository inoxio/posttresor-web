// Häufige Fragen: Am Handy starten die Antworten zugeklappt, am Desktop bleiben sie offen.
// Ohne JavaScript sind alle Antworten sichtbar.
(function () {
  if (!window.matchMedia("(max-width: 640px)").matches) return;
  document.querySelectorAll("section.faq details[open]").forEach(function (d) {
    d.removeAttribute("open");
  });
})();
