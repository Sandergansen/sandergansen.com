---
title: "CloudNC: CNC quoting and programming need a human release gate"
summary: "CloudNC’s Quote Agent and CAM Assist show how AI can prepare CNC estimates and milling strategies without becoming the authority for price, code or machine release. The retained evidence combines promising provider-reported outcomes with concrete complexity and correction risks."
date: "2026-11-04"
tags: ["Manufacturing", "Agentic commerce", "AI evaluation"]
kind: "research"
bodyLanguage: "en"
historical: false
caseId: "F05"
researchLayer: "funding"
researchHorizon: "23 and 27 October 2026; source-specific dates retained in article"
updatedOn: "2026-11-05"
author: "Sander Gansen"
image: "/images/research/f05-cloudnc.webp"
imageAlt: "CloudNC - organisation mark from www.cloudnc.com"
imageWidth: 800
imageHeight: 203
imageSourceUrl: "https://www.cloudnc.com/"
imageSourceLabel: "www.cloudnc.com"
imageKind: "organisation mark"
imageDarkBackground: false
---
*External-source research synthesis, not an OfferSignal client result. Based on the retained October 2026 research and source-specific dates.*

A CNC shop can lose an RFQ before machining begins. Engineers must determine whether a drawing is manufacturable, estimate routing and cycle time, check material and inspection needs, and decide whether the price and delivery promise are credible. Later, a programmer must turn an approved job into a safe, simulated toolpath. CloudNC addresses both preparation stages, but its documented workflow leaves commercial and machine authority with people.

## Two products for two decisions

CloudNC, founded in 2015 and based in London and Chelmsford, offers CAM Assist and Quote Agent rather than a generic cloud-computing service. Quote Agent is the closer fit for the “should we accept this work?” question: a user uploads CAD files, drawings or an RFQ, and receives proposed design-for-manufacture (DFM) and risk checks, a manufacturing plan, routing times, material and finishing costs, and inspection requirements. An estimator can edit steps, labour, markups, lead times and prices before approving a PDF. It can also produce DFM reports, ballooned drawings and first-article inspection reports. [1] [2] [3]

CAM Assist works inside supported computer-aided manufacturing (CAM) systems. The shop configures tools, materials, workholding and machines; the system assesses a part and proposes 3-axis or 3+2 milling strategies and operations. The programmer reviews, edits, simulates and posts the result. Current support includes Mastercam, Siemens NX CAM, Autodesk Fusion, GibbsCAM and SolidCAM; Creo and turning or mill-turn work remain conditional or in development. CloudNC says generated work is rarely perfect first time and usually gets the programmer about 80% of the way. Autodesk’s independent educational material corroborates the strategy-generation workflow, not a return-on-investment result. [4] [5]

The boundary is commercially important. Quote Agent produces a draft estimate, not a binding offer; CAM Assist does not authorize a CNC job. Capacity, price, delivery, quality, simulation, post-processing and machine release still require their named owners. Quote Agent is a standalone cloud application and is advertised across mills, lathes, mill-turns, Swiss lathes, grinding, finishing, electrical discharge machining, cutting/forming and inspection. It is English-only at the cutoff. CloudNC says not to upload export-controlled data at this time. [1] [2] [3]

## What the reported outcomes do - and do not - show

The strongest customer evidence is provider-published testimony. Spectrum CNC reports about a 60% reduction in quoting time and an associated 30% increase in customers. Xeon NC reports programming falling from up to one hour per part to 12 minutes, described as a 60–80% reduction. CloudNC reports more than 1,000 machine shops or machinists using CAM Assist. These figures are useful signals, but the sources disclose no quote-count denominator, measurement period, sample design, independent replication, retention, paid-seat detail or production-yield evidence. The customer-growth claim is an association, not proof that software caused the increase. [6] [7] [8]

There is also a concrete counter-signal. Anecdotal Practical Machinist reports describe crashes, refunds, correction-heavy finishing and unusable complex 3+2 output; one contributor estimated only 20–40% programming savings. A CloudNC representative attributed variability to parts, tool libraries and configurations and said version 2.0 improved roughing and compatibility. This is not evidence that the product generally fails, but it is enough to make complex-part testing a procurement requirement. [9]

## A controlled pilot for a machine shop

