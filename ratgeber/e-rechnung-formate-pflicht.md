---
layout: guide
ref: einvoice-formats
lang: de
permalink: /ratgeber/e-rechnung-formate-pflicht
title: "E-Rechnung: Pflicht, Formate, ZUGFeRD | PostTresor"
headline: "E-Rechnung: Pflicht, Fristen und zulässige Formate (XRechnung, ZUGFeRD)"
description: "Seit 2025 gilt die E-Rechnungspflicht im B2B. Zulässige Formate (XRechnung, ZUGFeRD ab 2.0.1), Fristen und was keine E-Rechnung ist."
og_type: article
published: 2026-12-21
modified: 2026-12-29
last_modified_at: 2026-12-29
---

Eine E-Rechnung ist eine Rechnung, die in einem **strukturierten elektronischen Format** ausgestellt, übermittelt und empfangen wird und die elektronische Verarbeitung ermöglicht (§ 14 Abs. 1 Satz 3 UStG). Ein PDF, das nur wie eine Rechnung aussieht, ist **keine** E-Rechnung. Dieser Beitrag erklärt, wann die Pflicht gilt und welche Formate zulässig sind. Wie Sie E-Rechnungen aufbewahren müssen, steht im Beitrag [E-Rechnung aufbewahren und archivieren](/ratgeber/e-rechnung-aufbewahrung).

## Seit wann gilt die E-Rechnungspflicht?

Die E-Rechnung ist seit dem 1. Januar 2025 zwischen inländischen Unternehmern verpflichtend (§ 14 Abs. 2 Satz 2 Nr. 1 UStG). Für die **Ausstellung** gelten Übergangsfristen (§ 27 Abs. 38 UStG):

| Zeitraum | Ausstellung | Empfang |
|---|---|---|
| bis 31.12.2026 | Papier oder ein anderes elektronisches Format (z. B. normales PDF) mit Zustimmung des Empfängers erlaubt | E-Rechnung muss empfangen werden können |
| 1.1.2027 bis 31.12.2027 | Papier oder anderes Format weiterhin erlaubt, wenn der Gesamtumsatz des Ausstellers im Vorjahr höchstens 800.000 € betrug. Auch EDI-Rechnungen sind mit Zustimmung des Empfängers noch möglich. | E-Rechnung muss empfangen werden können |
| ab 1.1.2028 | E-Rechnung für alle | E-Rechnung muss empfangen werden können |

Der **Empfang** einer E-Rechnung muss seit dem 1. Januar 2025 möglich sein. Dafür genügt ein normales E-Mail-Postfach, ein gesondertes Postfach ist nicht erforderlich. Das gilt auch für Kleinunternehmer (UStAE Abschn. 14.1 Abs. 5). Mehr dazu in [E-Rechnung empfangen](/ratgeber/e-rechnung-empfangen). Die Ausstellung einer E-Rechnung an einen inländischen Unternehmer bedarf nicht der Zustimmung des Empfängers (Abschn. 14.1 Abs. 4).

Die Pflicht gilt auch für Gutschriften, für Rechnungen nach § 13b UStG zwischen inländischen Unternehmern und für Rechnungen an Unternehmer, die nur steuerfreie Umsätze ausführen (BMF-Schreiben vom 15.10.2025, Rn. 17).

**Ausnahmen.** Kleinbetragsrechnungen bis 250 €, Rechnungen von Kleinunternehmern und Fahrausweise dürfen weiterhin als sonstige Rechnung ausgestellt werden. Bei Kleinbetragsrechnungen und Rechnungen von Kleinunternehmern in einem anderen elektronischen Format braucht es die Zustimmung des Empfängers (Rn. 22). Rechnungen an Privatpersonen (B2C) sind ebenfalls nicht betroffen, denn die Pflicht gilt nur, wenn der Leistungsempfänger die Leistung für sein Unternehmen bezieht (Abschn. 14.1 Abs. 4).

## Welche Formate sind zulässig?

Zulässig ist jedes strukturierte Format, das der europäischen Norm **EN 16931** entspricht (§ 14 Abs. 1 Satz 6 Nr. 1 UStG). Das BMF nennt ausdrücklich diese Formate (Abschn. 14.1 Abs. 12–15):

