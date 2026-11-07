---
title: "hexafarms: yield visibility is useful before it becomes farm autonomy"
summary: "The Berlin agtech’s sensors, forecasting and crop scouting show how commercial growers can turn production data into better planning. Its customer metrics remain provider-reported, so a bounded crop-and-zone pilot is the right next step."
date: "2026-11-04"
tags: ["Agriculture", "Commercial data", "AI evaluation", "Robotics"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "F48"
researchLayer: "funding"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/f48-hexafarms.webp"
imageAlt: "hexafarms - organisation mark from hexafarms.com"
imageWidth: 1200
imageHeight: 154
imageSourceUrl: "https://hexafarms.com/"
imageSourceLabel: "hexafarms.com"
imageKind: "organisation mark"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A grower can have climate readings, images, crop records and experienced staff yet still lack a dependable answer to a near-term question: how much will be ready, when, and with what labour, packaging and logistics implications? That is the business problem hexafarms addresses. It is crop-intelligence infrastructure, not a generic chatbot, procurement agent or proven autonomous farm controller.

## From farm data to an operating forecast

The Berlin company’s current offer combines wireless sensing, computer-vision crop registration, yield forecasting and pest or disease monitoring. Sensors are described as capturing climate, fertigation, substrate, drainage and light readings every five minutes. Forecasts are produced by crop and production zone from more than 70 parameters, while announced scouting robots inspect every plant daily across roughly two to three hectares. The company says its models cover about 50 cultivars, including tomatoes, peppers, cucumbers, aubergines and berries. [1] [2] [13]

Hexafarms designs and maintains the hardware, connects to existing climate computers and sensor networks, and combines those streams with images, crop history and grower observations. The output supports labour, packaging, logistics, sales commitments and early investigation of a crop zone. Human action remains part of that workflow. Earlier material describes fertilizer warnings sent to Slack for manual inspection and an ambition to control heating, ventilation and air conditioning and lights; current positioning emphasises sensing, forecasting, registration and detection rather than documented closed-loop control. [1] [7]

## What the named cases report

Hexafarms says more than 50 growers in 13 countries used the system in 2026 and that more than €300 million of produce was managed through it. Independent coverage repeats those company-supplied figures, not an audit. Named users include SanLucar, Elo and Royal ZON. [2] [6]

The most specific outcomes are vendor-authored customer narratives. Edelrot reports 85–90% forecast accuracy and 3.9x return on investment in its first full season after a three-year partnership. The case does not disclose sample size, baseline, error definition, season dates, cost or revenue denominator, or whether the return is realised cash ROI. [8]

The Kwekerij van der Vleuten/ZON case reports 90%+ accuracy at four weeks for a selected group of growers. Gardener’s Pride reports 90%+ accuracy for tomatoes, cucumbers and strawberries, with forecasts within a 10% internal tolerance at four weeks. Neither page supplies the sample, crop-by-crop error method, control or independent corroboration. These are useful claims to test, not universal benchmarks. [9] [10]

## A commercial application, with authority kept clear

An illustrative application is a cooperative sharing forecast records with growers, a distributor and a produce buyer. Start with one crop and zone. Store crop, cultivar, forecast revision and timestamp, units, method, climate and fertigation context, then the realised harvested weight. An agronomist should approve interventions; an authorised commercial owner should approve binding buyer commitments. A forecast can prepare a harvest plan, but should not become a purchase order, customer promise or treatment decision.

Measure error against realised harvests by crop and zone, retaining every forecast version. Test missing sensors, cultivar changes, duplicate plant counts, stale crop plans and incompatible units. Robot or camera alerts need human confirmation before treatment or crop destruction. This is the difference between a useful operational record and an unattended control loop.

## Evolution, controls and the scaling question

The documented path runs from a 2022 remote-farm automation SaaS, through a 2024 human-in-the-loop model used across 14 growers, to the 2026 subscription bundle. In an outdoor or foil-tunnel test, the model counted sheep: a concrete computer-vision boundary, not evidence of company failure. The 2024 pre-seed was €1.3 million; the 2026 seed was announced as €4.8 million, with a separate Rentenbank grant and subordinated loan facility of up to €800,000. [4] [5] [7] [2]

Public pricing, setup fees, usage tiers, integration charges, service levels and a generally available commercial API schema were not found. The March 2026 EU Data Act addendum promises machine-readable access, API access where feasible and agreed, and complete export within 30 days, normally without an extra fee. Buyers should test export schema, historical retention, image and model portability, incident response and exit assistance contractually. The public Apache-2.0 GitHub repository is a plant-nutrition image model, not the hosted platform. [11] [12]

The practical lesson is measured ambition. Hexafarms appears to offer a credible way to make crop supply more visible, with named users and useful reported cases. But its accuracy, 3.9x ROI and footprint claims have material undisclosed denominators. Validate one governed crop-and-zone workflow against realised harvests before scaling, and make data ownership, calibration, forecast versioning, approvals, security and exit contractual.

## Sources and next reading

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://hexafarms.com/ "AI Powered Hardware and Software · hexafarms"
[2]: https://hexafarms.com/blog/seed-round-announcement "hexafarms raises €4.8 million to cut the guesswork out of commercial horticulture"
[3]: https://hexafarms.com/about "About hexafarms"
[4]: https://vestbee.com/insights/articles/hexafarms-secures-1-3-m "German agtech startup hexafarms secures €1.3M in pre-seed funding"
[5]: https://agfundernews.com/hexafarms-on-bets-on-indoor-ag-we-want-to-push-the-limits-of-ai-in-this-space "hexafarms bets on AI for indoor ag: ‘We want to push the limits of AI in this space’"
[6]: https://techfundingnews.com/berlin-agtech-hexafarms-raises-e4-8m-to-sell-greenhouse-sensors-and-scouting-robots-by-subscription/ "Berlin agtech hexafarms raises €4.8M to sell greenhouse sensors and scouting robots by subscription"
[7]: https://cispa.de/en/technology-transfer/startups-and-entrepreneurship/blog/blog-post/2022/news-hexafarms "How indoor farming works efficiently despite energy crisis"
[8]: https://hexafarms.com/case-studies/Edelrot "Predictability that pays off: How Edelrot strengthened their business with hexafarms"
[9]: https://hexafarms.com/case-studies/Van-der-vleuten "Thinking big: How Kwekerij van der Vleuten and ZON are building a forecast-led supply chain"
[10]: https://hexafarms.com/case-studies/Gardeners-pride "Forecasting with confidence: How Gardener’s Pride turned uncertainty into operational stability"
[11]: https://hexafarms.com/data-act "EU Data Act Addendum"
[12]: https://github.com/hexafarms/cls_deficiency "hexafarms/cls_deficiency"
[13]: https://hexafarms.com/crops "Crops"
