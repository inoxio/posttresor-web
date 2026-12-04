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

## Deployment

Jeder Push auf den Branch `main` baut die Seite über den Workflow
`.github/workflows/pages.yml` und veröffentlicht sie auf GitHub Pages.

Einmalig nötig: im Repository unter *Settings → Pages → Build and deployment →
Source* den Eintrag **GitHub Actions** auswählen. Die Domain steht in `CNAME`.

## Externe Ressourcen

Die Seite lädt bewusst nichts von Drittservern nach (Schriften und Icons liegen
unter `assets/fonts`). Das ist die Grundlage für die Aussagen in der
Datenschutzerklärung – wer etwas Externes einbindet, muss dort nachziehen.
