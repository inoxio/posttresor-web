---
layout: guide
ref: einvoice-xrechnung-zugferd
lang: en
permalink: /en/guides/xrechnung-vs-zugferd
title: "XRechnung vs. ZUGFeRD (Factur-X) | PostTresor"
headline: "XRechnung vs. ZUGFeRD (Factur-X): what is the difference?"
description: "XRechnung is purely structured, ZUGFeRD a hybrid of PDF and XML. Factur-X equals ZUGFeRD. Profiles, versions, Leitweg-ID and Peppol explained."
og_type: article
published: 2026-12-29
---

Both formats count as e-invoices because they comply with the European standard EN 16931. They differ in form: XRechnung is pure XML, ZUGFeRD is a PDF with embedded XML. Which other formats the law permits is covered in [E-invoicing in Germany: mandate, deadlines and formats](/en/guides/e-invoice-formats). The sources are in German; the quotations here are our own translation.

## The formats compared

| | XRechnung | ZUGFeRD / Factur-X |
|---|---|---|
| Type | purely structured (XML) | hybrid: PDF/A-3 with embedded XML |
| Readable | only with a visualisation application | PDF readable directly |
| Publisher | KoSIT (XStandards Einkauf) | FeRD (Germany) and FNFE-MPE (France) |
| Basis | EN 16931, Directive 2014/55/EU | EN 16931, UN/CEFACT Cross-Industry-Invoice, PDF/A-3 |
| Valid as e-invoice | yes | yes, from version 2.0.1 and except the profiles MINIMUM and BASIC-WL |

Sources: UStAE section 14.1(12) to (14); xeinkauf.de; ferd-net.de (see below).

The Federal Ministry of Finance (BMF) describes XRechnung as a "purely structured" standard that is not suited to visual inspection (section 14.1(13)). A hybrid format consists of a structured part and a human-readable part in one file (para. 14).

## Factur-X is ZUGFeRD

According to FeRD, Factur-X and ZUGFeRD are identical from version 2.0 of 24 March 2020. The format is developed jointly by the German FeRD and the French FNFE-MPE. It is called ZUGFeRD in Germany and Factur-X in France. The current version is ZUGFeRD 2.6 / Factur-X 1.10. It takes effect on 4 January 2027 and, according to FeRD, remains backward compatible apart from a few exceptions.

## ZUGFeRD profiles

ZUGFeRD has profiles that set the scope of the data. According to FeRD, these count as a complete invoice in Germany:

| Profile | Recognised as invoice |
|---|---|
| MINIMUM | no (booking aid) |
| BASIC WL | no (no invoice lines) |
| BASIC | yes |
| EN 16931 (COMFORT) | yes |
| EXTENDED | yes |

This matches the BMF statement that ZUGFeRD from 2.0.1 is permitted without the profiles MINIMUM and BASIC-WL (section 14.1(14)). There is also a reference profile XRECHNUNG, which allows an XRechnung to be carried in a ZUGFeRD file.

For hybrid files, the embedded XML is the invoice in Germany. If it is valid and can be extracted from the PDF, it is a valid e-invoice. Technical PDF/A errors are only a warning (FeRD, FAQ).

## XRechnung versions

According to KoSIT, XRechnung 3.0 has applied since 1 February 2024 and stays in force until at least 31 July 2027. A preliminary version of XRechnung 4.0 was published in September 2026, the final version is expected in spring 2027.

## Leitweg-ID

You need a Leitweg-ID only when sending an e-invoice to a public authority. It is not needed between businesses (B2B). If the format still asks for a value in that field (BT-10 "Buyer reference"), a placeholder such as "-" is enough for VAT purposes (BMF FAQ, question 6).

## Peppol

Peppol is not a format but a transmission network. It is operated by OpenPeppol and works on a 4-corner model. In Germany, KoSIT is the Peppol Authority on behalf of the IT Planning Council. The law prescribes no particular transmission route, and email is permitted as well (BMF FAQ, question 8).

## Which format?

Both are permitted. If a public contracting authority requires conformity to XRechnung, you must supply XRechnung (KoSIT). Otherwise the parties agree (section 14.1(12) sentence 5).

## For the archive it makes no difference

Both formats must be retained in the format received and unaltered. For ZUGFeRD that is the file with the embedded XML (GoBD margin no. 131). All requirements are in [Retaining and archiving e-invoices](/en/guides/e-invoice-retention). How PostTresor recognises both formats in the email inbox and stores them is described in [Archiving e-invoices automatically from email](/en/guides/e-invoice-email-archiving).

## Sources

- BMF letter of 15 Oct 2025 (UStAE section 14.1(12) to (14)): [PDF at bundesfinanzministerium.de](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5)
- [BMF: questions and answers on e-invoicing](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html) (questions 6 and 8)
- [XRechnung at XStandards Einkauf (KoSIT)](https://xeinkauf.de/xrechnung/)
- [Peppol Authority Germany (KoSIT)](https://xeinkauf.de/peppol/)
- [FeRD: FAQ on ZUGFeRD/Factur-X](https://www.ferd-net.de/standards/zugferd-faq)
- [FeRD: ZUGFeRD 2.6 / Factur-X 1.10, news of 8 Dec 2026](https://www.ferd-net.de/aktuelles-veranstaltungen/aktuelles/news/zugferd-26-neues-release-bringt-die-e-rechnung-weiter-voran)
- GoBD as of 14 July 2025 (margin no. 131): [AO-Handbuch, Annex 33](https://ao.bundesfinanzministerium.de/ao/2026/Anhaenge/BMF-Schreiben-und-gleichlautende-Laendererlasse/Anhang-33/inhalt.html)
