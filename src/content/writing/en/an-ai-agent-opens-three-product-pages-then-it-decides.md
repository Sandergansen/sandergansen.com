---
title: "An AI agent opens three product pages. Then it decides."
summary: "Agentic commerce runs on a three-page shortlist. Most product pages miss it because the facts agents need are scattered across images, PDFs and emails."
date: "2026-11-30"
updatedOn: "2026-11-30"
author: "Sander Gansen"
tags: ["AI", "Commerce", "Leadership"]
historical: false
bodyLanguage: "en"
image: "/images/writing/supplied/an-ai-agent-opens-three-product-pages-then-it-decides.webp"
imageAlt: "Three cream product cards standing on a deep wine-red table, the middle one lit by a warm beam."
imageWidth: 1600
imageHeight: 900
gallery: []
---

When Meta's shopping agent Muse went outside its own catalogue, it opened three product pages on average. Three.

For twenty years, the first page of Google had ten results. The job was to be one of them. The agent's first page has three. The job is to be one of those.

The payment is still human. The choice is not. By the time the buyer clicks, the agent has already searched, compared and discarded. If your product is not on the shortlist, the visitor never arrives. It will not show up in your analytics, your abandoned-cart reports or your CRM.

I have written about [agentic commerce](https://sandergansen.com/writing/agentic-commerce-what-it-means-and-what-to-do-about-it-now/) before. This piece is about that shortlist: why it is so small, why the same products keep showing up, and what a product page has to prove to get on it.

## What the agent actually does

Andreessen Horowitz ran 2,619 shopping requests on ChatGPT, Gemini and Perplexity. In a separate test across Muse, Instinct, Grok Bot and Dots, a product picked by one agent had a 73% chance of being picked by at least one other. In nearly a quarter of cases, all four agents picked the same top product.

That is not a popularity contest. It is a data-quality filter. The agent is not browsing. It is checking constraints: price, availability, variant, dimensions, material, delivery time, return terms. It stops when the facts run out. Most of the work is elimination.

Muse almost always starts with its own catalogue, where it can pull up to 50 options. Then it goes to the open web and opens three product pages. The exact number will differ by agent and category. The pattern will not.

![From ten links to three pages: Google's first page had ten results; an agent's shortlist has about three product pages.](/images/writing/supplied/from-ten-links-to-three-pages.webp)

*Source: [a16z, "Welcome to the B2A Economy: How Agents Buy"](https://a16z.com/welcome-to-the-b2a-economy-how-agents-buy/), 23 November 2026. The three-page figure comes from Muse's browser-search runs, not every agent or category.*

Three pages is not a browse. It is the point where the decision is made.

## Why the shortlist keeps getting smaller

The 73% overlap is the important number. It means the same products appear across agents. If one agent can read your product, the next one probably can too. If one cannot, the others probably cannot either.

It compounds. Agents gravitate toward products they can compare. Products with complete, consistent facts are easier to compare. They get picked more often. They appear in more answers. The products with missing facts drop out, not because they are worse, but because they are illegible.

The result is a small set of default picks. That is the new shelf. It is three pages long.

![The same products keep showing up across agents: a small group is picked by all four, while most products are picked by none.](/images/writing/supplied/the-same-products-keep-showing-up.webp)

*Illustrative pattern from [a16z's tests](https://a16z.com/welcome-to-the-b2a-economy-how-agents-buy/) across Muse, Instinct, Grok Bot and Dots. A product picked by one agent had a 73% chance of being picked by another. In nearly a quarter of cases, all four picked the same top product.*

## What readable means

Readable is not the same as pretty. An agent does not look at your hero image or your brand story. It extracts facts.

If the dimensions are only in an image, the agent cannot read them. If the lead time is only in a PDF, it cannot compare it. If the price is behind a login, it cannot use it. If the material is in a sales email, it does not exist.

None of that is a design problem. It is a filing problem. The gap is measurable. [Adobe's AI visibility benchmark](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable) scored US retail product pages at 66% in April 2026. A third of the average page was unreadable to a machine. Homepages scored 75%. The product page, where the decision happens, scored worse.

[PayPal surveyed 498 US merchants](https://www.paypal.com/us/brc/article/agentic-commerce-pulse-report-findings). Only about one in five said 80% or more of their catalogue was structured and machine-readable.

Format is only half of it. [Forrester](https://www.forrester.com/blogs/agentic-commerce-exposes-the-missing-dimension-in-product-data/) points out that product data was built for filters, not questions. The backpack record lists a colour, a volume and a price. The spare part record lists a number and a price. Neither record is built to answer whether the backpack fits under an airplane seat, or which machine revision the part replaces.

Returns belong in the same record. When two sellers offered the same price in a16z's tests, the agent chose the better return policy 86% of the time.

![Where the facts live: dimensions only in an image, lead time only in a PDF, price only after login. The agent cannot compare the product and moves on.](/images/writing/supplied/where-the-facts-live.webp)

*An agent can only compare what it can read. If the facts are scattered across images, PDFs and logins, the product drops out of the shortlist.*

The agent does not read your page like a person. It looks for an answer to a constraint.

Can it be made in a five-metre width? Is it rated for outdoor use? Can it reach Helsinki before 14 December? Is the business price valid in Finland? Who pays if it arrives damaged?

If the answer is trapped in a PDF, a sales email or someone's head, the agent cannot use it. When two systems disagree, the agent has no reason to trust either one.

## The three-page test

You do not need a platform audit to find out whether you are on the shortlist. You need an hour and three agents.

Take ten of your most important products. Open OpenAI Dots, Grok Bot, Manus Cue or another agent. Ask it to find those products the way a buyer would: without naming your company, without giving a link. Use the language of the problem, not the name of the product.

Then check four things:

1. Did the agent find you?
2. What did it say about your product?
3. Which sources did it cite? If it cites a competitor, a review site or a marketplace instead of your page, that is the version of the facts it trusts.
4. Is the price and delivery time it shows correct? A citation can be right while the facts are stale.

Do it with at least two agents. If one finds you and the other does not, the problem is not the agent. It is your data.

This is the cheapest audit you can do. It does not require a consultant, a new platform or a budget. It requires you to look at your own product the way a machine does.

## What the test exposes

The test usually produces one of four results.

**You are not there.** The agent cannot find you at all. That is an access problem: a login, a bot wall, a catalogue that search engines can see but agents cannot. Fix the door before you write better copy.

**You are there, but the facts are wrong.** The agent found an old price, a discontinued variant or a delivery time you stopped offering last year. That is a version-control problem. The website, the ERP and the marketplace feed are telling different stories. Pick one source and make the others follow. That is boring process work, not a demo. I have written before about [how businesses should implement AI now](https://sandergansen.com/writing/don-t-vibe-code-in-between-sets-aka-how-businesses-should-implement-ai-now/): the tool is the easy part.

**You are there, but the agent cites someone else.** It found your product through a review site, a marketplace or a competitor's comparison. That is a proof problem. Your specifications, certifications and return terms are not connected to the product in a form the agent can quote. Put the evidence where the claim is.

**You are there, but you are not comparable.** The agent can read the page but cannot answer the buyer's condition: the dimensions are in an image, the lead time is in a PDF, the price is on request. That is a structure problem. Turn the answer into a field.

Most businesses have more than one of these. The point of the test is not to score yourself. It is to see which one is costing you the shortlist.

None of this is a ranking problem. SEO asks whether a page can rank for a phrase. An agent asks whether a record can satisfy a condition. A ranking puts you on a page. A record puts you into a comparison. The unit is a SKU and a variant, not a page. The metric is inclusion, not a position.

## B2B is slower, but the first step is the same

Retail is the easy case. A shopper buys a TV in one visit. A B2B buyer researches for weeks, books a demo, involves colleagues and signs later. The agent does not replace that process.

It starts it.

A buyer asks an agent who can supply a five-metre-wide component. If the answer is not on your site, the agent cannot put you in front of that buyer. The buyer never reaches your form. Your sales team never learns the opportunity existed.

That is the B2B loss. Not an abandoned cart. An inquiry that never arrives.

[Gartner's research](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights) puts the human step at 69%: buyers still check AI-generated insights with a sales representative. That is not a weakness. The agent narrows the list; the human confirms the choice. But the list is narrower before the human sees it.

European manufacturers already have a difficult market. I have written about [the pressure on European producers and retailers](https://sandergansen.com/writing/the-pressure-on-european-producers-and-retailers-is-real/) before. It will not get easier if the next buyer cannot work out what you make.

## The payment is not the choice

It is tempting to dismiss all of this because agents still do not pay. For most purchases, they do not. That is the wrong test.

[BCG's October 2026 retail report](https://www.bcg.com/publications/2026/retailers-win-ai-shopping-agents) found that just 4% of consumers would let an agent finish a purchase on its own. At the same time, shopping-related use of generative AI rose 35% in nine months, and more than 60% of consumers said they trusted what it told them. The agent is becoming the most influential voice in the purchase, while the checkout stays human.

[HUMAN's October sample](https://www.humansecurity.com/learn/blog/october-2026-agentic-traffic/) shows where the agent spends its time: 85% of agentic requests went to product or search pages, 1.9% to checkout or payment endpoints. These are requests, not buyers. But the direction is clear.

The payment is not where the decision happens. The agent only needs to decide which products the buyer sees.

Amazon's fight with Meta's Muse is the clearest example. In September it blocked the agent. By 25 November, [Fortune reported](https://fortune.com/2026/11/25/exclusive-amazon-meta-talks-deal-muse-ai-shopping-agent-blockade/) talks to end the blockade. No deal has been announced. I wrote about it in [the Black Friday piece](https://sandergansen.com/writing/black-friday-ai-traffic-doubled-the-choice-before-the-click/). Amazon can negotiate access. A smaller business cannot. Your only option is to be legible enough to be included.

## The shelf is three pages long

Most payments are still made by people. The choice is increasingly made before they arrive.

That is the shift I would prepare for. Not a checkout button for an agent. A product record an agent can read.

The shelf is three pages long. Make sure your product is on it.

If you want a second pair of eyes, send me your website and tell me which product group matters most. I will look at what is public and tell you what is missing.

No invoice. No pitch.

If a sensible next step exists, we can discuss it then.

A new agent will not fix missing product data. It will only make the gap easier to find.

## FAQ

**How many product pages does an agent really open?**

Muse opens three on average when it uses browser search. Other agents and categories will differ. The exact number is less important than the shape: the agent works from a shortlist, not a browse.

**Does this apply to B2B manufacturers?**

Yes. The first step is the same: the buyer asks an agent. The loss is different. In retail it is an abandoned cart. In B2B it is an inquiry that never arrives.

**What is the minimum I need to fix?**

Make the product reachable, put the facts in one place, and answer the questions buyers actually ask. You do not need a new website or a PIM to start. Pick the product group that matters most and fix the record.

**Is this just SEO in a new wrapper?**

No. SEO asks which page ranks for a phrase. An agent asks which record answers a condition. The technical basics still matter. They are the floor, not the differentiator.
