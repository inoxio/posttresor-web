// Anonyme Abschnittsstatistik für Umami: meldet, welche Seitenabschnitte
// tatsächlich gelesen werden (mindestens MIN_MS im mittleren Bildschirmbereich).
// Es werden weder Cookies gesetzt noch Personen identifiziert.
(function () {
  if (!("IntersectionObserver" in window)) return;

  var MIN_MS = 3000;
  var timers = {};
  var sent = {};

  function track(name) {
    if (window.umami && typeof window.umami.track === "function") {
      window.umami.track("section-view", { section: name });
    }
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        var name = entry.target.getAttribute("data-section");
        if (sent[name]) return;
        if (entry.isIntersecting) {
          timers[name] = setTimeout(function () {
            sent[name] = true;
            observer.unobserve(entry.target);
            track(name);
          }, MIN_MS);
        } else {
          clearTimeout(timers[name]);
        }
      });
    },
    // nur der mittlere Streifen des Bildschirms zählt, auch bei sehr hohen Abschnitten
    { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
  );

  document.querySelectorAll("main section[class], footer section.contact").forEach(function (el) {
    el.setAttribute("data-section", el.className.split(" ")[0]);
    observer.observe(el);
  });
})();
