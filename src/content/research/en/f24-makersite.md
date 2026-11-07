---
title: "Makersite: product intelligence before the binding offer"
summary: "Makersite shows how manufacturers can connect BOM, supplier and lifecycle data to design and sourcing decisions, while its customer cases also show why data quality and human approval remain essential."
date: "2026-11-04"
tags: ["Manufacturing", "Product information", "Commercial data", "Procurement"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "F24"
researchLayer: "funding"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/f24-makersite.webp"
imageAlt: "Makersite - organisation icon from makersite.io"
imageWidth: 800
imageHeight: 800
imageSourceUrl: "https://makersite.io/"
imageSourceLabel: "makersite.io"
imageKind: "organisation icon"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A manufacturer can have a bill of materials (BOM), supplier declarations and process data spread across CAD, enterprise resource planning, product-lifecycle systems and spreadsheets, yet still struggle to answer a basic question: which design or sourcing choice best balances cost, carbon, compliance and risk? A plausible answer is not enough if the underlying component, revision or supplier record is wrong.

## What Makersite does

Makersite is a Germany-origin product-lifecycle intelligence platform for manufacturers. Its documented workflow imports product files, standardizes entities and relationships, maps components, materials, substances, processes and suppliers to reference data, and builds a graph-based digital twin. Teams can then run lifecycle assessment (LCA), product-carbon-footprint (PCF), compliance, supply-risk, should-cost and what-if analyses, with visualizations and exports for human decision-makers. Public evidence does not show Makersite selecting a supplier, placing an order or issuing a binding offer. [1] [2] [3] [4]

The platform is therefore better understood as a governed enrichment and decision layer than as a system of record or an autonomous procurement agent. It advertises alternative materials, processes, suppliers and locations, make-or-buy analysis, REACH and RoHS checks, Scope 1–3 reporting, environmental product declaration (EPD) and PCF generation, and supply-chain risk analysis. Approval workflows, version control, permissions and audit trails are intended to keep unvalidated changes out of shared decision data. Capability, tolerance, capacity, lead time and commercial authority still require expert review before a custom-work estimate becomes a binding offer. [2] [3] [17]

## The results are concrete, but not universal ROI

The strongest public evidence is provider-published customer work. Microsoft reports supplier-primary-data coverage rising from an average 20% to over 70%, and Surface Pro 10 lifecycle carbon falling by up to 28% within two years. This is a device baseline comparison, not company-wide return on investment: the case discloses no control group or independent causal decomposition. [11]

Lenovo’s case reports roughly 2.5 million supplier full-material declarations and thousands of configuration-level, ISO-aligned PCFs. It also records unavailable or inaccurate supplier-specific data and implausible declarations; teams manually shifted to shared components and added supplier checks. That demonstrates scale and a real failure mode, not an audited ROI or tender-win rate. [12]

Pukka Herbs reports that a May 2022 supplement-packaging change was 67% lighter than the former glass-jar and outer-carton configuration, with a 58% greenhouse-gas saving identified using Makersite. The provider case also says decision time fell from two-to-three months of external-consultancy work to two-to-three days. Pukka’s own page corroborates the broader packaging context, but not the 58% causal attribution. Schneider Electric’s announced use across more than 200,000 SKUs is a portfolio commitment, not a realised-benefit metric. [13] [14] [18]

## Data quality is the operating constraint

Makersite describes more than 140 external sources, and a newer page says more than 150. Reference data can be customized to a client supply chain, but matching cannot repair missing or false inputs. Microsoft’s implementation makes the boundary visible: AI mapped BOM and declaration content, while Microsoft lifecycle-assessment experts handled supplier-data collection, quality analysis and representativeness checks. [4] [10] [11]

The integration surface is credible for an industrial stack: APIs, standard-file import and export, document storage, business-intelligence reporting, and connections for Siemens Teamcenter, PTC Windchill, Autodesk Inventor/Fusion and Ansys Granta. PTC independently describes bi-directional Windchill BOM transfer and return of supply-chain and environmental analysis. The 2026 SiGREEN acquisition and Mattermaps rebrand add a standalone exchange for verified PCF and supply-chain data, but the public announcement does not establish how deeply it is technically unified with core Makersite analytics. [8] [9] [15] [16]

## An illustrative first pilot

For an illustrative manufacturer, start with one bounded product family rather than a company-wide data migration. Preserve immutable product and revision identifiers, units, material compatibility, supplier permissions, source timestamps and stale-price checks. Measure resolved BOM-line rate, revision and unit error rate, supplier-primary-data coverage, human review hours, scenario-to-approved-design conversion and whether decisions survive procurement and quality review.

Keep AI mapping approval and exception queues for implausible declarations. Require second-person sign-off before a customer-facing PCF, EPD, cost or offer. Treat the output as a scenario until engineering, quality and commercial owners approve it. Public pricing, contract units, implementation fees, usage limits and total cost of ownership are not disclosed, so budget data cleansing, supplier onboarding, integration, domain review, security and exception handling before claiming a business case. [2] [3] [11] [12]

## Sources and next reading

[Makersite platform demo](https://makersite.io/makersite-platform-demo/) (public landing page; live access gated) · [Product data management](https://makersite.io/features-and-benefits/product-data-management/) · [Product costing](https://makersite.io/features-and-benefits/product-costing/) · [Technology partners](https://makersite.io/technology-partners/) · [Mattermaps](https://mattermaps.com) (commercial access details unverified)

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://makersite.io/ "Makersite | AI-Powered Product Lifecycle Intelligence"
[2]: https://makersite.io/features-and-benefits/product-data-management/ "Product data management"
[3]: https://makersite.io/features-and-benefits/product-costing/ "Product Costing"
[4]: https://makersite.io/makersite-platform-demo/ "Makersite demo"
[5]: https://makersite.io/press/makersite-series-a/ "Makersite secures $18M investment"
[6]: https://techcrunch.com/2022/10/18/makersite-lands-18m-to-help-companies-manage-product-supply-chains/ "Makersite lands $18M to help companies manage product supply chains"
[7]: https://makersite.io/press/makersite-raises-60m-in-series-b-with-ai-product-life-cycle-intelligence/ "Makersite Raises €60M in Series B"
[8]: https://makersite.io/press/makersite-acquires-sigreen/ "Makersite to Acquire Siemens’ SiGREEN Platform"
[9]: https://makersite.io/press/sigreen-becomes-mattermaps-as-makersite-completes-ownership-transition/ "SiGREEN Becomes Mattermaps as Makersite Completes Ownership Transition"
[10]: https://ecoinvent.org/blog/partner-spotlight-interview-with-fabian-hassel-of-makersite/ "Partner Spotlight: Interview with Fabian Hassel of Makersite"
[11]: https://makersite.io/customer-story/microsofts-lca-methodology/ "Microsoft’s LCA methodology with Makersite"
[12]: https://makersite.io/customer-story/lenovo-strengthens-enterprise-competitiveness-sustainability-with-configuration-level-pcfs/ "Lenovo strengthens competitiveness with configuration-level PCFs"
[13]: https://makersite.io/customer-story/how-pukka-herbs-decreased-their-packaging-ghg-emissions-by-58/ "Pukka Herbs decreased their packaging GHG emissions by 58%"
[14]: https://www.pukkaherbs.com/uk/en/wellbeing-articles/pukkas-sustainable-packaging "Pukka’s sustainable packaging"
[15]: https://www.ptc.com/en/blogs/corporate/ptc-makersite-accelerate-sustainable-product-development "PTC and Makersite accelerate sustainable product development"
[16]: https://makersite.io/technology-partners/ "Technology Partners"
[17]: https://makersite.io/makersite-ai-data-apps/ "AI, data and apps for decision-making at scale"
[18]: https://makersite.io/get-to-net-zero/epd-automation-and-scale/ "Scale EPDs by automating every step of the way"