| Format | Art | Hinweise |
|---|---|---|
| **XRechnung** | rein strukturiert (XML) | Nationaler Standard auf Basis der EN 16931. Für das menschliche Auge nicht geeignet, die Darstellung erledigt eine Visualisierungsanwendung. |
| **ZUGFeRD** (französisch: Factur-X) ab Version 2.0.1 | hybrid: PDF mit eingebettetem XML | Zulässig sind alle Profile außer **MINIMUM** und **BASIC-WL**. Das eingebettete XML ist führend, bei Abweichungen geht es dem PDF-Bild vor. |
| Weitere europäische Formate nach EN 16931 | je nach Format | Die Verwendung ist nicht auf nationale Formate beschränkt. Welches zulässige Format gilt, klären die Vertragsparteien. |
| Vereinbarte Formate, z. B. **EDI** | strukturiert | Zulässig, wenn sich die nach dem UStG erforderlichen Angaben richtig und vollständig in ein EN-16931-konformes oder dazu interoperables Format übertragen lassen. |

Ob eine Datei die EN 16931 erfüllt, lässt sich mit einer geeigneten Validierungsanwendung prüfen (Abschn. 14.1 Abs. 13). Die Unterschiede zwischen XRechnung und ZUGFeRD beschreibt der Beitrag [XRechnung oder ZUGFeRD (Factur-X)](/ratgeber/xrechnung-zugferd-unterschied).

## Was ist keine E-Rechnung?

- **Papier, normales PDF, Bilddatei (JPG, PNG, TIFF) oder Word-Dokument.** Das sind sonstige Rechnungen. Sie sind übergangsweise noch erlaubt (siehe Tabelle oben), danach nicht mehr.
- **ZUGFeRD-Dateien in den Profilen MINIMUM und BASIC-WL.** Sie enthalten nicht alle Pflichtangaben.
- **Dateien mit Formatfehlern.** Verstößt die Datei gegen die zulässige Syntax oder die technischen Vorgaben des Formats, ist sie eine sonstige Rechnung in einem anderen elektronischen Format (BMF-Schreiben vom 15.10.2025, Rn. 6a).
- **Dateien mit Geschäftsregelfehlern.** Das sind logische Fehler, etwa wenn ein Pflichtfeld fehlt oder der Steuerbetrag nicht zum Steuersatz passt (Rn. 6b). Umsatzsteuerlich bleibt eine solche Datei prinzipiell eine E-Rechnung. Sie muss aber die Pflichtangaben nach §§ 14, 14a UStG richtig und vollständig enthalten (BMF-Schreiben vom 15.10.2026, Rn. 22, 23). Technisch gilt eine Datei mit einem Geschäftsregelfehler dagegen nicht mehr als konform zur EN 16931.

Auch eine fehlerhafte oder nur als sonstige Rechnung geltende Datei ist eine Rechnung und aufzubewahren. Ein Archiv darf Rechnungen deshalb nicht wegen eines Prüffehlers verwerfen oder korrigieren, sondern muss das Original unverändert aufheben.

## Wie werden E-Rechnungen übermittelt?

Das Gesetz schreibt keinen Übermittlungsweg vor. E-Rechnungen können per E-Mail, per Download über ein Internetportal, per EDI, per Schnittstelle oder durch gemeinsamen Zugriff auf einen zentralen Speicherort übermittelt werden. Auf Format und Weg einigen sich die Vertragsparteien zivilrechtlich (Abschn. 14.1 Abs. 4). In der Praxis ist die E-Mail mit XML- oder ZUGFeRD-Anhang der häufigste Weg. Das BMF kündigt an, seine Regelungen im Hinblick auf die Anforderungen eines künftigen Meldesystems noch zu überprüfen (BMF-Schreiben vom 15.10.2026, Rn. 1).

## Und die Archivierung?

Jedes dieser Formate ist unverändert aufzubewahren, die XML-Daten sind der maßgebliche Teil. Die Anforderungen im Einzelnen stehen im Beitrag [E-Rechnung aufbewahren und archivieren](/ratgeber/e-rechnung-aufbewahrung). Wie der PostTresor E-Rechnungen automatisch aus Ihrem E-Mail-Eingang ins Archiv übernimmt, beschreibt der Beitrag [E-Rechnung automatisch aus der E-Mail archivieren](/ratgeber/e-rechnung-automatisch-archivieren).

## Quellen

- BMF-Schreiben vom 15.10.2025 (Rn. 6a, 6b, 17, 22; Abschn. 14.1 und 14.4 UStAE): [PDF auf bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- BMF-Schreiben vom 15.10.2026, ergänzende Regelungen (Rn. 22, 23): [PDF auf bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf?__blob=publicationFile)
- [BMF: Fragen und Antworten zur E-Rechnung](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html)
- [§ 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html), [§ 27 UStG](https://www.gesetze-im-internet.de/ustg_1980/__27.html)
