---
title: "Browser Use: browser action is useful before it becomes purchase authority"
summary: "Browser Use shows how an agent can reach supplier portals, collect evidence and prepare an RFQ while leaving product identity, approval and payment under business control. Its public benchmarks and infrastructure evidence support a bounded pilot, not autonomous purchasing."
date: "2026-11-04"
tags: ["Manufacturing", "Procurement", "Agentic commerce", "AI evaluation"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "F45"
researchLayer: "funding"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/f45-browser-use.webp"
imageAlt: "Browser Use - organisation mark from browser-use.com"
imageWidth: 800
imageHeight: 801
imageSourceUrl: "https://browser-use.com/posts/seed-round"
imageSourceLabel: "browser-use.com"
imageKind: "organisation mark"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A buyer may need to search supplier portals, download a drawing or certificate, compare availability and turn scattered web facts into a request for quotation. The difficulty is not only navigation: a browser can expose a stale price, wrong revision, incompatible material or duplicate order. Browser Use is therefore a browser-action layer at the edge of a controlled buying process - not the product master, configure-price-quote system or approval authority.

## What Browser Use does

Browser Use offers a hosted agent and browser, a command-line route that gives an existing agent browser control, and an open-source Python/TypeScript library that can run with a chosen model and local or cloud browser. The loop extracts the page structure, captures a screenshot, asks a large language model for the next action and repeats navigation, clicking, typing or extraction.[3] [4] [5] Browser Use later announced a $17 million seed round led by Felicis Ventures with other investors; independent coverage corroborates the founders and 2024 origin.[1] [2]

For an industrial buyer, the fit is to read supplier or dealer portals, retrieve drawings and certificates, collect availability and populate an internal RFQ record. Custom work still needs capability, tooling, tolerance, material, capacity, revision and commercial terms in an authoritative system. Browser Use can navigate to those facts; it cannot make missing or contradictory facts reliable. Its public Fandango demonstration selects seats and stops before checkout, illustrating a safety boundary rather than a completed autonomous purchase.[3]

## Access, cost and operational limits

The local repository is MIT licensed, allowing internal use, modification and commercial distribution subject to the license notice and disclaimer. That does not make the hosted API, model gateway, proxy network or cloud browsers self-hostable. Cloud use requires an API key; the hosted offering adds managed browsers, profiles, recordings, stealth and residential proxies.[4] [5] Public pricing lists browser time at $0.02 per browser-hour, billed by whole minutes with a one-minute minimum; credits start at $5 and do not expire. Hosted model use adds model cost plus 20%, while residential proxy traffic is listed at $5 per gigabyte, or $0.20 per gigabyte for a direct or own proxy, excluding the provider’s charge.[6]

Those figures are infrastructure prices, not total cost of ownership. Implementation, integration engineering, data cleansing, support, service levels and human exception review are not publicly priced. A local deployment may avoid browser charges while moving model, hosting, security and maintenance costs to the buyer. Saved-run replay can fail after earlier actions have already run when a page changes, so duplicate checks, order-state checks, screenshots, idempotency and human confirmation belong in the surrounding application.[4]

## What the evaluation evidence means

The current provider benchmark lists Browser Use’s “BU fast” model at 72.9 and 11 cents per task; the same page shows other models from 69.0 to 79.6. These are provider-published comparisons, and the page extract does not state a simple universal success denominator.[8] The public BU Bench V2.1.1 repository describes 200 web tasks, a weighted findings rubric, a fresh browser for each task, up to 3,600 seconds and a separate judge. Encrypted task text and changing benchmark revisions mean a buyer should pin the version and reproduce representative supplier-portal tasks.[8]

The company’s evaluation post reports 87% alignment between its judge and 200 human-labelled traces. That measures the judge-development experiment, not agent success or production accuracy. It also records that embedding and clustering failure traces did not yield actionable categories, so the team switched to extracting and classifying raw failure reasons.[8] The production-architecture post describes asynchronous workers, checkpoints, screenshots and retries, a continuation cap of 12 (roughly three hours), and a dead-letter route after three failed attempts. These are provider-reported design choices, not a guarantee for every customer deployment.[9]

## An illustrative controlled pilot

For an illustrative manufacturer buying a recurring component, start with read-only credentials on a small set of portals. Ask the agent to locate the exact supplier, part and revision, capture units, currency, availability, validity date and source evidence, then prepare - not send - an RFQ. The buyer or technical owner remains authoritative for compatibility, capacity, price acceptance and delivery commitment. Only after repeatable read-only performance should one reversible write action be considered, with domain and action allowlists, deterministic duplicate checks, named approval and rollback.

Measure completion, rework, wrong-entity and wrong-revision rates, blocked sites, duplicate submits, time and staff/model/browser/proxy cost separately for read-only and write-enabled flows. Public evidence includes 50,000 GitHub stars and 15,000-plus developers in the 2025 funding announcement - but no named customer-authored production case, measured industrial denominator or attributable return on investment.[1] [3] Browser access can shorten evidence collection when authority and consequential actions remain governed; a benchmark score does not authorise a purchase.

## Sources and next reading

- [Open-source GitHub repository](https://github.com/browser-use/browser-use) - Public local library and MIT-licensed source.
- [Browser Use Cloud pricing](https://browser-use.com/pricing) - Public browser, model, credit and proxy pricing.
- [Cloud quickstart/API documentation](https://docs.browser-use.com/cloud/quickstart) - Hosted browser and agent API access.
- [Public benchmark repository](https://github.com/browser-use/benchmark) - Public runner and encrypted benchmark assets.
- [Current benchmark comparison](https://browser-use.com/benchmarks/agents) - Provider-reported scores and cost comparison.

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://browser-use.com/posts/seed-round "We Raised $17M to Build the Future of Web for Agents"
[2]: https://en.ain.ua/2025/03/25/browser-use-raises-17m/ "Browser Use raises $17M to help AI agents navigate websites"
[3]: https://browser-use.com/ "Browser Use Agents & Browser Infrastructure"
[4]: https://github.com/browser-use/browser-use "browser-use/browser-use: The open-source browser agent"
[5]: https://docs.browser-use.com/cloud/quickstart "Browser Use Cloud quickstart"
[6]: https://browser-use.com/pricing "Browser Use Pricing"
[7]: https://raw.githubusercontent.com/browser-use/browser-use/main/LICENSE "MIT License for browser-use"
[8]: https://browser-use.com/posts/our-browser-agent-evaluation-system "How we built scalable evaluation infrastructure for AI web agents"
[9]: https://browser-use.com/posts/production-architecture-browser-use "A Production Architecture for the Browser Use Open-Source Agent"
[10]: https://browser-use.com/legal/terms-of-service "Browser Use Terms of Service"
[11]: https://browser-use.com/careers "Browser Use Careers"
