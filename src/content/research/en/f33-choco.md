---
title: "Choco: order capture needs customer context, not just transcription"
summary: "Choco's shift from restaurant ordering to distributor-side AI shows where messy inbound orders can create value - and why customer-specific product data, human review and local measurement still govern the result."
date: "2026-11-04"
tags: ["Agentic commerce", "Product information", "B2B commerce", "Commercial data"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "F33"
researchLayer: "funding"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/f33-choco.webp"
imageAlt: "Choco - organisation icon from choco.com"
imageWidth: 180
imageHeight: 180
imageSourceUrl: "https://choco.com/us/press/choco-achieves-unicorn-status"
imageSourceLabel: "choco.com"
imageKind: "organisation icon"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A food distributor may receive the same customer order by email, text message, voicemail, photograph, PDF or handwritten note. Transcribing the words is only the first step. The distributor still has to identify the customer, map shorthand to the right stock-keeping unit (SKU), interpret pack units and quantities, apply the right price and decide whether the order can be released.

## From restaurant messaging to distributor automation

Choco began as a mobile ordering and messaging layer connecting restaurants and suppliers. In 2019 it described an app intended to replace recurring voicemail and fax orders, with a reported presence in 15 cities across Europe and the United States. During the 2020 pandemic it also tested direct-to-consumer restaurant-quality produce websites in 17 markets; the retained reporting does not establish that this became a lasting product line. [1] [2]

The current proposition is distributor-side workflow automation. OrderAgent accepts email, SMS, images and documents, extracts order details, maps customer-specific catalogue terms and sends a structured order toward the distributor's enterprise resource planning (ERP) system. VoiceAgent addresses telephone ordering through OpenAI's Realtime API. Choco describes confidence thresholds, human review for edge cases, ground-truth datasets, monitoring and A/B testing; optional Autopilot is presented as bounded execution, not unrestricted autonomy. [6]

## What the reported results do - and do not - show

The 2026 OpenAI customer case reports more than 8.8 million annual orders, up to 50% lower manual order entry and 2x sales-team productivity without added headcount. It also reports 21,000 distributors and 100,000 buyers across the US, UK, Europe and the Gulf Cooperation Council. These are provider/OpenAI case-study claims: the publication does not provide the cohort, baseline, geography split or causal design, so they are not universal productivity or return-on-investment results. [6]

A named Colony Foods case says that after one year of OrderAgent the Massachusetts distributor saved at least two hours per day and reduced order-entry errors. This is a customer-reported account without an order denominator, before-and-after sample, control or independent audit. A 2020 trade report described one French supplier pilot of Choco's Broadcast feature with a 100% open rate and 53% purchase conversion; its sample size, period and conversion definition are not disclosed. [5] [9]

Current Choco and Dot Foods materials also cite 1m+ monthly orders, 99% AI order accuracy and 20% larger average order value. The 99% figure should not be confused with exact-line, unit, price or margin accuracy; it is a partner marketing claim with no published test population. [6] [10]

## The broader suite and its boundary

Choco also positions captured order data for branded ecommerce, sales prospecting, quoting support and customer-health signals. Its 2024 Sales Rep App added alerts, catalogue access, screenshot-to-order processing and menu scanning. A Dot Foods partnership extends the model to more than 4,000 Dot distributor customers, with ERP connection and an Endless Aisle of 42,000 Dot SKUs. [7] [8]

This is a useful data-and-workflow pattern for distributors. It is not evidence of an engineered industrial request-for-quotation or configure-price-quote system for drawings, revisions, tolerances, materials, tooling or production capacity.

## An illustrative distributor pilot

For an illustrative packaging or fastener distributor, begin in shadow mode with customer identity, authorised requester, customer aliases, seller SKU, pack-versus-each quantity, price-list version, substitutions, delivery window, inventory context and credit authority. Preserve the original message, extracted fields, confidence, ERP response, reviewer correction and timestamp. The order-desk or commercial owner - not the model or inbound message - remains authoritative for new SKUs, unusual quantities, stale prices, margin deviations, delivery changes, credit holds and substitutions.

Measure straight-through rate, exact-line and quantity accuracy, price and unit accuracy, duplicate and missed orders, review minutes, cycle time, margin leakage and customer escalations. Split results by input channel, customer, item complexity and exception type. A representative ground-truth set of 10–20 orders can start the benchmark, but a production sample is needed before broader write access. Include idempotency checks, role-based permissions, confidence thresholds and rollback before any Autopilot action.

## Commercial fit and open questions

Choco's strongest demonstrated fit is messy multi-channel order capture into ERP, followed by distributor ecommerce, sales and customer workflows. Dot customers are offered preferred support, discounted pricing and free ERP integration; current public numeric pricing and contract terms remain undisclosed. Budget for catalogue cleanup, ERP mapping, onboarding, reviewer labour, monitoring and rollback. [2] [10]

The evidence supports a credible operating B2B food-distribution vendor, not a controlled proof of universal 2x productivity, 99% accuracy or ROI. Buyers should confirm the supported country and language matrix, exact ERP connectors, data-retention terms, exports and commercial packaging in a distributor demo. The useful lesson is to govern commercial facts before granting an agent permission to act.

## Sources and next reading

- [Choco distributor platform](https://choco.com/us/) - Public overview; demo/request access for commercial use.
- [Choco restaurant ordering app on Apple App Store](https://apps.apple.com/us/app/choco/id1385672901) - Public listing; availability and regional terms may vary.
- [Choco restaurant ordering app on Google Play](https://play.google.com/store/apps/details?id=app.choco.chocoapp&hl=en_US) - Public listing; availability and regional terms may vary.
- [Dot Foods Choco partner page](https://www.dotfoods.com/choco/) - Public product information; Dot customer commercial access and discounts.

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://techcrunch.com/2019/10/28/choco-raises-33-5m-to-bring-restaurants-and-suppliers-a-modern-ingredient-ordering-platform/ "Choco raises $33.5M to bring restaurants and suppliers a modern ingredient ordering platform"
[2]: https://tech.eu/2020/04/16/choco-funding/ "Sustainable foodtech startup Choco raises $30.2 million"
[3]: https://www.insightpartners.com/ideas/choco-closes-100-million-series-b-to-build-a-global-connected-food-system/ "Choco Closes $100 Million Series B to Build a Global Connected Food System"
[4]: https://choco.com/us/press/choco-achieves-unicorn-status "Choco Achieves Unicorn Status in Quest to Drive Zero Food Waste in Supply Chains"
[5]: https://www.thepacker.com/news/foodservice/choco-app-connects-foodservice-distributors-restaurants "Choco app connects foodservice distributors with restaurants"
[6]: https://openai.com/index/choco/ "Choco automates food distribution with AI agents"
[7]: https://www.prnewswire.com/news-releases/choco-introduces-new-sales-rep-app-for-food-distributors-302282130.html "Choco Introduces New Sales Rep App for Food Distributors"
[8]: https://choco.com/us/press/dot-foods "Dot Foods and Choco Announce Strategic Partnership"
[9]: https://choco.com/us/stories/case-studies/colony-foods "Colony Foods: Reps Can Now Focus On Relationships"
[10]: https://www.dotfoods.com/choco/ "Choco"
