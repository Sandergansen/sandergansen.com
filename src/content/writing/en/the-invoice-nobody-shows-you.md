---
title: "The invoice nobody shows you"
summary: "The subscription is the visible line. The real cost of an AI sales agent is the data work, integration, maintenance and risk — and it arrives before the pilot or after it, never not at all."
date: "2026-12-01"
updatedOn: "2026-12-01"
author: "Sander Gansen"
tags: ["AI", "Commerce", "Leadership"]
historical: false
bodyLanguage: "en"
image: "/images/writing/supplied/the-invoice-nobody-shows-you.webp"
imageAlt: "A cream invoice on a dark desk with four bands of light rising from it, the tallest band glowing amber, and a small glass agent orb hovering above."
imageWidth: 1600
imageHeight: 900
gallery: []
---

A friend of mine runs a business with a large product catalogue. Recently he told me he was implementing a sales agent. He had seen the demo. The demo worked.

Then I spoke to Juhan Pukk from [Flowit](https://flowit.ee/). He said: “He will be back soon, once he understands that a solution on its own does not produce a result.”

That sentence was not about AI. It was about sequence. The company was buying a solution before it had done the work the solution assumed. The invoice for that work was already being written. It just was not in the quote.

I have written about [agentic commerce](https://sandergansen.com/writing/agentic-commerce-what-it-means-and-what-to-do-about-it-now/) before. This piece is about the part that does not fit in a demo: what the pilot actually costs, when the buyer pays it, and why the same invoice keeps arriving after the disappointment.

## The pattern

First the demo. Then the pilot. Then the data request.

The vendor asks for a product feed, a PIM export, returns data, Search Console. The data arrives incomplete. The pilot stalls. Six months later the conclusion is: “AI is crap.”

The conclusion is wrong. The AI did what it could with what it had. The problem is that the work was never sequenced. The company bought the solution first and discovered the data problem second. That order has a price.

Most companies do not set out to skip the work. They assume the vendor will handle it, or the tool will infer it, or the data is better than it is. The demo makes that assumption feel safe. A demo usually works because someone has already cleaned the data for the demo.

## The invoice has four lines

The subscription is the visible line. The real invoice has four lines: data work, integration, maintenance and risk. Data work is the largest.

![The subscription is the tip of the invoice: data work is the largest line, followed by integration, maintenance and risk.](/images/writing/supplied/the-invoice-has-four-lines.webp)

*Illustrative relative sizes, not a measured average. The exact split depends on the catalogue, systems and team.*

Data work is not a data project in the IT sense. It is a series of commercial decisions: which price is valid, which variant is live, which lead time is real, which product is the same product under two codes. Someone has to decide. A tool can store the decision. It cannot make it.

Integration is a project, not a plugin. The agent needs to read from the PIM, the ERP, the website and the marketplace feed. Those systems rarely agree. Connecting them is work, and the work does not end when the first connection works. I have written before about [how businesses should implement AI now](https://sandergansen.com/writing/don-t-vibe-code-in-between-sets-aka-how-businesses-should-implement-ai-now/): the tool is the easy part.

Maintenance never ends. The catalogue changes every week: new products, new prices, new variants, discontinued items. The agent does not stop needing clean data after the pilot. If nobody owns the data after go-live, the old contradictions return within a quarter.

Risk is the line nobody quotes. It is the risk that the first solution does not work and you have to buy a second one. That risk is not in the subscription. It is in the invoice.

The subscription is small because it is the part that can be priced per seat or per month. The work is large because it depends on your business.

## Why nobody shows you this invoice

Because the subscription is easy to sell and the work is hard to sell.

A vendor can quote a monthly fee in a week. Nobody can quote a clean catalogue in a week, because the price depends on decisions the vendor cannot make for you. Some vendors do the data work. Some do part of it. But the quote usually starts with the tool, not the data.

That is not dishonesty. It is the shape of the sales process. The buyer asks “what does the agent cost?” not “what does the work cost?” The vendor answers the question it was asked.

If you want the real number, you have to ask a different question.

## The work happens before or after. Not never.

The work can be done before the pilot or after it. It cannot be skipped.

If you do it before, you pay once: data work, integration, a pilot that has a chance, a result. If you do it after, you pay twice: first for the subscription that did not deliver, then for the data work and a second solution.

![Doing the work before the pilot costs once. Buying the agent first and doing the work after costs twice.](/images/writing/supplied/pay-now-or-pay-twice.webp)

*Illustrative. The work is the same in both paths; the second path adds a subscription, a delay and a second implementation.*

Take a simple example. A company pays €500 a month for an agent. Its catalogue has three different prices for the same product. One seasonal code is in the URL. Last season's products are still live. Six months later the agent has generated descriptions, but the prices still disagree. The pilot is quietly buried. The missing work was 80 hours of data cleanup and one person who owned the result. The €500 was not the cost. It was the first instalment.

The 80 hours and the €500 are an illustration, not a benchmark. The pattern is the point.

## This is not one company

PayPal surveyed 498 US merchants in April 2026. Only about one in five said 80% or more of their catalogue was structured and machine-readable. 80% of large merchants and 74% of small merchants said they needed considerable or external support to get there.

![Only about one in five US merchants has 80% or more of its catalogue machine-readable; 80% of large and 74% of small merchants need support.](/images/writing/supplied/only-one-in-five-catalogues-are-ready.webp)

*Source: [PayPal Agentic Commerce Pulse](https://www.paypal.com/us/brc/article/agentic-commerce-pulse-report-findings), April 2026. Self-reported survey of 498 US merchants, not an audit. “Ready” means 80% or more of the catalogue structured and machine-readable.*

What it measures: self-reported readiness, not an audit. It is US retail, not Europe, not B2B. But the direction is clear. Most companies are not one clean-up away from being ready. They are a project away.

[Adobe's AI visibility benchmark](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable) found that US retail product pages were 66% machine-readable on average in April 2026. One in three product pages was not fully readable. The homepage scored 75%. The product page, where the decision happens, scored worse.

This is the gap the invoice pays for. Not the agent. The gap.

## The counterexample

A Swedish service provider I wrote about does the opposite. Before quoting a price, it asks for PIM and PLM access, customer feedback, returns data and Search Console. If it cannot get those, it does not take the client. It is not being difficult. It is refusing to guess.

That is the right order: input first, price second. The provider is not selling a subscription. It is selling a result, and it knows the result depends on the input. I wrote about [why a new agent does not fix missing product data](https://sandergansen.com/writing/your-next-ai-agent-wont-fix-your-missing-data/) before. This is the same point from the buyer's side.

Most vendors do not do that. They need pipeline. They quote the tool, hope the data is good enough, and discover the gap during the pilot. The buyer discovers it at the same time. That is why the disappointment feels sudden. It was scheduled.

## The two objections

The first objection is budget: “We do not have money for data work.”

Then do not buy an agent. Start with one product group, one market and one owner. Data work is mostly internal time, not a new platform. If you cannot fund the work, you cannot fund the result. The subscription will not change that.

The second objection is the vendor: “They said they will do the data.”

Ask exactly what. Which fields? In what format? Who owns the result? What happens when the data is wrong? If the answer is vague, the work is still yours. A vendor can clean a feed. It cannot decide which price is correct.

These are not reasons to avoid agentic commerce. They are reasons to buy it in the right order.

## The test

Before the next proposal, ask three questions.

1. Which data do you need, in what format, and who owns the result?
2. What happens if the data is incomplete or wrong?
3. What will I have to maintain after the pilot?

If the answers are vague, you do not have a price. You have a subscription.

Then run a small test. Take ten products. Ask two agents to find them without naming your company. Check whether the price, availability, dimensions, lead time and return terms are correct. If the agent cannot answer, the data is not ready. If it answers with the wrong facts, the data is worse than not ready.

This is the cheapest audit you can do. It does not require a platform or a consultant. It requires you to look at your own product the way a machine does. I have written about [the three-page shortlist](https://sandergansen.com/writing/an-ai-agent-opens-three-product-pages-then-it-decides/) before. The test is the same: can the agent find you, and can it trust what it finds?

## The limit

Some companies have their data in order. Their invoice is smaller. If you have a PIM, a product owner, a single source of truth and a weekly data process, you may be one of them.

If you have never checked, you are probably not. That is not an insult. Most companies have grown through acquisitions, new markets, new channels and new systems. The catalogue reflects that history. The agent exposes it.

## The turn

The most expensive part of an AI sales agent is not the subscription. It is the work the subscription assumes: the data work, the integration, the maintenance and the risk.

That work has to happen before or after. It cannot be skipped. If you do it before, you pay once. If you do it after, you pay twice.

Juhan was right. The company will be back. The question is whether it comes back to buy a second solution, or to do the work it should have done first.

If you want a second pair of eyes, send me the product group that matters most. I will tell you what I would fix first. No pitch.

## FAQ

**Is this only a retail problem?**

No. The PayPal and Adobe data are US retail, but the order is the same in B2B. A buyer asks an agent who can supply a five-metre-wide component. If your product data cannot answer that, the agent cannot include you. The inquiry never arrives. [Gartner found](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights) that 69% of B2B buyers still validate AI insights with a sales representative. The agent narrows the list; the human confirms. But the list is narrower before the human sees it.

**Do I need a PIM?**

Not necessarily. A PIM helps at scale, but it does not decide which version of the truth is correct. Start with the product group that matters most and fix the facts in the systems you already have. A PIM is a tool for keeping the decision consistent. It is not the decision.

**Can the vendor do the data work?**

Sometimes. Ask what exactly, in what format, who owns the result and what happens when the data is wrong. If the answer is vague, the work is still yours. A vendor can clean a feed. It cannot decide which price is correct.

**How do I know if my data is ready?**

Ask two agents to find ten of your products without naming your company. Check whether the price, availability, dimensions, lead time and return terms are correct. If the agent cannot answer, the data is not ready. If it answers with the wrong facts, the data is worse than not ready.

**Is this just SEO with a different name?**

No. SEO competes for a ranking on a page. Agentic commerce competes for inclusion in a comparison built from records. The unit is a SKU and a variant, not a URL. The technical basics still matter, but they are the floor.
