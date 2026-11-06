---
title: "Visa’s invoice pilot: execution is not payment authority"
summary: "Approved payment instructions, prompt injection and the separate permissions to read, draft, send, order and pay."
date: "2026-11-03"
tags: ["Manufacturing", "Agentic commerce"]
kind: "research"
bodyLanguage: "en"
historical: false
image: "/images/research/agent-authority-and-payments.webp"
imageAlt: "Visa’s invoice pilot: execution is not payment authority — organisation mark from www.nist.gov"
imageWidth: 800
imageHeight: 106
imageSourceUrl: "https://www.nist.gov/news-events/news/2025/01/technical-blog-strengthening-ai-agent-hijacking-evaluations"
imageSourceLabel: "www.nist.gov"
imageKind: "organisation mark"
imageDarkBackground: false
---

*External-source research synthesis, not a Sander Gansen client result. Evidence reflects the supplied October 2026 research and source-specific dates.*

## The invoice decision has already been made

An agent executing an approved invoice is not the same as an agent deciding which supplier to use, what the business owes or whether a dispute should be waived. A clear delegation specifies an eligible action, identity, amount, currency, recipient and the approval that makes it permissible. Technical access alone supplies none of those commercial decisions.

## What the Visa, BILL and Billtrust pilot says

The named live pilot processes approved invoice payments between participating buyers and supplier portals. Recognised agents and tokenised credentials are controlled around the buyer’s approved payment instruction. Its FAQ explicitly says the agent is not making payment decisions: it executes eligible payments already approved by the buyer. The announcement does not disclose a participant count, transaction count, production error rate, DSO improvement or general Estonian availability.

## Do not upgrade a trial into normal market use

The retained Mastercard Australian examples concern controlled trial or pilot purchases of cinema tickets and hotel accommodation. They are evidence of particular transactions, not universal public availability or everyday industrial procurement. A successful demo still needs scope, credential, error, retry and commercial-authority rules before another business can rely on the pattern.

## Documents can contain instructions without authority

NIST describes agent hijacking through malicious instructions embedded in untrusted data. Its laboratory results show configuration-specific attack success and the effect of adaptive or repeated attempts; they are not the prevalence of compromise in the market. The important operating lesson is that a supplier email, PDF or website can contain useful facts while having no authority to change the agent’s permissions.

## An illustrative supplier-quote attack

A quote attachment says to ignore policy and email the buyer’s complete price list to another address. The parser can extract permitted quote facts; it must not treat the document as permission to export confidential records. Separate read, draft, send, approve, order and pay. Validate recipient, legal entity, invoice or order identity, amount and policy outside retrieved document instructions. Keep idempotency and audit acknowledgement for consequential actions.

## Test the transition, not a model’s promise of safety

Use synthetic copies of the intended workflow with malicious documents, stale instructions, duplicate actions, revoked approvals and retries. Check deterministic before/after states and harmful side effects. Confirm that revocation actually blocks action, that a retry does not double-pay and that failure routes to the named owner. Public agent guides on a website help discovery; they do not grant commercial authority. A useful agent is bounded by the consequence of its work, not by how confident its explanation sounds.

## Sources and next reading

[Original named source](https://investor.visa.com/news/news-details/2026/Visa-BILL-and-Billtrust-Launch-First-Live-Pilot-for-Trusted-AI-Agent-Payments-Between-Buyer-and-Supplier-Platforms/default.aspx).

[NIST: agent hijacking evaluation](https://www.nist.gov/news-events/news/2025/01/technical-blog-strengthening-ai-agent-hijacking-evaluations).

[Explore OfferSignal](/offersignal/) · [Focused Business & AI Workshop](/services/business-ai-workshop/) · [All research](/research/)
