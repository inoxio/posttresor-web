---
layout: guide
ref: einvoice-workflow
lang: de
permalink: /ratgeber/e-rechnung-automatisch-archivieren
title: "E-Rechnung automatisch aus der E-Mail archivieren | PostTresor"
headline: "E-Rechnung automatisch aus der E-Mail archivieren: So funktioniert es"
description: "Der PostTresor erkennt E-Rechnungen (XRechnung, ZUGFeRD) direkt im E-Mail-Eingang, prüft sie und archiviert sie unveränderbar für 8 Jahre."
og_type: article
published: 2026-12-21
---

Die meisten E-Rechnungen erreichen Unternehmen als E-Mail-Anhang, als XRechnung (XML) oder als ZUGFeRD-PDF mit eingebettetem XML. Damit sie später einer Betriebsprüfung standhalten, müssen sie acht Jahre lang im Originalformat, unverändert und maschinell auswertbar vorliegen (siehe [E-Rechnung aufbewahren und archivieren](/ratgeber/e-rechnung-aufbewahrung)). Der PostTresor leistet das ohne Handarbeit. Die Rechnung wird direkt aus der E-Mail erkannt und ins Archiv übernommen.

## So läuft die Archivierung in neun Schritten ab

| Schritt | Was passiert | Warum |
|---|---|---|
| 1. Eingang sichern | Die E-Mail wird beim Eingang vollständig und unverändert in das Archiv übernommen, mit Header und allen Anhängen. | Belege sind zeitnah gegen Verlust zu sichern, in dem Format, in dem sie empfangen wurden (GoBD Rz. 67, 131). |
| 2. Prüfsumme und Zeitstempel | Für die gesamte E-Mail und jeden Anhang wird beim Eingang eine Prüfsumme (Hash) gebildet und mit dem Eingangszeitpunkt gespeichert. | Damit lässt sich später nachweisen, dass der Inhalt unversehrt ist (§ 14 Abs. 3 UStG; GoBD Rz. 107–111). |
| 3. E-Rechnung erkennen | Anhänge werden anhand ihres Inhalts geprüft, nicht anhand des Dateinamens: XML nach XRechnung bzw. EN 16931 (Syntax UBL oder CII) und PDF mit eingebettetem ZUGFeRD-XML. | Nur strukturierte Daten sind E-Rechnungen. Ein normales PDF ist keine (§ 14 Abs. 1 Satz 3 UStG). |
| 4. Strukturierten Teil entnehmen | Das eingebettete XML wird bitgenau ausgelesen und als eigener Archiveintrag mit Verweis auf die E-Mail abgelegt. Das Original bleibt unberührt. Es findet keine Konvertierung statt. | Der strukturierte Teil muss unversehrt in seiner ursprünglichen Form vorliegen (UStAE Abschn. 14b.1; GoBD Rz. 125). |
| 5. Formal prüfen | Das XML wird gegen die Format- und Geschäftsregeln der EN 16931 validiert. Das Ergebnis (bestanden, Geschäftsregelfehler, Formatfehler) wird als Metadatum gespeichert. | Eine Validierung ist ausdrücklich vorgesehen (BMF-Schreiben vom 15.10.2025, Rn. 6a, 35a). Das Ergebnis ist ein Hinweis, die Rechnung bleibt in jedem Fall erhalten. |
| 6. Signatur sichern | Enthält die Rechnung eine qualifizierte Signatur oder ein Siegel, wird auch diese Information als Nachweis mit aufbewahrt. | Pflicht auch nach Ablauf der Signaturgültigkeit (UStAE Abschn. 14b.1 Abs. 6 Satz 2). |
| 7. Indexieren | Rechnungsnummer, Rechnungsdatum, Aussteller, Empfänger, Betrag, Format und Profil werden aus dem XML als Suchindex übernommen. Der Index bleibt vom Original getrennt. | Jedes Dokument braucht einen eindeutigen, nachvollziehbaren Index, der den Originalzustand nicht beeinträchtigt (GoBD Rz. 122, 123). |
| 8. Aufbewahrungssperre setzen | Fristbeginn ist das Ende des Rechnungsjahres, das Fristende acht Jahre später. Bis dahin kann die Rechnung nicht gelöscht oder verändert werden. Jede Aktion wird protokolliert. | Kein vorzeitiges Löschen, Änderungen und Löschungen sind zu protokollieren (§ 14b Abs. 1 UStG; § 146 Abs. 4 AO; GoBD Rz. 58, 59, 119). |
| 9. Anzeigen und Exportieren | Die Rechnung lässt sich in lesbarer Form anzeigen. Das Original-XML und die E-Mail sind für die Prüfung unverändert exportierbar, auch als maschinell auswertbarer Datenbestand. | Lesbarkeit und maschinelle Auswertbarkeit während der gesamten Frist; Datenzugriff der Finanzverwaltung (UStAE Abschn. 14.4 Abs. 3, 14b.1 Abs. 5; GoBD Rz. 163–167). |

