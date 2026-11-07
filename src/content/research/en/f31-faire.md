---
title: "Faire: wholesale discovery scales, but catalog data still needs control"
summary: "Faire connects brands with retailers and newer business-use buyers through catalog discovery, ordering, payments and operational integrations. Its reported scale is material, but the case also shows why POS data quality, retained reorders and human approval matter more than an AI label or marketplace volume alone."
date: "2026-11-04"
tags: ["B2B commerce", "Product discovery", "Commercial data", "Agentic commerce"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "F31"
researchLayer: "funding"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/f31-faire.webp"
imageAlt: "Faire - organisation mark from www.faire.com"
imageWidth: 800
imageHeight: 100
imageSourceUrl: "https://www.faire.com/how-faire-works"
imageSourceLabel: "www.faire.com"
imageKind: "organisation mark"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A buyer may know the category it needs without knowing which brand or supplier can fulfil it. Faire addresses that discovery problem with a two-sided wholesale marketplace: brands upload catalogues and set terms; approved buyers search, order, pay and manage returns. Faire supports standardized catalog buying, not bespoke engineering quotation or approval.

## What Faire does - and where it stops

Faire, founded in 2017, lets brands apply, publish products and manage orders while retailers create free accounts, search listings and, when eligible, use Net 60 terms. Faire provides transaction and payment infrastructure and offers free returns for 60 days on a retailer’s first order from each brand. Coverage includes the United States, Canada, the United Kingdom, Europe, Australia and New Zealand; eligibility, tax, shipping and category rules vary by market. [1] [4] [13]

The workflow stops at discovery, commercial ordering, payment, returns and operational integration. The retained research found no evidence of engineering drawing or revision control, tolerance review, capacity reservation, co-design, negotiated project quotation or a binding industrial offer. Non-SKU custom work therefore needs a separate intake, document/version process, technical review and human quote approval.

For North American brands, published marketplace economics are a 15% commission plus a one-time $10 new-customer fee; Faire Direct orders are at 0% commission. Payout processing is 3.5% + $0.30 next day, 2.4% + $0.30 at 30 days, or 1.9% + $0.30 at 60 days. These are commercial terms, not an ROI result: margin, shipping, duties, tax, returns, payment timing, staff review and duplicate-SKU cleanup belong in the business case. [2] [3]

## Scale is useful only with clean product records

Brands can connect through partners such as Shopify, WooCommerce, PrestaShop, Shipstation and inventory or accounting tools, and Faire provides an open brand API for catalog, inventory, orders, fulfilment and reporting. Retailers have POS connections for Shopify, Square, Clover and Lightspeed Retail X-Series; only one POS can be connected to a Faire account, and no retailer API is documented. [2] [11] [12]

The POS integration can sync images, titles, descriptions, categories, prices, taxes and SKU fields, refreshing every 30 minutes. Faire requires an individual SKU but not a UPC or barcode. Lightspeed inventory flows one way into Faire, the integration does not create purchase orders, and adding an item instead of linking an existing record can create duplicates or incorrect supplier information. Controls should include canonical SKU and entity IDs, variant/unit/tax validation, duplicate detection before creation, approval for new products, reconciliation and an emergency disconnect. [12]

## Reported outcomes need their denominators

Faire reports that, since 2022, international retailer spend rose 20% per order and 156% per year, international brands received 123% more orders, and more than one in five new retailer-brand relationships produced a second order within 90 days. These are provider-reported cohort comparisons with no disclosed control group, absolute baseline or independent audit. [8]

Its March 2026 Lightspeed announcement reports nearly 75,000 integrated retailers and more than 10 million products synced, plus nearly 20% more orders among retailers with deeper integration. That is an observational association, not randomized causal ROI. Faire also describes nearly 5,000 pilot business-use buyers placing millions of dollars of orders after expansion to restaurants, hotels, corporate buyers and event companies. Named users include JW Marriott San Francisco Union Square; brands retain opt-in and order-approval controls. [9] [10]

Linen Tales reported more than $3 million in order volume and nearly 2,000 retailers; this is a company-published testimonial, not an independently measured customer return. [8] [13]

## The growth lesson and an illustrative pilot

Faire’s later account describes falling retention, incentive-driven customers, complaints and site slowdown, followed by spending and headcount reductions. TechCrunch reported approximately 250 layoffs, or 20% of staff, in November 2023 after an earlier 7% cut; CEO-reported 2025 recovery figures were not documented for the CNBC interview. Test retained reorders and contribution quality, not registrations or AI novelty. [7] [14]

For an illustrative industrial workshop, Faire could be tested for standardized safety supplies, office goods, hospitality products or dealer-resale SKUs. This is not a reported deployment. Define supplier, item, variant, unit, tax and landed-cost fields; sample AI-generated descriptions for factual errors; and require a named buyer or finance owner to approve vendors, prices, quantities, duties and payments. Measure duplicates, stockout or oversell exceptions, reorders, landed cost and staff hours against a baseline. Broader AI-assisted buying remains conditional because no shipped specification, permissions model or audit trail was verified. [10] [15]

## Sources and next reading

[Faire marketplace](https://www.faire.com/) - public marketplace landing page; account required to transact.

[How Faire Works](https://www.faire.com/how-faire-works) - public workflow and commercial overview.

[Faire Developers](https://developers.faire.com/) - public developer documentation; account required to build or test brand integrations.

[Software integrations](https://www.faire.com/support/articles/360037964391) - public integration catalogue and API guidance.

[Retailer POS integrations](https://www.faire.com/support/articles/360037248712) - public documentation; connected account and supported POS required.

[Brand pricing](https://www.faire.com/support/articles/360015893392) - public North American commission and payout schedule.

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://www.faire.com/how-faire-works "What Is Faire & How It Works for Retailers and Brands"
[2]: https://www.faire.com/support/articles/360037964391 "Software integration with Faire"
[3]: https://www.faire.com/support/articles/360015893392 "How much does it cost to sell on Faire if I’m based in North America?"
[4]: https://www.faire.com/support/articles/360015892572 "What are the benefits of buying on Faire?"
[5]: https://www.faire.com/news/2022-03-25-faire-announces-growth-in-the-u-k "Faire Announces Growth in the U.K."
[6]: https://www.reuters.com/legal/transactional/online-marketplace-faires-400-mln-funding-lifts-valuation-124-bln-2021-11-16/ "Online marketplace Faire’s $400 mln funding lifts valuation to $12.4 bln"
[7]: https://techcrunch.com/2023/11/03/faire-layoffs-20-staff/ "Wholesale marketplace Faire lays off 20% of staff"
[8]: https://www.faire.com/news/faire-marks-five-years-of-growth-outside-north-america "Faire Marks Five Years of Growth Outside North America"
[9]: https://www.faire.com/news/faire-opens-its-wholesale-platform-to-millions-of-business-use-buyers "Faire Opens Its Wholesale Platform to Millions of Business-Use Buyers"
[10]: https://www.faire.com/news/2026-03-31-faire-launches-lightspeed-integration "Faire Launches Lightspeed Integration"
[11]: https://developers.faire.com/ "Faire Developers"
[12]: https://www.faire.com/support/articles/360037248712 "Can I connect my Faire account to my Point of Sale system?"
[13]: https://www.faire.com/news/2025-08-06-faire-expands-platform-to-35-countries-worldwide "Faire Expands Platform to 35 Countries Worldwide"
[14]: https://www.cnbc.com/make-it/2026/03/19/faire-ceo-growing-too-fast-nearly-sank-company-how-we-fixed-it.html "Faire CEO: Growing too fast nearly sank company - how we fixed it"
[15]: https://www.faire.com/news/2025-11-17-a-milestone-for-faire "A Milestone for Faire, Our Retailers and Brands"
