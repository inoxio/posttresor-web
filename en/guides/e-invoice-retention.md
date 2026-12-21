---
layout: guide
ref: einvoice-retention
lang: en
permalink: /en/guides/e-invoice-retention
title: "E-Invoice Retention in Germany: Rules and Archiving | PostTresor"
headline: "Retaining and archiving e-invoices in Germany: what applies since 2025"
description: "German e-invoices (E-Rechnung) must be kept for 8 years in their original format, unaltered and machine-readable. Requirements under UStG and GoBD with references."
og_type: article
published: 2026-12-21
---

Since 1 January 2025, German businesses must be able to receive e-invoices (*E-Rechnung*), and from 2027 or 2028 they must issue them too (see [E-invoicing in Germany: mandate, formats and deadlines](/en/guides/e-invoice-formats)). Anyone who receives an e-invoice must **keep it for eight years**, in a way that keeps it unaltered and machine-readable. This article summarises what the tax administration requires. The sources are in German; the quotations here are our own translation.

## In short

- **Period.** 8 years for incoming and outgoing invoices (section 14b(1) UStG, the German VAT Act). The period starts at the end of the calendar year in which the invoice was issued.
- **Format.** An e-invoice must in principle be kept in the format in which it was received. A printout, or a copy converted to a PDF or TIFF image, is not enough.
- **Structured part.** For an e-invoice, at least the structured part (the XML data) must be kept intact in its original form. For ZUGFeRD this is the XML file embedded in the PDF.
- **Machine readability.** The tax administration must be able to evaluate the invoice by machine. Existing machine readability must not be reduced.
- **Unaltered and traceable.** Authenticity of origin, integrity of content and legibility must be ensured for the entire period.

## What exactly is required?

| Requirement | Content | Reference |
|---|---|---|
| Retention period | A copy of every incoming and outgoing invoice must be kept for eight years. | Section 14b(1) UStG; BMF circular of 15 Oct 2025, no. 60 |
| Received format | Retention must in principle be in the format received. | UStAE 14b.1(1) sentence 2; GoBD Rz. 131 |
| Structured part | At least the structured part of an e-invoice must be kept so that it exists intact in its original form. | UStAE 14b.1(1) sentence 4, (5) sentence 3 |
| No format conversion | The structured data part must not be lost through a format conversion, for example to TIFF. | GoBD Rz. 125 (example 10) |
| Machine readability | Machine readability by the tax administration must be ensured. | UStAE 14b.1(5) sentence 4; GoBD Rz. 118, 129 |
| Origin, content, legibility | Authenticity of origin, integrity of content and legibility must be ensured, usually through an internal control procedure with a reliable audit trail. | Section 14(3) UStG; UStAE 14.4(3), (4), (6), 14b.1(6) |
| Legibility of e-invoices | Here, legible means machine-readable. An additional human-readable document is not required, because the XML file can be displayed readably by a visualisation application. | UStAE 14.4(3) |
| Signature | If the invoice was transmitted with a qualified electronic signature, the signature must be kept as evidence too, even if its validity has expired. | UStAE 14b.1(6) sentence 2 |
| Hybrid formats | The human-readable part of a hybrid invoice such as the PDF of a ZUGFeRD invoice must be kept only if it contains additional or differing tax-relevant information, for example booking notes. | GoBD Rz. 119, 131 |
| Immutability, log | Changes and deletions must be logged. Early deletion is not allowed. | Section 146(4) AO; GoBD Rz. 58, 59, 107–111, 119 |
| Timely backup, index | Records must be secured promptly. Each document needs a unique index that does not impair the original state. | GoBD Rz. 67, 122, 123 |
| Data access | The tax authority may access the data during a tax audit (Z1, Z2, Z3). | Section 147(6) AO; GoBD Rz. 163–167 |

For VAT purposes, storing and archiving e-invoices outside a GoBD-compliant data processing system does not, as a rule, breach section 14b(1) UStG (UStAE 14b.1(1) sentence 5). For other purposes, such as bookkeeping and tax audits, the GoBD requirements still apply (UStAE 14b.1(6) sentence 3). How the GoBD treat emails is covered in [GoBD and email archiving](/en/guides/gobd-email-archiving).

## What is not enough

- **Printing and filing on paper.** Even a printout of the PDF view does not replace the structured data.
- **Saving only the PDF of a ZUGFeRD invoice.** The invoice data is in the embedded XML. Converting the PDF to TIFF or another image format, or printing and rescanning it, or turning it into a plain image PDF, destroys the structured part.
- **Deleting the email as soon as the invoice is booked.** The email with the e-invoice attached is merely a means of transport (GoBD Rz. 121). The invoice itself must be kept, in the received format. If you delete the email, the e-invoice must still exist unaltered elsewhere.
- **Using the email mailbox as an archive.** In our assessment, a mailbox where users can delete or change messages without a log does not ensure immutability.
- **Losing the invoice files when you switch accounting software.** The data must remain available and readable for the whole period (GoBD Rz. 142–144).

## Example of how the period runs

An invoice dated 15 March 2026 must be kept for eight years. The period starts at the end of calendar year 2026 and ends on 31 December 2034. When periods are suspended, and why data should not always be deleted right after the period ends, is covered in [Retention periods for emails](/en/guides/email-retention-periods).

## An archive for e-invoices in your inbox

Most e-invoices arrive by email, and the BMF says an ordinary mailbox is enough for receiving them (UStAE 14.1(5)). That is where the problem starts. The invoice sits as an attachment in a mailbox that can be changed. PostTresor archives your incoming emails automatically, recognises e-invoices in them, checks them and stores them unalterably with a retention lock. We describe the process in [Archiving e-invoices automatically from email](/en/guides/e-invoice-email-archiving).

## Sources

Checked on 21 December 2026. The references were compared against the following sources.

- BMF circular of 15 Oct 2025 on the introduction of mandatory electronic invoicing (nos. 60, 61, amendments to UStAE sections 14.1, 14.4 and 14b.1): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- BMF circular of 14 Jul 2025 (GoBD, 2nd amendment; Rz. 76, 118, 119, 125, 131): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Weitere_Steuerthemen/Abgabenordnung/2025-07-14-GoBD-2-aenderung.pdf?__blob=publicationFile&v=4)
- GoBD as amended on 14 Jul 2025: [AO manual, Annex 33](https://ao.bundesfinanzministerium.de/ao/2026/Anhaenge/BMF-Schreiben-und-gleichlautende-Laendererlasse/Anhang-33/inhalt.html)
- [Section 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html), [section 14b UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html), [section 27 UStG](https://www.gesetze-im-internet.de/ustg_1980/__27.html)
- [Section 146 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html), [section 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)
