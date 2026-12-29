// Häufige Fragen: Am Handy starten die Antworten zugeklappt, am Desktop bleiben sie offen.
// Ohne JavaScript sind alle Antworten sichtbar.
(function () {
  if (!window.matchMedia("(max-width: 640px)").matches) return;
  document.querySelectorAll("section.faq details[open]").forEach(function (d) {
    d.removeAttribute("open");
  });
})();

// Kontakt-Links: jeder mailto:-Link an die PostTresor-Adresse (Buttons, Footer, Datenschutz …) öffnet das
// E-Mail-Programm mit einer Anfragenummer im Betreff. Ausnahme: das Bestellformular, das eine eigene Nummer hat.
// Einzelne Links können Betreff und Beschriftung über data-subject und data-ref-label
// überschreiben (z. B. die Reseller-Anfrage). Die Nummer gilt für einen Seitenaufruf; ohne JavaScript bleibt der
// Betreff ohne Nummer.
(function () {
  var defaults = document.body.dataset;
  var address = (defaults.email || "").toLowerCase();
  if (!address) return;
  var d = new Date();
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var ref = "PT-" + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" +
    Math.random().toString(36).slice(2, 6).toUpperCase();
  document.querySelectorAll('a[href^="mailto:" i]').forEach(function (a) {
    if (a.closest(".order-page")) return;
    var to = a.getAttribute("href").slice(7).split("?")[0].toLowerCase();
    if (to !== address) return;
    var subject = (a.dataset.subject || defaults.subject) + " [" + ref + "]";
    var body = "\n\n\n---\n" + (a.dataset.refLabel || defaults.refLabel) + ": " + ref;
    a.setAttribute("href", "mailto:" + a.getAttribute("href").slice(7).split("?")[0] +
      "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body));
  });
})();
