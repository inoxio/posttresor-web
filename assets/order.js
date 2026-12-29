// Bestellanfrage: baut aus dem Formular eine vorbefüllte E-Mail (mailto:), ganz ohne Server.
// Ohne JavaScript sendet das Formular per mailto-Aktion als Klartext.
(function () {
  var form = document.getElementById("order-form");
  if (!form) return;

  var lang = form.getAttribute("data-lang");
  var to = form.getAttribute("data-email");
  var plans = JSON.parse(form.getAttribute("data-plans"));
  var onRequest = parseInt(form.getAttribute("data-on-request"), 10);
  var term = form.getAttribute("data-term");
  var includedGb = form.getAttribute("data-included-gb");
  var estimate = document.getElementById("order-estimate");
  var result = document.getElementById("order-result");
  var fmt = new Intl.NumberFormat(lang === "en" ? "en-GB" : "de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var lastMailto = "";

  function scope() {
    return form.querySelector('input[name="scope"]:checked').value;
  }
  function t(el, key) {
    return el.getAttribute("data-t-" + key) || "";
  }

  // Bereich je nach Auswahl (Postfächer oder Domain) ein- und ausblenden
  function applyScope() {
    var s = scope();
    form.querySelectorAll("fieldset[data-scope]").forEach(function (fs) {
      var on = fs.getAttribute("data-scope") === s;
      fs.hidden = !on;
      fs.disabled = !on; // deaktivierte Felder werden nicht geprüft und nicht gesendet
    });
    form.querySelectorAll("[data-only]").forEach(function (el) {
      el.hidden = el.getAttribute("data-only") !== s;
      el.querySelectorAll("select, input, textarea").forEach(function (c) { c.disabled = el.hidden; });
    });
    updateEstimate();
  }

  function planFor(n) {
    for (var i = 0; i < plans.length; i++) {
      var p = plans[i];
      if (n >= p.from && (p.to === undefined || n <= p.to)) return p;
    }
    return plans[plans.length - 1];
  }

  // Preisindikation aus den Stufen in plans.yml
  function updateEstimate() {
    var s = scope();
    var n = parseInt(form.elements[s === "domain" ? "dcount" : "count"].value, 10);
    var html = "";
    if (s === "domain") html += "<p>" + t(estimate, "domain") + "</p>";
    if (n > 0) {
      if (n >= onRequest) {
        html += "<p>" + t(estimate, "request").replace("[n]", onRequest) + "</p>";
      } else {
        var p = planFor(n);
        var unit = parseFloat(p.price);
        html += "<p>" + t(estimate, "price")
          .replace("[n]", n).replace("[unit]", fmt.format(unit)).replace("[plan]", p.name)
          .replace("[total]", fmt.format(unit * n)).replace("[gb]", includedGb) + "</p>";
      }
    }
    if (html) html += "<p class=\"small\">" + t(estimate, "note").replace("[months]", term) + "</p>";
    estimate.innerHTML = html ? "<h2>" + t(estimate, "heading") + "</h2>" + html : "";
    estimate.hidden = !html;
  }

  function estimateText() {
    var tmp = document.createElement("div");
    tmp.innerHTML = estimate.innerHTML.replace(/<h2>.*?<\/h2>/, "").replace(/<\/p>/g, "\n");
    return tmp.textContent.replace(/\u00a0/g, " ").trim();
  }

  function newReference() {
    var d = new Date();
    var pad = function (x) { return (x < 10 ? "0" : "") + x; };
    var rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
    return "PT-" + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + rnd;
  }

  function buildMail(ref) {
    var order = ["scope", "company", "contact", "setup", "message"];
    var groups = { scope: [], company: [], contact: [], setup: [], message: [] };
    form.querySelectorAll("[data-m]").forEach(function (el) {
      if (el.disabled || el.closest("fieldset:disabled")) return;
      var value;
      if (el.type === "checkbox") {
        value = el.checked ? result.getAttribute("data-t-yes") : result.getAttribute("data-t-no");
      } else {
        value = el.value.trim();
      }
      if (!value) return;
      var label = el.getAttribute("data-l");
      groups[el.getAttribute("data-m")].push(
        el.hasAttribute("data-multiline") ? label + ":\n" + value.replace(/^/gm, "  ") : label + ": " + value
      );
    });
    groups.scope.unshift(result.getAttribute("data-t-scope-label") + ": " + form.querySelector('input[name="scope"]:checked').getAttribute("data-text"));

    var lines = [t(result, "greeting"), t(result, "reference") + ": " + ref, ""];
    order.forEach(function (key) {
      if (!groups[key].length) return;
      if (key !== "message") lines.push("== " + t(result, "s-" + key) + " ==");
      lines = lines.concat(groups[key]);
      lines.push("");
    });
    var est = estimateText();
    if (est) lines.push("== " + t(result, "estimate") + " ==", est, "");
    lines.push(t(result, "consents"));

    var company = form.elements.company.value.trim();
    var subject = t(result, "subject") + " [" + ref + "]" + (company ? " – " + company : "");
    return { subject: subject, body: lines.join("\n") };
  }

  var endpoint = form.getAttribute("data-endpoint");
  var loadedAt = Date.now();
  var submitBtn = form.querySelector(".order-submit");
  var heading = document.getElementById("order-heading");
  var lead = document.getElementById("order-lead");
  var errorEl = document.getElementById("order-error");
  var fallback = document.getElementById("order-fallback");
  var editBtn = document.getElementById("order-edit");
  var defaultHeading = heading.textContent;
  var defaultLead = lead.textContent;

  // mode: "sent" (direkt gesendet), "mailto" (E-Mail-Programm geöffnet) oder "error" (Senden fehlgeschlagen)
  function showResult(mode) {
    var sent = mode === "sent";
    heading.textContent = sent ? t(result, "sent-heading") : defaultHeading;
    lead.textContent = sent ? t(result, "sent-text") : mode === "error" ? "" : defaultLead;
    lead.hidden = mode === "error";
    errorEl.hidden = mode !== "error";
    errorEl.textContent = mode === "error" ? t(result, "error") : "";
    fallback.hidden = sent;
    editBtn.parentNode.hidden = sent;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function track(event) {
    if (window.umami && typeof window.umami.track === "function") {
      window.umami.track(event, { scope: scope() });
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var ref = newReference();
    var mail = buildMail(ref);
    lastMailto = "mailto:" + to + "?subject=" + encodeURIComponent(mail.subject) + "&body=" + encodeURIComponent(mail.body);

    document.getElementById("order-ref").textContent = ref;
    document.getElementById("order-text").value = "Subject: " + mail.subject + "\n\n" + mail.body;
    document.getElementById("order-open").setAttribute("href", lastMailto);

    // Ohne Endpoint: E-Mail-Programm öffnen
    if (!endpoint) {
      showResult("mailto");
      track("order-request");
      window.location.href = lastMailto;
      return;
    }

    // Mit Endpoint: direkt senden, bei Fehler bleibt der E-Mail-Weg als Ausweg
    submitBtn.disabled = true;
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: mail.subject,
        body: mail.body,
        reply_to: form.elements.email.value.trim(),
        website: form.elements.url_confirm.value,
        elapsed_ms: Date.now() - loadedAt
      })
    })
      .then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        showResult("sent");
        track("order-request");
      })
      .catch(function () {
        showResult("error");
        track("order-request-failed");
      })
      .then(function () { submitBtn.disabled = false; });
  });

  document.getElementById("order-copy").addEventListener("click", function () {
    var area = document.getElementById("order-text");
    var btn = this;
    var original = btn.textContent;
    function done() {
      btn.textContent = t(result, "copied");
      setTimeout(function () { btn.textContent = original; }, 2000);
    }
    area.select();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(area.value).then(done, function () { document.execCommand("copy"); done(); });
    } else {
      document.execCommand("copy");
      done();
    }
  });

  document.getElementById("order-edit").addEventListener("click", function () {
    result.hidden = true;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  form.querySelectorAll('input[name="scope"]').forEach(function (r) { r.addEventListener("change", applyScope); });
  form.elements.count.addEventListener("input", updateEstimate);
  form.elements.dcount.addEventListener("input", updateEstimate);
  applyScope();
})();
