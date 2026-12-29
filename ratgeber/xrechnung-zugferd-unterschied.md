---
layout: guide
ref: einvoice-xrechnung-zugferd
lang: de
permalink: /ratgeber/xrechnung-zugferd-unterschied
title: "XRechnung oder ZUGFeRD (Factur-X)? | PostTresor"
headline: "XRechnung oder ZUGFeRD (Factur-X): Was ist der Unterschied?"
description: "XRechnung ist rein strukturiert, ZUGFeRD ein Hybrid aus PDF und XML. Factur-X ist dasselbe wie ZUGFeRD. Profile, Versionen, Leitweg-ID, Peppol."
og_type: article
published: 2026-12-29
---

Beide Formate gelten als E-Rechnung, weil sie der europäischen Norm EN 16931 entsprechen. Der Unterschied liegt in der Form: XRechnung ist reines XML, ZUGFeRD ist ein PDF mit eingebettetem XML. Welche Formate das Gesetz sonst noch zulässt, steht in [E-Rechnung: Pflicht, Formate und Fristen](/ratgeber/e-rechnung-formate-pflicht).

## Die Formate im Vergleich

| | XRechnung | ZUGFeRD / Factur-X |
|---|---|---|
| Art | rein strukturiert (XML) | hybrid: PDF/A-3 mit eingebettetem XML |
| Lesbar | nur mit Visualisierungsanwendung | PDF direkt lesbar |
| Herausgeber | KoSIT (XStandards Einkauf) | FeRD (Deutschland) und FNFE-MPE (Frankreich) |
| Grundlage | EN 16931, Richtlinie 2014/55/EU | EN 16931, UN/CEFACT Cross-Industry-Invoice, PDF/A-3 |
| Zulässig als E-Rechnung | ja | ja, ab Version 2.0.1 und außer den Profilen MINIMUM und BASIC-WL |

Quellen: UStAE Abschn. 14.1 Abs. 12 bis 14; xeinkauf.de; ferd-net.de (siehe unten).

Das BMF beschreibt XRechnung als Standard, der „rein strukturiert“ ist und sich nicht für eine Sichtprüfung eignet (Abschn. 14.1 Abs. 13). Ein hybrides Format besteht aus einem strukturierten Teil und einem menschenlesbaren Teil in einer Datei (Abs. 14).

## Factur-X ist ZUGFeRD

Laut FeRD sind Factur-X und ZUGFeRD ab Version 2.0 vom 24.3.2020 deckungsgleich. Das Format wird gemeinsam vom deutschen FeRD und vom französischen FNFE-MPE weiterentwickelt. In Deutschland heißt es ZUGFeRD, in Frankreich Factur-X. Die aktuelle Fassung ist ZUGFeRD 2.6 / Factur-X 1.10, sie tritt am 4. Januar 2027 in Kraft und bleibt laut FeRD bis auf wenige Ausnahmen rückwärtskompatibel.

## ZUGFeRD-Profile

ZUGFeRD kennt Profile, die den Umfang der Daten festlegen. Nach FeRD gelten in Deutschland diese als vollständige Rechnung:

| Profil | Als Rechnung anerkannt |
|---|---|
| MINIMUM | nein (Buchungshilfe) |
| BASIC WL | nein (keine Rechnungspositionen) |
| BASIC | ja |
| EN 16931 (COMFORT) | ja |
| EXTENDED | ja |

Das passt zur Aussage des BMF, dass ZUGFeRD ab 2.0.1 ohne die Profile MINIMUM und BASIC-WL zulässig ist (Abschn. 14.1 Abs. 14). Zusätzlich gibt es ein Referenzprofil XRECHNUNG, mit dem sich eine XRechnung in eine ZUGFeRD-Datei einbetten lässt.

Bei hybriden Dateien ist in Deutschland das eingebettete XML die Rechnung. Ist es gültig und lässt sich aus dem PDF extrahieren, liegt eine gültige E-Rechnung vor. Technische Fehler im PDF/A sind nur eine Warnung (FeRD, FAQ).

## XRechnung: Versionen

Laut KoSIT gilt XRechnung 3.0 seit dem 1. Februar 2024 und bleibt bis mindestens 31. Juli 2027 in Kraft. Die Vorversion von XRechnung 4.0 wurde im September 2026 veröffentlicht, die finale Fassung wird für das Frühjahr 2027 erwartet.

## Leitweg-ID

Eine Leitweg-ID brauchen Sie nur, wenn Sie eine E-Rechnung an eine Behörde stellen. Zwischen Unternehmen (B2B) ist sie nicht nötig. Verlangt das Format trotzdem ein Feld dafür (BT-10 „Buyer reference“), genügt umsatzsteuerlich ein Platzhalter wie „-“ (BMF-FAQ, Frage 6).

## Peppol

Peppol ist kein Format, sondern ein Übermittlungsnetz. Es wird von OpenPeppol betrieben und arbeitet nach einem 4-Corner-Modell. In Deutschland ist die KoSIT im Auftrag des IT-Planungsrats die Peppol Authority. Eine bestimmte Übermittlungsart schreibt das Gesetz nicht vor, auch E-Mail ist zulässig (BMF-FAQ, Frage 8).

## Welches Format nehmen?

Das entscheiden die Vertragsparteien (Abschn. 14.1 Abs. 12 Satz 5). Beide sind zulässig. Fordert ein öffentlicher Auftraggeber die Konformität zu XRechnung, müssen Sie XRechnung liefern (KoSIT).

## Für das Archiv ist es dasselbe

Beide Formate sind im empfangenen Format und unverändert aufzubewahren, bei ZUGFeRD ist das die Datei mit dem eingebetteten XML (GoBD Rz. 131). Alle Anforderungen stehen in [E-Rechnung aufbewahren und archivieren](/ratgeber/e-rechnung-aufbewahrung). Wie der PostTresor beide Formate aus dem E-Mail-Eingang erkennt und ablegt, steht in [E-Rechnung automatisch aus der E-Mail archivieren](/ratgeber/e-rechnung-automatisch-archivieren).

## Quellen

- BMF-Schreiben vom 15.10.2025 (UStAE Abschn. 14.1 Abs. 12 bis 14): [PDF auf bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- [BMF: Fragen und Antworten zur E-Rechnung](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html) (Fragen 6 und 8)
- [XRechnung bei XStandards Einkauf (KoSIT)](https://xeinkauf.de/xrechnung/)
- [Peppol Authority Deutschland (KoSIT)](https://xeinkauf.de/peppol/)
- [FeRD: FAQ zu ZUGFeRD/Factur-X](https://www.ferd-net.de/standards/zugferd-faq)
- [FeRD: ZUGFeRD 2.6 / Factur-X 1.10, Meldung vom 8.12.2026](https://www.ferd-net.de/aktuelles-veranstaltungen/aktuelles/news/zugferd-26-neues-release-bringt-die-e-rechnung-weiter-voran)
- GoBD in der Fassung vom 14.7.2025 (Rz. 131): [AO-Handbuch, Anhang 33](https://ao.bundesfinanzministerium.de/ao/2026/Anhaenge/BMF-Schreiben-und-gleichlautende-Laendererlasse/Anhang-33/inhalt.html)
