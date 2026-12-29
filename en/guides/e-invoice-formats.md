---
layout: guide
ref: einvoice-formats
lang: en
permalink: /en/guides/e-invoice-formats
title: "E-Invoicing in Germany: Mandate and Formats | PostTresor"
headline: "E-invoicing in Germany: mandate, deadlines and permitted formats (XRechnung, ZUGFeRD)"
description: "Germany's B2B e-invoicing mandate applies since 2025. Valid formats (XRechnung, ZUGFeRD 2.0.1+), deadlines and what is not an e-invoice."
og_type: article
published: 2026-12-21
modified: 2026-12-29
last_modified_at: 2026-12-29
---

An e-invoice (*E-Rechnung*) is an invoice issued, transmitted and received in a **structured electronic format** that allows electronic processing (section 14(1) sentence 3 UStG). A PDF that merely looks like an invoice is **not** an e-invoice. This article explains when the mandate applies and which formats are permitted. How to retain e-invoices is covered in [Retaining and archiving e-invoices](/en/guides/e-invoice-retention). The sources are in German; the quotations here are our own translation.

## Since when does the e-invoicing mandate apply?

E-invoices have been mandatory between domestic businesses since 1 January 2025 (section 14(2) sentence 2 no. 1 UStG). For **issuing** them, transitional periods apply (section 27(38) UStG):

| Period | Issuing | Receiving |
|---|---|---|
| until 31 Dec 2026 | Paper or another electronic format (e.g. an ordinary PDF) allowed with the recipient's consent | Must be able to receive e-invoices |
| 1 Jan 2027 to 31 Dec 2027 | Paper or other format still allowed if the issuer's total turnover in the previous year was at most EUR 800,000. EDI invoices are also still possible with the recipient's consent. | Must be able to receive e-invoices |
| from 1 Jan 2028 | E-invoice for everyone | Must be able to receive e-invoices |

**Receiving** e-invoices has had to be possible since 1 January 2025. An ordinary email mailbox is enough, a separate one is not required. This also applies to small businesses (UStAE 14.1(5)). More in [Receiving e-invoices](/en/guides/e-invoice-receiving). Issuing an e-invoice to a domestic business does not need the recipient's consent (14.1(4)).

The mandate also covers credit notes, invoices under section 13b UStG between domestic businesses and invoices to businesses that make only VAT-exempt supplies (BMF circular of 15 Oct 2025, no. 17).

**Exceptions.** Small-amount invoices up to EUR 250, invoices from small businesses and tickets may still be issued as other invoices. Using another electronic format for small-amount invoices and small-business invoices needs the recipient's consent (no. 22). Invoices to consumers (B2C) are not affected either, because the mandate applies only if the recipient obtains the supply for their business (14.1(4)).

## Which formats are permitted?

Any structured format that complies with the European standard **EN 16931** is permitted (section 14(1) sentence 6 no. 1 UStG). The BMF names these formats explicitly (UStAE 14.1(12)–(15)):

| Format | Type | Notes |
|---|---|---|
| **XRechnung** | purely structured (XML) | National standard based on EN 16931. Not suited to the human eye; a visualisation application displays it. |
| **ZUGFeRD** (French: Factur-X) version 2.0.1 and later | hybrid: PDF with embedded XML | All profiles are permitted except **MINIMUM** and **BASIC-WL**. The embedded XML is authoritative and takes precedence over the PDF image if they differ. |
| Other European formats under EN 16931 | varies | Use is not limited to national formats. The parties agree which permitted format applies. |
| Agreed formats, e.g. **EDI** | structured | Permitted if the data required by the UStG can be extracted correctly and completely into a format that complies with or is interoperable with EN 16931. |

Whether a file meets EN 16931 can be checked with a suitable validation application (UStAE 14.1(13)). The differences between XRechnung and ZUGFeRD are in [XRechnung vs. ZUGFeRD (Factur-X)](/en/guides/xrechnung-vs-zugferd).

## What is not an e-invoice?

- **Paper, an ordinary PDF, an image file (JPG, PNG, TIFF) or a Word document.** These are other invoices. They are still allowed for a transitional period (see the table above), but not afterwards.
- **ZUGFeRD files in the MINIMUM and BASIC-WL profiles.** They do not contain all mandatory particulars.
- **Files with format errors.** If the file violates the permitted syntax or the technical requirements of the format, it is another invoice in another electronic format (BMF circular of 15 Oct 2025, no. 6a).
- **Files with business rule errors.** These are logical errors, for example a missing mandatory field or a tax amount that does not match the tax rate (no. 6b). For VAT purposes such a file generally remains an e-invoice, but it must contain the mandatory particulars under sections 14 and 14a UStG correctly and completely (BMF circular of 15 Oct 2026, nos. 22, 23). Technically, however, a file with a business rule error is no longer compliant with EN 16931.

A faulty file, or one that counts only as another invoice, is still an invoice and must be kept. An archive must therefore not discard or correct invoices because of a validation error, but keep the original unaltered.

## How are e-invoices transmitted?

The law prescribes no transmission route. E-invoices may be transmitted by email, by download from a web portal, by EDI, via an interface or through shared access to a central storage location. The parties agree on format and route under civil law (UStAE 14.1(4)). In practice, an email with an XML or ZUGFeRD attachment is the most common route. The BMF announces that it will still review its rules in light of the requirements of a future reporting system (BMF circular of 15 Oct 2026, no. 1).

## And archiving?

Each of these formats must be kept unaltered, and the XML data is the authoritative part. The details are in [Retaining and archiving e-invoices](/en/guides/e-invoice-retention). How PostTresor takes e-invoices from your email inbox into the archive automatically is described in [Archiving e-invoices automatically from email](/en/guides/e-invoice-email-archiving).

## Sources

- BMF circular of 15 Oct 2025 (nos. 6a, 6b, 17, 22; UStAE sections 14.1 and 14.4): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- BMF circular of 15 Oct 2026, supplementary rules (nos. 22, 23): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf?__blob=publicationFile)
- [BMF: questions and answers on e-invoicing](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html)
- [Section 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html), [section 27 UStG](https://www.gesetze-im-internet.de/ustg_1980/__27.html)