## Was der PostTresor bewusst nicht tut

- **Nichts konvertieren.** Weder wird das ZUGFeRD-PDF in ein anderes Format umgewandelt, noch wird das XML neu geschrieben oder „repariert“. Eine Konvertierung ist nach den GoBD nur unter engen Voraussetzungen zulässig (Rz. 135), und bei E-Rechnungen darf die Auswertbarkeit nicht sinken.
- **Nichts verwerfen.** Eine Rechnung mit Formatfehler oder Geschäftsregelfehler wird trotzdem archiviert und nur markiert. Sie kann eine sonstige Rechnung sein oder umsatzsteuerlich eine E-Rechnung bleiben, aufzubewahren ist sie in jedem Fall.
- **Nichts ändern.** Prüfsumme, Index und Prüfergebnis liegen neben dem Original und verändern es nicht.
- **Nichts entscheiden, was das Unternehmen entscheiden muss.** Ob eine Rechnung sachlich richtig ist, ob Vorsteuer abgezogen wird oder wie sie gebucht wird, bleibt Sache des Unternehmens und der Buchhaltung.

## Wie sich das in Ihre Verfahrensdokumentation einfügt

Die GoBD verlangen für jedes Datenverarbeitungssystem eine Verfahrensdokumentation (Rz. 151–154). Für den Eingangsweg von E-Rechnungen sollte sie festhalten, über welche Postfächer E-Rechnungen eingehen, wie und wann sie archiviert werden, wie Unversehrtheit und Lesbarkeit sichergestellt werden, wer Zugriff hat und wie die Daten bei einer Betriebsprüfung bereitgestellt werden. Die Verantwortung für die Ordnungsmäßigkeit des Gesamtverfahrens bleibt beim Unternehmen (Rz. 21). Der PostTresor liefert die technischen Bausteine, die in diese Dokumentation einfließen. Eine Bestätigung der Ordnungsmäßigkeit durch die Finanzverwaltung gibt es nicht (Rz. 180).

## Was Sie für den Einsatz vorbereiten sollten

1. **Über welche Postfächer kommen Ihre E-Rechnungen?** Diese Postfächer gehören ins Archiv.
2. **Wer bucht die Rechnung, und wo landet sie zusätzlich?** Die Buchhaltungssoftware hat eigene Aufbewahrungspflichten für ihre Belege.
3. **Haben Sie eine Verfahrensdokumentation?** Sie sollte um den Eingangsweg der E-Rechnungen ergänzt werden.
4. **Stellen Sie selbst E-Rechnungen aus?** Auch ausgehende Rechnungen sind acht Jahre aufzubewahren. Bei einem Fakturierungsprogramm genügt es, wenn jederzeit ein inhaltlich identisches Mehrstück erzeugt werden kann (GoBD Rz. 76).

Wenn Sie E-Rechnungen mit dem PostTresor archivieren möchten oder Anforderungen an den Ablauf haben, [sprechen Sie uns an](/#contact).

## Quellen

Geprüft am 21. Dezember 2026. Die Zuordnung der Schritte zu den Anforderungen ist unsere Einschätzung auf Basis der folgenden Quellen.

- BMF-Schreiben vom 15.10.2025 (Rn. 6a, 35a, 60; UStAE Abschn. 14.1, 14.4, 14b.1): [PDF auf bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- BMF-Schreiben vom 14.7.2025 (GoBD, 2. Änderung): [PDF auf bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Weitere_Steuerthemen/Abgabenordnung/2025-07-14-GoBD-2-aenderung.pdf?__blob=publicationFile&v=4)
- GoBD in der Fassung vom 14.7.2025: [AO-Handbuch, Anhang 33](https://ao.bundesfinanzministerium.de/ao/2026/Anhaenge/BMF-Schreiben-und-gleichlautende-Laendererlasse/Anhang-33/inhalt.html)
- [§ 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html), [§ 14b UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html), [§ 146 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)
