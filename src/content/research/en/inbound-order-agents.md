---
title: "Choco: order capture needs customer context, not just transcription"
summary: "Customer-specific SKU aliases, pack units, evaluation and exception review are the difficult layer behind an order agent."
date: "2026-11-03"
tags: ["Manufacturing", "Agentic commerce"]
kind: "research"
bodyLanguage: "en"
historical: false
image: "/images/research/f33-choco.webp"
imageAlt: "Choco company mark"
imageWidth: 180
imageHeight: 180
imageSourceUrl: "https://choco.com/us/press/choco-achieves-unicorn-status"
imageSourceLabel: "choco.com"
imageKind: "organisation icon"
imageDarkBackground: false
---

*External-source research synthesis, not a Sander Gansen client result. Evidence reflects the supplied October 2026 research and source-specific dates.*

## The message is only the beginning

A repeat customer orders by voicemail, email or a photo of a handwritten list. Accurate transcription is useful, but it does not tell the distributor whether the customer’s shorthand means one item, a pack or a crate. Nor does it establish customer-specific price, authorised substitutions or the promised delivery window.

## The Choco source case

OpenAI’s Choco case reports more than 8.8 million orders processed annually, up to 50% less manual order entry and 2x sales-team productivity without added headcount. OrderAgent handles email, SMS, images and documents as ERP-ready orders; VoiceAgent handles telephone ordering. Customer-specific SKU mappings, units and delivery history are central. Ground-truth evaluation, monitoring and A/B tests are described, with configurable confidence thresholds and human review for edge cases.

## Scale and productivity are different measures

Annual order volume describes scale, not profitable new demand. The manual-entry and productivity figures have no published cohort, baseline period or independent audit. A configurable confidence threshold is not a universal accuracy guarantee. A publicly accessible help-centre correction video demonstrates an interface, not an order processed through a live customer ERP.

## Transfer the pattern, not every assumption

For an illustrative fastener or packaging distributor, map customer account, authorised requester, customer alias, seller item, pack/each quantity, price-list version, tax basis, stock or available-to-promise, delivery window, substitution permission and credit hold. Custom drawing-based manufacturing requires additional engineering and feasibility work; the food-ordering pattern does not solve it automatically.

## Shadow the workflow before granting write access

Compare extracted lines with the original message and an approved ground-truth set. Flag unexpected units, unusual quantities, expired prices and unapproved replacements. Retain the source message, extraction, rule version, reviewer correction and ERP acknowledgement. A draft can be useful without permission to release an order. New SKUs and nonstandard conditions need their named reviewer.

## Measure errors that have commercial consequences

Track exact line, quantity, unit and price accuracy, review minutes, duplicate or missed orders, straight-through rate, cycle time, margin leakage and complaints. Split the evaluation by customer, input channel and exception type. A system that is accurate on neat email orders may fail on unfamiliar handwritten aliases. The useful operating owner can identify the failure, correct the mapping and know what was actually accepted downstream.

## Sources and next reading

[Original named source](https://openai.com/index/choco/).

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)
