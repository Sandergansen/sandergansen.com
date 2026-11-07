---
title: "VividWorks: visual configuration helps sell modular furniture, not approve bespoke engineering"
summary: "VividWorks shows how a governed 3D catalogue can support furniture discovery, pricing and dealer-assisted quoting. Its named cases are useful implementation evidence, but they do not establish autonomous production release or independently measured commercial ROI."
date: "2026-11-04"
tags: ["Manufacturing", "Product discovery", "B2B commerce", "Commercial data"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "I32"
researchLayer: "industrial"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/i32-vividworks-3d-furniture-configuration-platform.webp"
imageAlt: "VividWorks 3D furniture configuration platform - organisation mark from www.vividworks.com"
imageWidth: 800
imageHeight: 189
imageSourceUrl: "https://www.vividworks.com/solutions/3d-configurator"
imageSourceLabel: "www.vividworks.com"
imageKind: "organisation mark"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A furniture buyer can know roughly what they want and still struggle to picture a valid combination of modules, finishes and dimensions. Sales staff then spend time assembling options and checking compatibility. VividWorks addresses that bounded problem with a rules-based 3D configurator and visual CPQ (configure, price, quote) layer for modular products. It is not evidenced as a generative engineering system or autonomous commercial authority.

## A governed visual selling workflow

The workflow starts with product records, GLTF 3D assets, SKU structure, pricing logic and compatibility rules. A customer, salesperson or designer selects modules, measurements, colours, materials and accessories. The system blocks invalid combinations, recalculates price and produces a visual design, quote or order summary that can include parts, finishes, a bill of materials and assembly instructions. A plugin or API can pass configuration data to commerce, CRM, CPQ, ERP or production systems. [1] [5] [6] [11]

The pricing logic is deterministic rather than an LLM guessing a price: base prices, component surcharges, quantity discounts, customer-specific lists, negotiated terms, segments and regional rules are configured and tested. Review and acceptance remain with a salesperson, manager or external system. VividWorks says AI capabilities are in development for room planning and product configuration; the public record does not show generative AI authoring a production-safe BOM, selecting an engineering revision or approving an offer. [1] [6]

## What the furniture cases establish

Montana’s shelving case describes customers building and rotating configurations online, seeing current materials and prices, then arriving at a Copenhagen store prepared for final changes and ordering. VividWorks reports more focused sales time and fewer costly mistakes, but gives no baseline, error denominator, conversion lift or independent measurement. [2]

Lundia, a Finnish manufacturer and retailer, is described as using Visual CPQ for more than ten years across stores, retailers, home visits and website ordering. The case reports that black-shelving sales doubled in many stores in the first quarter after the range was added in 2018. Exact stores, units or revenue, prior baseline, control group and attribution are not disclosed. This is a vendor-hosted observational signal, not a causal experiment. [3]

Blå Station’s BOB planner was built for the 2017 launch and uses rules to prevent configurations that cannot be ordered. VividWorks says it remains in the customer experience almost ten years later and has expanded to other sofa systems and sound-absorbing panels. Blå Station’s planner index corroborates continuing public planners and parts-list/printable-drawing output, but not revenue, ERP handoff or production performance. [4] [13]

VividWorks also publishes claims of 20–30% faster sales cycles, twice-faster closing of qualified deals and up to 30% higher website conversion. The sources provide no denominator, sample, baseline, control, period or named-case linkage. These remain provider-reported claims, not expected results for a new deployment. [1] [8]

## Where the boundary matters

VividWorks fits a finite, governed catalogue of shelving, sofas, fixtures or similar engineered-to-order products. Its API can send configuration metadata, images and, optionally, a BOM or configured GLTF model. Shopify and Adobe Commerce entry points are documented; the Adobe extension is free to install but requires a paid account. Public pricing lists Pro at €847 or $1,047 per month, with implementation scoped separately. [8] [9] [10] [11] [12]

“Can send a BOM” is not proof that a named customer’s released production BOM reached an ERP. Customer-owned prices, authentication, project storage and downstream handling remain part of the implementation. No public case identifies a furniture customer’s ERP revision process, production-order release, dealer approval audit trail, live capacity check, inventory or lead-time calculation. Nor is there evidence that VividWorks turns archived drawings and mixed revisions into a trustworthy one-off production order. [7] [11]

## An illustrative pilot

For an illustrative furniture exporter, start with one representative family. Govern canonical product and component identifiers, permitted connections, dimensions, finishes, exclusions, price and tax rules, currency, revision and BOM mapping. Let the product owner approve the catalogue, the commercial owner approve price and discount, and the dealer or manager approve the quote. Missing revision, unavailable material, ambiguous measurement or capacity conflict should route to review.

Replay valid and invalid combinations and compare the visual assembly, cart, quote and downstream acknowledgement. Measure configuration errors, staff-assistance time, quote cycle time, correction and rework, abandoned configurations and accepted orders. Keep the source configuration and rule version with every handoff. The lesson is disciplined visual selling inside a known rule boundary - not replacement of engineering, ERP governance or commercial approval.

## Sources and next reading

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://www.vividworks.com/solutions/3d-configurator "3D Product Configurator & CPQ Software for Custom Products"
[2]: https://www.vividworks.com/customer-story/montana "How Montana saves time and avoids costly mistakes"
[3]: https://www.vividworks.com/customer-story/lundia "How Lundia boosts sales by helping customers visualize customized shelving"
[4]: https://www.vividworks.com/customer-story/bla-station "VividWorks | Blå Station Customer Story: 3D Sofa Configurator"
[5]: https://www.vividworks.com/help/building-3d-configurators "VividWorks: Our Implementation Process and Costs"
[6]: https://www.vividworks.com/blog/dynamic-pricing-in-cpq "Dynamic Pricing in CPQ: What It Is and How It Works"
[7]: https://www.vividworks.com/blog/configurable-bom "How To Master BOM Processing With Product Configuration"
[8]: https://www.vividworks.com/pricing "VividWorks Pricing: Transparent & Flexible for Growing Businesses"
[9]: https://apps.shopify.com/vividworks-3d-configurator "VividWorks 3D Configurator"
[10]: https://docs.vividworks.com/public/integration/shopify.html "Shopify integration (plugin / app)"
[11]: https://www.vividworks.com/help/3d-configurator-integrations "VividWorks | Integrations with Your Tech Stack"
[12]: https://commercemarketplace.adobe.com/vividworks-module-3d-product-configurator.html "VividWorks 3D Product Configurator"
[13]: https://blastation.com/tools/planners "Planners"
[14]: https://www.vividworks.com/3d-configurator-cpq-videos "VividWorks Video Hub - 3D Configurator & Visual CPQ"
