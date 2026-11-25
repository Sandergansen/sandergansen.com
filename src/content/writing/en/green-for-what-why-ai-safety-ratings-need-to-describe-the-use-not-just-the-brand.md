---
title: "Green for what? Why AI safety ratings need to describe the use, not just the brand"
summary: "Estonia’s AI trust catalogue is a useful idea. But a government’s green light should make clear which service, data and permissions it covers."
date: "2026-11-25"
updatedOn: "2026-11-25"
author: "Sander Gansen"
tags: ["AI", "Leadership", "policy"]
historical: false
bodyLanguage: "en"
image: "/images/writing/supplied/green-for-what-why-ai-safety-ratings-need-to-describe-the-use-not-just-the-brand.webp"
imageAlt: "A glowing green traffic light stands over assessment documents while a magnifying glass reveals circuitry in the fine print."
imageWidth: 1600
imageHeight: 900
gallery: []
---

A government’s green light for an AI tool should not create confidence its own assessment cannot support.

Estonia’s Ministry of Justice and Digital Affairs has published new assessments of AI and cloud services in its [TARK catalogue](https://www.kratid.ee/tark). Together with the State IT Centre, RIT, it assigns traffic-light ratings to the tools. Green means a safe product. Yellow means further assessment and measures are needed. Red means high risk or generally unsuitable. The ministry [recommends avoiding DeepSeek, Botastico and Qwen](https://www.justdigi.ee/uudised/justiits-ja-digiministeerium-taunib-kolme-tehisarurakenduse-kasutamist).

The idea makes sense.

Every small business and public institution should not have to work through the same supplier’s contracts, privacy policies and security claims from scratch. A good shared assessment can save time and make risks visible to people who would otherwise miss them.

BUT.

After reading a critique on LinkedIn, I looked through the catalogue and its underlying documents. The more interesting question was not whether I agreed with every colour. It was whether I could understand how the published evidence led to that colour.

In several cases, I could not.

That does not prove the decisions are wrong. It does mean the recommendation is less useful than it could be. If the user has to reconstruct the conditions behind a green label, an important part of the assessment has not reached them.

## Copilot is green. Its document still says not to recommend it for internal information.

Microsoft Copilot is green in the [catalogue](https://www.kratid.ee/tark). The label used to explain green is “turvaline toode”, which translates as “a safe product”.

Yet the concluding paragraph of [its assessment](https://www.kratid.ee/_files/ugd/7df26f_328b9d707385490a8b53c48485ec50d8.pdf#page=12) says:

> “ei saa soovitada Copilot pilveteenuse kasutamist asutusesiseseks kasutamiseks mõeldud teabe töötlemiseks”

In English, that passage says the Copilot cloud service cannot be recommended for processing information intended for internal institutional use. The sentence continues with a condition: until the relevant regulations have been established locally (p. 12).

So, green. But not recommended for that work according to the document behind the green.

Which Copilot plan does the rating cover? Which data? Which settings?

This is not a claim that every current Microsoft 365 Copilot deployment is prohibited. It is a question about the relationship between the published recommendation and the assessment supporting it.

Microsoft’s [current organisational documentation](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) describes meaningful protections. It says prompts, responses and Microsoft Graph data are not used to train foundation models, and it describes [enterprise data protection](https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection) under Microsoft’s contractual framework. Those protections matter. They should not be ignored just because an older assessment contains a warning.

But they also need to be attached to the right service. An organisational account, a consumer account, a web search and a connected agent are not interchangeable. Even within the organisational service, Microsoft’s documentation describes [exceptions to regional commitments](https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection).

If the green rating applies to a particular protected configuration, say so next to the rating. If it excludes internal-use information, make that exclusion visible there too.

The user should not have to guess which version the reassuring label describes.

## Similar warnings do not prove equal risk. They do require an explanation.

[Notion](https://www.kratid.ee/_files/ugd/7df26f_d1859bb71dc6480c8ef35123b836783e.pdf) is green. [Claude](https://www.kratid.ee/_files/ugd/7df26f_5ddc2cc2c5c64d25af201783c7cde8f2.pdf) and [Adobe Firefly](https://www.kratid.ee/_files/ugd/7df26f_41e144b5f1fb4ef7be73215543086d35.pdf) are yellow. All three assessment summaries contain warnings about US hosting or processing and data-protection compliance not being guaranteed.

That is a reasonable reason to ask questions. It is not enough to conclude that all three should have the same colour.

Their contracts may differ. Their data flows may differ. One plan may offer controls another does not. A rating might also reflect security measures or risks that do not appear in the final summary.

But then show which difference determined the decision.

[Notion’s assessment](https://www.kratid.ee/_files/ugd/7df26f_d1859bb71dc6480c8ef35123b836783e.pdf#page=10) illustrates why the details matter. Its summary describes hosting in the United States or on AWS servers whose exact location is unknown. Earlier in the same document, it names the United States and Germany. AWS is a provider, not a country. The summary is less precise than its own supporting text (pp. 3, 10).

Notion’s [current documentation](https://www.notion.com/help/data-residency) adds another layer. Enterprise customers can choose a European region for certain stored customer data, but that does not cover every data category or every AI-related processing step. Its [AI security documentation](https://www.notion.com/help/notion-ai-security-practices) also distinguishes plans and functions when discussing retention.

A general “Notion is green” cannot explain all of that.

Texta raises a different question. [Its assessment](https://www.kratid.ee/_files/ugd/7df26f_09b9226a75dc4d748b5dfeeeb680715b.pdf) says the data centres used are not disclosed. Yet the summary says the possibility of EU hosting formally guarantees fulfilment of data-protection requirements. The document also discusses local deployment while defining its scope as the cloud service. Those are different arrangements, with different levels of customer control (pp. 1, 4, 10).

Come on.

A locally installed system may be suitable for one use. That does not automatically establish the properties of its hosted version. Nor should an unresolved question about the cloud service become a guarantee in the summary.

The stronger criticism is not that these products are necessarily unsafe. It is that the evidence, uncertainty and final recommendation are not connected clearly enough.

## A European server does not do your compliance work for you.

Several summaries rely too heavily on geography.

[Texta](https://www.kratid.ee/_files/ugd/7df26f_09b9226a75dc4d748b5dfeeeb680715b.pdf) and [xLaw](https://www.kratid.ee/_files/ugd/7df26f_58e63da459454a5d9be8968a24e97e29.pdf) link the possibility of EU hosting to data-protection requirements being formally satisfied. [Claude](https://www.kratid.ee/_files/ugd/7df26f_5ddc2cc2c5c64d25af201783c7cde8f2.pdf) and [Firefly](https://www.kratid.ee/_files/ugd/7df26f_41e144b5f1fb4ef7be73215543086d35.pdf) link US storage or processing to compliance not being guaranteed.

There are good reasons to care where data goes. But those shortcuts are too broad.

EU hosting does not establish a lawful basis for processing personal data. It does not decide how much information you need, who can access it, how long it should be retained or whether your agreement with the supplier is adequate.

US processing does not automatically violate the General Data Protection Regulation, GDPR, either. International transfers require [a valid mechanism and the relevant safeguards](https://www.aki.ee/isikuandmed/andmetootlejale/isikuandmete-edastamine-valisriiki-uldmaaruse-alusel). For eligible US recipients, the [EU–US Data Privacy Framework](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en) can provide a basis. Standard contractual clauses are another mechanism, subject to the necessary assessment and protections. None of that means every US provider or every transfer is acceptable.

The location is part of the decision. It is not the decision.

There is also a difference between storing data in a region and keeping every processing step there. The model may run elsewhere. A search query may go to another provider. Support access, backups and logs may have their own arrangements.

And confidential information is not always personal data. A supplier can meet certain GDPR obligations while still being unsuitable for a company’s trade secrets or a public institution’s protected information.

The useful question is not simply “Europe or America?” It is what happens to this information, under this agreement, in this configuration.

## Repeated wording is not the same as a service-specific assessment.

In the older, [December 2025 group](https://www.kratid.ee/tark), all 11 assessment summaries describe the service as trustworthy. Much of the surrounding advice follows the same structure: improve productivity, configure the service securely, train users, control accessible data and prepare for interruptions.

Across the 24 distinct [assessment PDFs](https://www.kratid.ee/tark) available in the catalogue during this review, the same example also recurs: maliciously changing the content of enquiries can affect IT support and the user. That example appears even in assessments of tools with very different purposes.

A shared template is not inherently a problem. Some risks genuinely repeat. Organisations should not have to reinvent a description of confidentiality risk for every supplier.

But common wording is only the starting point. An email classifier, an image generator and an agent using a logged-in account need different concrete scenarios. The assessment should show which service-specific facts changed the recommendation.

The repeated IT-support example does not prove the entire risk table is identical. Nor does it prove the documents were carelessly generated by AI. I would not make either claim from that evidence.

It does leave a practical question: where is the reasoning that distinguishes the final ratings?

Fairness matters here too. The [catalogue](https://www.kratid.ee/tark) explicitly says no service is universally safe, and it leaves the final decision with the organisation using it. The [ministry’s announcement](https://www.justdigi.ee/uudised/justiits-ja-digiministeerium-taunib-kolme-tehisarurakenduse-kasutamist) gives substantive reasons for its three red ratings. Those warnings are real.

The problem is not their total absence. It is that the green label is broader than the conditions the reader can easily identify behind it.

## Botastico shows why a rating needs a version and a date.

[Botastico’s assessment](https://www.kratid.ee/_files/ugd/980182_676b201802a7494ba2579d33bc45e6f4.pdf) was prepared on 22 September 2026. It identifies several concerns, including limited transparency about security measures, unclear parts of the processing chain and the absence of a general confidentiality clause. Its red rating cannot fairly be reduced to “an EU-hosted company without certificates”.

However, its [public terms dated 24 November](https://www.botasti.co/terms-of-service) now contain a confidentiality clause:

> “Client Data is confidential.”

They also state:

> “Botastico does not use Client Data to train its own models, and does not permit OpenAI or Anthropic to use Client Data to train theirs.”

That does not prove the risks have disappeared. A written promise is not a technical audit. Other concerns may remain, and the terms applying to an existing customer still need to be checked.

But the September observation about the missing clause cannot be presented as a description of today’s public wording.

This is exactly why a rating needs more than a colour. It needs the contract version assessed, the date the evidence was checked and a visible review history. A supplier’s announcement is not always a completed change. A completed change is not always applicable to every customer. Both distinctions matter.

The [catalogue](https://www.kratid.ee/tark) itself has a versioning inconsistency: its second group is labelled “as of April 2026”, while the new documents in that group carry September 2026 preparation dates.

That is not evidence of deception. It is evidence that the public record needs clearer version control.

## I cannot exempt Manus and Grok just because I use them.

Two of my most-used tools are Manus AI and Grok. Neither appeared in the [TARK catalogue](https://www.kratid.ee/tark) I reviewed.

Being unassessed is not an endorsement. It is not a ban either.

I looked at their public documentation using the same questions: where data goes, what can be done with it, which contract applies, what security evidence exists and what authority the tool receives.

This is a preliminary document-based view, not a security audit or a legal approval for anyone’s deployment. The public terms were checked on 25 November 2026. The relevant policies and settings can change.

### Manus: a supplier’s training restriction is not the whole answer.

Manus’s [privacy policy](https://manus.im/privacy) and [official note to users](https://manus.im/blog/a-note-to-our-users) name the United States and Singapore as storage locations. I did not find a publicly confirmed customer-selectable EU region in the material checked. That is a gap in the public evidence, not proof that no individually negotiated arrangement could exist.

There are meaningful protections. Manus publishes a [data processing addendum](https://manus.im/policies/data-processing-addendum), or DPA, and describes contractual restrictions preventing [third-party model providers](https://trust.manus.im/faq) from using customer data to train their models. It also publishes [security and certification claims](https://manus.im/security).

But “our model providers do not train on your data” is not the same as a blanket prohibition on the platform’s own development use.

Manus’s [services agreement](https://manus.im/policies/services-agreement) contains rights relating to improving products, research and machine-learning technology. Its [privacy policy](https://manus.im/privacy) describes development using aggregated, de-identified or anonymised data. The [Team-plan documentation](https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus) also lists a training opt-out. Those provisions need to be read together; they do not establish that every task is actually used for training, but they do not justify an unconditional no-training claim either.

Its [DPA](https://manus.im/policies/data-processing-addendum) also prohibits customers from supplying information defined as “Sensitive Data”. That definition is broader than GDPR’s special categories alone. It includes passwords, financial information, children’s data and precise location. The restriction matters before connecting accounts or uploading documents, not after discovering that the task worked well.

Another point needs clarification. The [trust-centre FAQ](https://trust.manus.im/faq) describes Browser Operator activity as local execution, while the [privacy policy](https://manus.im/privacy) says data collected through it is transmitted to Manus’s servers for task processing. Local browser actions and cloud processing can coexist. The broad wording should not leave a customer believing all related data stays on their computer.

Finally, certification logos are not enough. I did not independently verify the full scope of the underlying certificates and audit report. That does not mean the protections are absent. It means I cannot extend them to every function simply because a logo appears on a [security page](https://manus.im/security).

Manus can be useful. That is not a substitute for checking whether a particular use fits its terms and controls.

### Grok: a paid chat account is not the same thing as a protected API deployment.

Grok’s consumer service, Grok inside X and its API operate under different arrangements.

The [consumer documentation](https://x.ai/legal/faq) allows training use with opt-out controls. Private Chat is described as not being used for model training, but that is not a promise of immediate deletion or no processing. The [European consumer policy](https://x.ai/legal/europe-privacy-policy-addendum) says personal information is processed in the United States.

Grok inside X has its own training and personalisation controls under X’s framework. [X’s help page](https://help.x.com/en/using-x/about-grok) explicitly advises against supplying personal, sensitive or confidential information to Grok.

The API has different protections. Its [security documentation](https://docs.x.ai/developers/faq/security) says inputs and outputs are not used for training without explicit permission. It also distinguishes ordinary retention from zero data retention, ZDR.

The [enterprise DPA](https://x.ai/legal/data-processing-addendum) contains a particularly important restriction:

> “Customer agrees that it will process Personal Data through the Services only using SpaceXSI’s ZDR-Enabled API”.

A paid account or Business/Enterprise label does not, by itself, settle that requirement.

Zero retention also does not mean no processing, European residency or automatic coverage of every connected feature. The active configuration and contractual scope still matter.

### My own colours would need conditions too.

If I had to compress these preliminary views into colours, both would be conditional yellow for researching public, non-sensitive material without personal data in the task, with limited permissions and checked privacy and training settings.

That does not mean their risk profiles are equal. It does not mean the service stops processing account or usage data. And public information about people is still personal data.

Supplying contractually prohibited information, or giving an agent broad authority without adequate controls, would be a red use case in my own conservative assessment. It would not prove the entire tool is unsafe.

This is also the limit of my own colour exercise. Remove the conditions and I would repeat the same overgeneralisation I am questioning in TARK.

## An agent’s authority is a separate risk from its data location.

Suppose a manufacturer asks an agent to compare publicly available product specifications. Now suppose the same manufacturer connects its email and asks the agent to review customer enquiries, read attachments, request supplier quotes and prepare a response.

Those are not simply two prompts in the same tool.

The second workflow may involve personal data, confidential drawings and commercial terms. It may also grant authority to send messages or change records. The relevant question has moved beyond where a prompt is stored.

Reading files is not deleting them. Drafting an email is not sending it. Preparing a quote is not committing the company to its terms.

If an agent accesses my email or business systems, I want to understand which information it can reach, what it can change and when it must ask for approval. I also want a record of what happened and a way to revoke access.

This is why vague instructions such as “be careful” are not a replacement for limited permissions. A read-only connection and a restricted folder are controls. A polite request not to touch other files is not the same kind of boundary.

There is also prompt injection: instructions hidden in an external page, email or document that try to redirect the agent. [Notion’s own guidance](https://www.notion.com/help/how-notion-protects-against-prompt-injection-risks) discusses that risk and recommends minimal permissions and human confirmation for tools that make changes.

That is not an allegation that a particular tool has a proven vulnerability. It is a reason to assess the behaviour and authority of an agent separately from the provider’s storage location.

A confirmation step is useful only if I can understand what I am confirming. Which recipient? Which file? Which command? A general approval at the start of a task is not the same as reviewing its consequential actions.

## What I want from a useful public catalogue

I do not expect a government to guarantee that an AI service will never fail or leak data.

I do expect the recommendation to be understandable and traceable.

Start by naming the assessed service. Which plan, account type, contract and configuration? If a protective setting is necessary, make it a visible condition of the rating. Do not borrow the strongest enterprise feature and apply it silently to the whole brand.

Then describe the information and work the assessment covers. Public product research is different from customer correspondence. Personal data, protected institutional information and trade secrets may require different decisions. An agent with permission to send messages needs a different assessment from a tool that only produces a draft.

Show how the evidence leads to the colour. Which risks were decisive? Which controls reduce them? What remains unknown? A generic caution about GDPR is not an explanation for why one entry is green and another yellow.

Keep the type of evidence visible too. A supplier’s statement, a contractual obligation and an independently checked audit finding are not equivalent. “We did not find a certificate” is not “no certificate exists”. A hosting provider’s certification does not automatically certify every application built on it.

Finally, put the colour and its conditions inside the assessment document, not only on the website. Date the evidence and show what changed when the assessment is updated. The page and the PDF should describe the same decision.

That would not remove the organisation’s responsibility. It would give the organisation a better basis on which to exercise it.

For me, this is not an argument against AI adoption or against shared government assessments. Both can be useful. It is an argument against making a recommendation broader than the evidence and conditions that support it.

So my question to JDM and RIT is straightforward: what decision rules determine these colours, and exactly which service variant, information and use does green cover?

AI can help us work through more material in the same time. We still have to understand the task, check the evidence and take responsibility for the result.

Government assessments included.
