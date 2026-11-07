---
title: "STARK Suomi: forecasting can propose replenishment without becoming an autonomous buyer"
summary: "The Finnish merchant selected RELEX for integrated forecasting and replenishment across 27 stores, four distribution centres and a central warehouse. The public record shows the intended planning workflow, but not a Finland go-live, measured result or supplier-facing purchasing authority."
date: "2026-11-04"
tags: ["Procurement", "Retail", "Logistics", "AI evaluation"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "C03"
researchLayer: "international"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/c03-stark-suomi-integrated-forecasting-and-replenishment.webp"
imageAlt: "STARK Suomi integrated forecasting and replenishment - organisation mark from www.relexsolutions.com"
imageWidth: 800
imageHeight: 246
imageSourceUrl: "https://www.relexsolutions.com/news/stark-suomi-selects-relex-solutions-to-provide-integrated-forecasting-and-replenishment-solution/"
imageSourceLabel: "www.relexsolutions.com"
imageKind: "organisation mark"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A building-materials merchant can have a large network, uneven demand and many delivery constraints without needing an autonomous buying agent. The first problem is more basic: turning demand, inventory and supplier rules into replenishment decisions that planners can inspect. STARK Suomi’s case is useful because it concerns this operational layer, not consumer shopping or demonstrated supplier negotiation.

## The 2022 selection and its Finnish scope

On 21 November 2022, RELEX announced that STARK Suomi would partner with it to integrate and optimise forecasting and replenishment across **27 stores, four distribution centres and a central warehouse** in Finland. STARK Logistics Director Kari Wahlman described the intention as improving and optimising supply-chain forecasting and replenishment with RELEX’s expertise. The announcement listed aligned collaboration, accurate forecasting, optimised inventory and delivery performance as intended benefits, not measured results. [1]

STARK Group had described 27 Finnish branches in March 2022, including three 24/7 branches. Its current business-unit profile describes nearly 30 branches, four distribution centres and an online store serving professional builders, consumers, home builders, industry and distributors. That current footprint provides context, but it must not replace the 2022 implementation scope or be treated as proof that the later network went live on RELEX. [2] [3]

A Danish supply-chain article repeats the announcement and quotations but is explicitly labelled “Partner RELEX Solutions.” It confirms the Nordic amplification of the announcement, not independent implementation evidence. It adds no go-live date, metric, method or detail about purchasing authority. [5]

## What forecasting and replenishment means here

RELEX’s public forecasting-and-replenishment documentation describes a configurable planning system. Its machine-learning and data-mining forecasts can combine demand patterns with commercial changes such as price, promotion, range, display and space, plus external signals including weather, holidays, local events and competitor activity. It describes product-location-day calculations, data cleansing, stockout and outlier handling, seasonality detection, forecast-error measures and planner visibility. These are generic platform capabilities as of the research cutoff, not evidence that STARK supplied or enabled every input or function. [4]

For replenishment, the platform can calculate order proposals from forecasts, current inventory, open orders and expected deliveries, alongside lead times, order calendars, safety or presentation stock, batches, capacity and supplier delivery restrictions. Business rules can select ordering models, with proposals recalculated daily. A forecast is not an order, and an order proposal is not evidence of a supplier negotiation or a transmitted purchase order.

## The authority boundary remains unknown

The STARK announcement does not say how approval worked. RELEX’s generic documentation describes users checking and approving proposals before hand-off to a customer back end for conversion into purchase orders. It also describes alternatives in which proposals are transferred for review or conversion into requisitions or purchase orders, and configurations where teams auto-accept proposals while monitoring exceptions. This establishes possible control patterns, not the configuration STARK Suomi used. [4]

No assigned source evidences RFQ creation, bid comparison, commercial-term negotiation, supplier acceptance, payment initiation or an autonomous purchasing mandate in Finland. Later generative or agentic RELEX features should not be retrofitted into a November 2022 selection.

## What the public record does - and does not - show

The case-specific operational observation is the announced intended network scope. No public measured STARK Suomi outcome was located: there is no disclosed forecast-accuracy result, service level or fill rate, stockout rate, inventory or cash reduction, delivery result, waste, planner-time saving, order-automation rate, revenue, cost, denominator, period or counterfactual. No Finland go-live, enabled-module list, technical architecture, KPI baseline or service period was found through the 23 October 2026 cutoff. This is a public-evidence gap, not evidence of failure or non-deployment.

## An illustrative control model for distributors

For a distributor considering a similar use case, this is an illustrative application, not a reported STARK deployment. Keep the chain explicit: **forecast → proposed replenishment → exception or approval → enterprise-resource-planning requisition or purchase order → supplier acknowledgement → receipt → invoice and payment**. The data foundation needs more than rich product descriptions: aligned product-location identifiers and units, historical demand, on-hand and on-order inventory, lead times, delivery calendars, batch or minimum constraints, capacity, service targets and supplier restrictions.

Test the system with a defined baseline and comparison period. Measure forecast error separately from availability, inventory, delivery and labour effects; record manual overrides, exception dispositions and rule versions. Specify which system or person may read, recommend, create, transmit or commit each object. That separation makes a replenishment assistant useful without describing it as an autonomous sourcing or purchasing agent.

## Sources and next reading

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://www.relexsolutions.com/news/stark-suomi-selects-relex-solutions-to-provide-integrated-forecasting-and-replenishment-solution/ "STARK Suomi selects RELEX Solutions to provide integrated forecasting and replenishment solution"

[2]: https://starkgroup.dk/newsroom/latest-news/stark-suomi-enhances-its-level-customer-service "STARK Suomi enhances its level of customer service"

[3]: https://starkgroup.dk/our-business/business-units/stark-suomi "STARK Suomi business unit profile"

[4]: https://www.relexsolutions.com/relex-forecasting-and-replenishment-rfp/ "Common RFP Questions: RELEX Forecasting & Replenishment"

[5]: https://www.scm.dk/stark-finland-v%C3%A6lger-relex-solutions-til-levere-en-integreret-forecasting-og-replenishment-l%C3%B8sning-0 "STARK Finland chooses RELEX for an integrated forecasting and replenishment solution"
