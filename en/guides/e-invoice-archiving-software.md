---
layout: guide
ref: einvoice-archive-software
lang: en
permalink: /en/guides/e-invoice-archiving-software
title: "E-Invoice Archiving Software: Checklist | PostTresor"
headline: "Archiving software for e-invoices: what to look for"
description: "What an archive for e-invoices must do under German rules: original format, immutability, log, index, data access. With references and a checklist."
og_type: article
published: 2026-12-29
---

German VAT law does not require a particular archive system for e-invoices. As a rule, it does not breach section 14b(1) UStG if e-invoices are stored outside a GoBD-compliant data processing system (UStAE section 14b.1(1) sentence 5). For bookkeeping and tax audits, however, the GoBD still apply (section 14b.1(6) sentence 3). The checklist below summarises what an archive must then provide. The sources are in German; the quotations here are our own translation.

## Checklist

| Requirement | What the archive must do | Reference |
|---|---|---|
| Original format | Store the e-invoice in the format received, for ZUGFeRD with the embedded XML. | GoBD margin no. 131; UStAE section 14b.1(1) |
| No conversion | Do not change the format or reduce machine-readability. | GoBD margin no. 129 |
| Unalterable | Prevent deletion, overwriting and changes. Hardware, software or organisation can achieve this. Mere storage in a file system usually does not suffice. | GoBD margin nos. 108, 110 |
| Log | Log changes and deletions so that the original content remains identifiable. | section 146(4) AO; GoBD margin nos. 59, 111 |
| Timely | Secure documents against loss as soon as possible after receipt. | GoBD margin no. 67 |
| Index | Give each document a traceable, unique index and keep the link for the entire period. | GoBD margin no. 122 |
| Retention period | Eight years from the end of the year of issue. | section 14b(1) UStG |
| Origin, content, legibility | Authenticity of origin, integrity of content and legibility throughout the period. | section 14b(1) sentence 2, section 14(3) UStG |
| Data access | Allow the tax authority access: Z1 (read-only access), Z2 (evaluation by you), Z3 (data handover in a machine-readable format). | section 147(6) AO; GoBD margin nos. 165 to 167 |
| Procedural documentation | Describe the process from creation through indexing, storage and retrieval to protection against loss. | GoBD margin nos. 151 to 153 |
| System change | Data including metadata must stay evaluable after a change or migration. Extracts, reports or print files do not suffice. | GoBD margin nos. 142 to 144 |

## Questions for the provider

- Is the file stored exactly as it arrived, also for ZUGFeRD and XRechnung?
- What happens to an invoice that is not technically valid? Under section 14b(1) UStG all received invoices must be retained, so it must not be discarded.
- How is immutability implemented, and how are changes logged?
- Which export formats exist for Z3, and what does read-only access for auditors look like?
- Is there a description for your procedural documentation?
- How does your data come out again if you change provider?
- Where is the data stored? (Section 14b(2) UStG governs the place of retention: in principle within Germany, with online access also in the rest of the EU.)

## PostTresor

PostTresor archives incoming emails automatically, detects e-invoices in them, checks them and stores them unalterably with an index and a retention lock. How this works in detail is described in [Archiving e-invoices automatically from email](/en/guides/e-invoice-email-archiving). The general retention requirements are in [Retaining and archiving e-invoices](/en/guides/e-invoice-retention).

## Sources

- BMF letter of 15 Oct 2025 (amendment of UStAE section 14b.1): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- GoBD as of 14 July 2025 (margin nos. 59, 67, 108, 110, 111, 122, 129, 131, 142 to 144, 151 to 153, 165 to 167): [AO-Handbuch, Annex 33](https://ao.bundesfinanzministerium.de/ao/2026/Anhaenge/BMF-Schreiben-und-gleichlautende-Laendererlasse/Anhang-33/inhalt.html)
- [§ 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html), [§ 14b UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html)
- [§ 146 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html), [§ 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)
