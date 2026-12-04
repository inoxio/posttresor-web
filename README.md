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

## Deployment

Jeder Push auf den Branch `main` baut die Seite über den Workflow
`.github/workflows/pages.yml` und veröffentlicht sie auf GitHub Pages.

Einmalig nötig: im Repository unter *Settings → Pages → Build and deployment →
Source* den Eintrag **GitHub Actions** auswählen. Die Domain steht in `CNAME`.

## Externe Ressourcen

Die Seite lädt bewusst nichts von Drittservern nach (Schriften und Icons liegen
unter `assets/fonts`). Das ist die Grundlage für die Aussagen in der
Datenschutzerklärung – wer etwas Externes einbindet, muss dort nachziehen.
