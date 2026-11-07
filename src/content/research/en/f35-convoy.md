---
title: "Convoy: freight automation did not remove market risk"
summary: "Convoy’s brokerage closure and successor platform show both the value and limits of automated freight execution: matching, tracking and payments can be structured, but liquidity, accountability and commercial authority remain human concerns."
date: "2026-11-04"
tags: ["Logistics", "Commercial data", "Infrastructure"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "F35"
researchLayer: "funding"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/f35-convoy.webp"
imageAlt: "Convoy - organisation mark from convoy.com"
imageWidth: 800
imageHeight: 270
imageSourceUrl: "https://convoy.com/brokers/"
imageSourceLabel: "convoy.com"
imageKind: "organisation mark"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

Convoy is useful because its original Seattle brokerage closed in October 2023, while its technology was acquired, relaunched and later sold. The successor Platform is not evidence that the former brokerage survived.

## What Convoy built - and what failed

Founded in 2015, Convoy reported growth from hundreds of loads per week in 2016 to tens of thousands by 2019, with matching handled automatically. By 2022, it described more than 400,000 trucks and major shippers. Its historical products included automated reloads, Instant Bidding, Convoy Go, Convoy Connect and QuickPay; these claims do not prove every feature remained active at closure. [7] [8]

The going concern nevertheless failed. Convoy’s chief executive said strategic-option work had not produced a transaction that could keep the business operating, amid a freight recession, tighter monetary conditions and contracting capital markets. Trucking Dive reported 533 layoffs; GeekWire reported headcount falling from about 1,500 at peak to about 500 before shutdown. Criticisms that Convoy lacked durable technical advantage are attributed views, not audited causal findings. [5] [6]

Flexport acquired the technology and intellectual property in November 2023, relaunched the Convoy Platform in 2024, and sold it to DAT in 2025. DAT announced eventual integration into DAT One. Flexport and DAT report carrier and adoption figures, including nearly 30,000 app carriers, but these are owner or acquirer claims rather than independently audited counts. [3] [4] [9]

## The successor workflow has stopping points

The current Platform is aimed at brokers. A broker sends eligible full-truckload loads from its transport-management system, sets maximum carrier pay, and receives automated bidding and matching based on market data. Carriers view, bid on or accept loads in the app. The workflow supports GPS, proof-of-delivery documents, accessorials, payouts and QuickPay. The broker remains broker of record and responsible for fulfilment. Scope covers single-driver dry-van, refrigerated and flatbed freight. [1]

The API makes the boundary concrete. Load creation and updates are validated synchronously; matching, booking, location, delivery, document and payment events can return through webhooks. GPS updates are documented every five minutes. A load can be updated or cancelled until carrier assignment; afterward, the Platform operations team is required. This is an execution layer with human commercial controls, not a fully autonomous transaction. [2]

The retained outcomes are similarly bounded. Convoy reported 100% automated matching in 2019. AWS material records company-reported GPS coverage of 95% of live loads and 100% of drop loads, more than 2.7 million facility reviews and a network of more than 400,000 trucks. A current broker-page testimonial says 30.7% of qualified opportunities shifted to Convoy booking within the first 30 days. The sources disclose no independent audit, complete denominator, comparison period, causal savings result or current-platform service-level dataset. [7] [10] [1]

## An illustrative broker test

For a manufacturer, distributor or shipper moving standard U.S. full-truckload freight, this is an illustrative application, not a reported deployment. Start with one lane and equipment cohort. Normalize origin and destination, dates, equipment, cost ceiling, carrier identity, status, location and documents. Preserve immutable external IDs, revisions and webhook idempotency. Keep price, cancellation, accessorial, payout and broker-of-record decisions with named human owners.

Measure coverage time, tender acceptance, fraud incidents, exception rate, manual minutes, accessorial leakage and contribution margin against a baseline. Test stale or duplicate loads, invalid addresses, unsupported equipment, changed authority and failed webhooks. Public pricing and implementation costs were not found, so integration, permissions, cleanup, exception staffing and exit work belong in the business case. Testimonials, funding and matching claims are not proof of return on investment. [1] [2]

## Funding and the practical lesson

The retained funding lead lists Series C at $185 million, Series D at $400 million and Series E at $160 million; its email dates are not certified closing dates. TechCrunch verifies Series D and a $2.75 billion post-money valuation. GeekWire verifies a 2022 $260 million headline comprising $160 million equity plus $100 million venture debt, alongside a $3.8 billion valuation. The $185 million Series C lead remained unverified; do not sum these mentions as venture capital. [7] [8]


## Sources and next reading

- [Convoy Platform broker workflow](https://convoy.com/brokers/) - public product information; sign-up/contact gate for use.
- [Convoy Platform API documentation](https://docs.convoy.com/docs/overview) - public documentation; authorized broker access required.
- [Convoy Platform production API](https://developer.convoy.com/broker) - authorized integration endpoint.
- [Convoy Platform demo API](https://demo-developer.convoy.com/broker) - documented demo endpoint; authorization required.
- [Convoy carrier app](https://play.google.com/store/apps/details?id=com.convoy.driver) - public app listing; carrier account requirements may apply.

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://convoy.com/brokers/ "Convoy Platform broker workflow and customer claims"
[2]: https://docs.convoy.com/docs/overview "Convoy Platform API overview and lifecycle limits"
[3]: https://www.flexport.com/blog/why-we-bought-built-and-sold-the-convoy-platform/ "Why We Bought, Built, and Sold the Convoy Platform"
[4]: https://www.prnewswire.com/news-releases/flexport-launches-the-convoy-platform-restores-leading-trucking-technology-to-market-302068490.html "Flexport Launches the Convoy Platform"
[5]: https://www.truckingdive.com/news/digital-brokerage-convoy-shuttering-operations/697246/ "Convoy closes, unable to find buyer"
[6]: https://www.geekwire.com/2023/convoy-collapse-read-ceos-memo-detailing-sudden-shutdown-of-seattle-trucking-startup/ "Convoy collapse: CEO memo and shutdown reporting"
[7]: https://techcrunch.com/2019/11/13/convoy-raises-400-million-to-expand-its-on-demand-trucking-platform/ "Convoy raises $400 million to expand its on-demand trucking platform"
[8]: https://www.geekwire.com/2022/convoy-valued-at-3-8b-after-raising-260m-to-hit-the-gas-on-digital-freight-marketplace/ "Convoy valued at $3.8B after raising $260M"
[9]: https://www.truckinginfo.com/news/dat-to-acquire-convoy-automated-freight-matching-platform-from-flexport "DAT to acquire Convoy automated freight-matching platform"
[10]: https://aws.amazon.com/blogs/business-intelligence/convoy-uses-amazon-quicksight-to-help-shippers-and-carriers-improve-efficiency-and-save-money-with-data-driven-decisions/ "Convoy uses Amazon QuickSight for data-driven decisions"
[11]: https://www.jbhunt.com/our-company/newsroom/2022/12/convoy-jb-hunt-uber-freight-join-forces-api-standards-across-freight-shipments "Convoy, J.B. Hunt, and Uber Freight form Scheduling Standards Consortium"
