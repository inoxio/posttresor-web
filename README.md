# PostTresor Webpromo

Die Promo-Seite für https://www.posttresor.de

Sie basiert auf [Jekyll](https://jekyllrb.com) ohne Theme.

## Lokal starten

Mit Docker (empfohlen, keine lokale Ruby-Installation nötig):

```sh
docker compose up
```

Mit lokalem Ruby (siehe `.ruby-version`):

```sh
bundle install
bundle exec jekyll serve --livereload
```

Danach ist die Seite unter http://localhost:4000 erreichbar.

## Mehrsprachigkeit (DE/EN)

Deutsch liegt im Root, Englisch unter `/en/` (wie bei inoxio.de). Jede Seite hat
in beiden Sprachen dieselbe `ref` im Front Matter, darüber findet der
Sprachumschalter im Menü die jeweils andere Fassung.

- **Kurze UI-Texte** (Menü, Footer, Preis-Beschriftungen, 404): `_data/i18n.yml`
- **Preise** (Zahlen, einmal pflegen): `_data/plans.yml`
- **Lange Texte** (Teaser, Vorteile, "Warum?" …): `_includes/de/` und `_includes/en/`
- **Impressum und Datenschutz**: je eine Datei pro Sprache (`imprint.html`,
  `privacy.md` und `en/…`)

Wer einen Text ändert, muss ihn in beiden Sprachen anpassen.

## Bestellanfrage

Das Formular unter `/bestellen` (`/en/order`) nimmt Anfragen für einzelne Postfächer oder ganze Domains auf.

- **Seiten:** `bestellen.html`, `en/order.html`; Formular in `_includes/order_form.html`, Logik in `assets/order.js`, Stil in `_sass/_order.scss`.
- **Texte:** `_data/order.yml` (je Sprache); Preisstufen und Speicher kommen aus `_data/plans.yml`, daraus rechnet das Formular die Preisindikation.
- **Versand:** Ist `order_endpoint` in `_config.yml` gesetzt, sendet das Formular direkt an die AWS-Funktion (Repo `aws-infrastructure`,
  Modul `posttresor-order-form`, Output `posttresor_order_form_endpoint`; erlaubt ist nur `https://www.posttresor.de`, lokal läuft der Versand deshalb nicht).
  Bei leerem `order_endpoint` oder einem Fehler öffnet es stattdessen das E-Mail-Programm (`mailto:`).
- **Referenznummer:** Der Browser erzeugt sie (`PT-JJJJMMTT-XXXX`) und schreibt sie in Betreff und Text.
- **Kontakt-Links:** Jeder `mailto:`-Link an `posttresor@inoxio.de` bekommt per `assets/site.js` eine Anfragenummer im Betreff
  (ausgenommen die Bestellseite). Neue Kontakt-Buttons mit `{% raw %}{% include contact_link.html label="…" %}{% endraw %}` einbinden.

## Suchmaschinenoptimierung

- Titel und Beschreibung stehen je Seite im Front Matter (`title`, `description`); `_layouts/default.html` erzeugt daraus Canonical, Open Graph und Twitter-Card.
- `hreflang` und `x-default` kommen aus `_includes/lang_alternates.html` (Seiten mit gleichem `ref`).
- Strukturierte Daten: `_includes/jsonld.html` (Organisation, Produkt, Preise aus `_data/plans.yml`), `_includes/faq.html` (FAQPage aus `_data/faq.yml`) und `_layouts/guide.html` (Article).
- Ratgeber-Beiträge liegen in `ratgeber/` (DE) und `en/guides/` (EN) und werden in `_data/guides.yml` verzeichnet.
- `sitemap.xml` erzeugt `jekyll-sitemap`, `robots.txt` liegt im Projektstamm. Eine Seite ohne Indexierung bekommt `noindex: true` und `sitemap: false`.
- Vorschaubild für Social Media: `assets/images/og-image.png` (1200×630).
- Verifizierung der Search Console: Werte in `_config.yml` eintragen (siehe dort) oder per DNS-TXT-Eintrag.

## Deployment

Jeder Push auf den Branch `main` baut die Seite über den Workflow
`.github/workflows/pages.yml` und veröffentlicht sie auf GitHub Pages.

Einmalig nötig: im Repository unter *Settings → Pages → Build and deployment →
Source* den Eintrag **GitHub Actions** auswählen. Die Domain steht in `CNAME`.

## Externe Ressourcen

Die Seite lädt bewusst nichts von Drittservern nach (Schriften und Icons liegen
unter `assets/fonts`). Das ist die Grundlage für die Aussagen in der
Datenschutzerklärung – wer etwas Externes einbindet, muss dort nachziehen.