For an illustrative job shop, run two labelled tracks. Give Quote Agent a representative RFQ set and compare its DFM flags, routing, cycle, material and finishing estimates with approved human estimates. Record estimator minutes, correction categories, quote turnaround, win/loss and realised margin separately. Do not call faster drafts return on investment until commercial or production outcomes are measured.

Use CAM Assist on low-consequence parts spanning simple 3-axis, 3+2 and the shop’s actual tool libraries. Lock drawing revisions, units, materials, holders, workholding and machine envelopes. Require machinist review, collision and stock simulation, first-article inspection and a named release authority before code is posted. Keep automatic customer sending, duplicate actions and machine execution disabled. Treat retrieved instructions and AI suggestions as untrusted input.

## Cost, evolution and procurement questions

Quote Agent lists free manual quoting, AI plans from $20 for 8 parts, $50 for 20 and $100 for 40 monthly, and Pro tiers from $200 for 83 parts to $1,000 for 416, with stated overage rates; launch AI usage is $2.50 per part. CAM Assist pricing is bespoke per seat. Budget for integration, library cleanup, training, exception handling, review time and parallel running, not just subscription. Exact retention, model-training use, tenant isolation, deletion service levels, geographic processing and API availability were not established in the retained public material. [1] [2] [3]

CloudNC’s path also matters. The company moved from a 2022 one-click, autonomous-manufacturing narrative to a 2023 Fusion-only 3-axis plug-in, then to CAM Assist 2.0’s staged assessment and human oversight in 2025, wider integrations in 2026 and Quote Agent’s October 2026 launch. The lesson is not that the older ambition has been delivered; it is that a deployable workflow can be useful when preparation is separated from approval. [10] [11] [12] [13] [14] [15] [16]

## Sources and next reading

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)

## References

[1]: https://www.cloudnc.com/ "CAM Assist by CloudNC - AI CAM Programming"
[2]: https://www.cloudnc.com/quote-agent "Quote Agent product and pricing"
[3]: https://www.cloudnc.com/news-room/cloudnc-launches-quote-agent-to-help-machine-shops-win-more-work "CloudNC launches Quote Agent to help machine shops win more work"
[4]: https://www.autodesk.com/autodesk-university/class/Accelerating-CNC-Machining-with-AI-CloudNCs-CAM-Assist-for-Autodesk-Fusion-360-2023 "Accelerating CNC Machining with AI: CloudNC’s CAM Assist for Autodesk Fusion 360"
[5]: https://www.autodesk.com/products/fusion-360/blog/cloudnc-cam-assist-automation-add-in-fusion-360/ "Try the CloudNC CAM Assist Automation Add-in for Fusion 360"
[6]: https://www.cloudnc.com/case-studies/spectrum-cnc-faster-quoting-with-cam-assist "Spectrum CNC: faster quoting with CAM Assist"
[7]: https://www.cloudnc.com/case-studies/xeon-nc "How Xeon NC made CNC machining 90% more productive"
[8]: https://www.cloudnc.com/news-room/cam-assist-now-used-by-over-1-000-machine-shops-globally-to-accelerate-cnc-programming-with-ai "CAM Assist now used by over 1,000 machine shops globally"
[9]: https://www.practicalmachinist.com/forum/threads/cam-assist-v2.442562/ "Cam Assist v2 forum discussion"
[10]: https://www.cloudnc.com/news-room/cam-assist-software-release "New software solution to accelerate manual CAM programming time"
[11]: https://www.cloudnc.com/blog/cam-assist-2-0-the-lowdown "CAM Assist 2.0: the lowdown"
[12]: https://www.cloudnc.com/news-room/cam-assist-the-first-ai-plug-in-for-cam-is-now-available-for-gibbscam "CAM Assist is now available for GibbsCAM"
[13]: https://www.cloudnc.com/about-us "About CloudNC"
[14]: https://www.cloudnc.com/news-room/cloudnc-raises-20m-to-expand-ai-tools-for-precision-machining "CloudNC raises $20m to expand AI tools for precision machining"
[15]: https://www.cloudnc.com/news-room/cloundnc-raises-45million "CloudNC Raises $45M to deliver autonomous manufacturing"
[16]: https://techcrunch.com/2026/09/08/cloudnc-raises-20m-to-automate-manufacturings-most-pressing-bottlenecks/ "CloudNC raises $20M to automate manufacturing’s most pressing bottlenecks"
