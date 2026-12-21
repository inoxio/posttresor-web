---
layout: guide
ref: einvoice-workflow
lang: en
permalink: /en/guides/e-invoice-email-archiving
title: "Archive E-Invoices Automatically from Email | PostTresor"
headline: "Archiving e-invoices automatically from email: how it works"
description: "PostTresor detects e-invoices (XRechnung, ZUGFeRD) in your inbox, validates them and archives them unaltered for 8 years."
og_type: article
published: 2026-12-21
---

Most e-invoices reach businesses as an email attachment, as an XRechnung (XML) or as a ZUGFeRD PDF with embedded XML. To stand up to a later tax audit, they must be available for eight years in their original format, unaltered and machine-readable (see [Retaining and archiving e-invoices](/en/guides/e-invoice-retention)). PostTresor does this without manual work. The invoice is recognised directly from the email and taken into the archive. The sources are in German; the quotations here are our own translation.

## How archiving works in nine steps

| Step | What happens | Why |
|---|---|---|
| 1. Secure on receipt | The email is taken into the archive completely and unaltered on arrival, with headers and all attachments. | Records must be secured promptly against loss, in the format in which they were received (GoBD Rz. 67, 131). |
| 2. Checksum and timestamp | A checksum (hash) is calculated for the whole email and each attachment on receipt and stored with the time of receipt. | This lets you prove later that the content is intact (section 14(3) UStG; GoBD Rz. 107–111). |
| 3. Detect the e-invoice | Attachments are checked by content, not by file name: XML under XRechnung or EN 16931 (UBL or CII syntax) and PDFs with embedded ZUGFeRD XML. | Only structured data counts as an e-invoice. An ordinary PDF does not (section 14(1) sentence 3 UStG). |
| 4. Extract the structured part | The embedded XML is read out bit for bit and stored as its own archive entry with a reference to the email. The original stays untouched. No conversion takes place. | The structured part must exist intact in its original form (UStAE 14b.1; GoBD Rz. 125). |
| 5. Validate formally | The XML is validated against the format and business rules of EN 16931. The result (passed, business rule error, format error) is stored as metadata. | Validation is expressly provided for (BMF circular of 15 Oct 2025, nos. 6a, 35a). The result is a hint; the invoice is kept in every case. |
| 6. Preserve the signature | If the invoice carries a qualified signature or seal, that information is kept as evidence too. | Required even after the signature's validity has expired (UStAE 14b.1(6) sentence 2). |
| 7. Index | Invoice number, date, issuer, recipient, amount, format and profile are taken from the XML as a search index. The index is kept separate from the original. | Each document needs a unique, traceable index that does not impair the original state (GoBD Rz. 122, 123). |
| 8. Set the retention lock | The period starts at the end of the invoice year and ends eight years later. Until then the invoice cannot be deleted or changed. Every action is logged. | No early deletion; changes and deletions must be logged (section 14b(1) UStG; section 146(4) AO; GoBD Rz. 58, 59, 119). |
| 9. Display and export | The invoice can be displayed in readable form. The original XML and the email can be exported unaltered for an audit, including as a machine-readable data set. | Legibility and machine readability for the whole period; data access by the tax administration (UStAE 14.4(3), 14b.1(5); GoBD Rz. 163–167). |

## What PostTresor deliberately does not do

- **Convert nothing.** The ZUGFeRD PDF is not converted into another format, and the XML is not rewritten or "repaired". Under the GoBD, conversion is allowed only under narrow conditions (Rz. 135), and for e-invoices machine readability must not decrease.
- **Discard nothing.** An invoice with a format or business rule error is archived anyway and only flagged. It may be another invoice or remain an e-invoice for VAT purposes, but it must be kept in every case.
- **Change nothing.** Checksum, index and validation result sit next to the original and do not alter it.
- **Decide nothing that the business must decide.** Whether an invoice is correct on the merits, whether input VAT is deducted or how it is booked remains for the business and its accounting team.

## How this fits your process documentation

The GoBD require process documentation (*Verfahrensdokumentation*) for every data processing system (Rz. 151–154). For the inbound route of e-invoices it should record which mailboxes e-invoices arrive in, how and when they are archived, how integrity and legibility are ensured, who has access and how the data is provided in a tax audit. Responsibility for the propriety of the overall process stays with the business (Rz. 21). PostTresor supplies technical building blocks that feed into this documentation. The tax administration does not confirm that a system is compliant (Rz. 180).

## What to prepare before you start

1. **Which mailboxes do your e-invoices arrive in?** These mailboxes belong in the archive.
2. **Who books the invoice, and where does it end up in addition?** Your accounting software has its own retention duties for its records.
3. **Do you have process documentation?** It should be extended with the inbound route of e-invoices.
4. **Do you issue e-invoices yourself?** Outgoing invoices must also be kept for eight years. With an invoicing program it is enough if a content-identical duplicate can be produced at any time (GoBD Rz. 76).

If you would like to archive e-invoices with PostTresor, or you have requirements for the process, [get in touch](/en/#contact).

## Sources

Checked on 21 December 2026. Mapping the steps to the requirements is our assessment based on the following sources.

- BMF circular of 15 Oct 2025 (nos. 6a, 35a, 60; UStAE sections 14.1, 14.4, 14b.1): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- BMF circular of 14 Jul 2025 (GoBD, 2nd amendment): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Weitere_Steuerthemen/Abgabenordnung/2025-07-14-GoBD-2-aenderung.pdf?__blob=publicationFile&v=4)
- GoBD as amended on 14 Jul 2025: [AO manual, Annex 33](https://ao.bundesfinanzministerium.de/ao/2026/Anhaenge/BMF-Schreiben-und-gleichlautende-Laendererlasse/Anhang-33/inhalt.html)
- [Section 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html), [section 14b UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html), [section 146 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)
