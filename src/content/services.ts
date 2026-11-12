import type { Locale } from '@/content/site'

export type Service = {
  slug: string
  title: string
  shortTitle: string
  kicker: string
  summary: string
  price: string
  time: string
  eyebrow: string
  intro: string
  fit: string[]
  options: { title: string; question: string; body: string }[]
  process: { title: string; body: string }[]
  deliverables: string[]
  terms: string[]
  faqs: { question: string; answer: string }[]
  relatedTags: string[]
}

// Commercial scope follows the supplied Executive Edition and its companion text.
// Joint-workshop content follows the trainer introduction and Koda agenda;
// it deliberately has no invented fixed price or post-session service commitment.
export const servicesByLocale: Record<Locale, Service[]> = {
  en: [
    {
      slug: 'product-to-market-reset',
      title: 'Three-week product-to-market reset',
      shortTitle: 'Product-to-market reset',
      kicker: 'I work with your team on one product, offer or market priority over three weeks.',
      summary: 'For an established company with a product, offer or market question that needs focused work. I review one area, help make the agreed changes and prepare a 90-day continuation plan with your team.',
      price: '€5,000 excluding VAT',
      time: 'Three weeks · up to 50 hours',
      eyebrow: 'Focused work over three weeks',
      intro: 'You may be deciding which application to prioritise, how to package an offer or why buyers understand the specifications but still do not enquire. I can spend three weeks working through that question with your team and making the changes we agree are worth doing.\n\nI start with the customer evidence, technical constraints and decisions you already have. I research what is missing, compare the options with the people responsible and contribute directly to the work. At the end, your team has the completed material, the reasons behind our decisions and a plan for the next 90 days.',
      fit: [
        'You lead an established business, product line or department and have one decision or bottleneck to address over three weeks.',
        'Your team can carry the work forward, but the product brief, offer or route to market needs another look and some practical work.',
        'You can share existing material, involve the relevant people and appoint someone who can make the company’s business decisions.',
        'You want to complete a defined assignment before considering a longer leadership role.',
      ],
      options: [
        {
          title: 'Product and use case',
          question: 'Which user and application should this product be designed around?',
          body: 'I review users, customer evidence and technical constraints with your team, then help write or revise the product brief, requirements and priorities. We work through the important design and user-experience choices and decide what to test next. For a physical product, this can include installation, everyday use, connectivity and support.',
        },
        {
          title: 'Offer and business model',
          question: 'Should we sell the device, lease it or include it in a service?',
          body: 'I compare customer needs, competing offers and cost assumptions, then prepare a comparison of the models and pricing. With your team, I revise the offer and prepare a customer test. We assess buying outright, leasing and service models on their merits, including whether recurring payments make sense for the customer and the business.',
        },
        {
          title: 'Product explanation and buying journey',
          question: 'Do buyers understand how the product would help them and why they should choose it?',
          body: 'I review how buyers find, evaluate and enquire about the product. The work can include rewriting one key page or product explanation, improving one enquiry step and preparing one channel test. I use the technical capabilities, use case and evidence to explain what a buyer needs to know before taking the next step.',
        },
      ],
      process: [
        {
          title: 'Week 1: agree the question and review the evidence',
          body: 'I review the current situation and material with your team, identify missing evidence and agree the changes to work on. Up to three customer or team interviews, arranged by you, are included. We confirm the scope, the people needed and what can fit within 50 hours.',
        },
        {
          title: 'Week 2: make the agreed changes',
          body: 'I research, analyse, write and work alongside your team on the assignment. We consider the relevant legal, policy, cost and financial implications before committing to implementation. If a decision needs specialist input, I help identify the right person and coordinate their involvement.',
        },
        {
          title: 'Week 3: put the work into use and hand it over',
          body: 'I help put the agreed changes into use and review the completed work and open questions with your team. The 90-day plan records decisions and their reasons, responsibilities, costs, measures and maintenance needs. You have three business days to review the handover.',
        },
      ],
      deliverables: [
        'A decision on the selected question, with supporting evidence and reasoning.',
        'Completed work within the agreed brief, such as a revised product brief, offer comparison or key product explanation.',
        'A brief for the next test, including important assumptions and open questions.',
        'A 90-day continuation plan covering responsibilities, costs, measures and maintenance.',
        'A handover of completed material, remaining tasks and responsibilities so your team can continue.',
      ],
      terms: [
        '€5,000 excluding VAT, paid before starting. Up to 50 hours across three weeks.',
        'The fee covers one agreed area. We choose from the assignment examples rather than combine them into three projects. Up to three customer or team interviews, arranged by you, are included.',
        'We agree the scope, goals, access, team and decision authority before starting. Your company’s decision-maker needs to be available for business decisions.',
        'My research, analysis, writing and agreed practical contribution are included. Additional specialists, software, advertising and travel are separate.',
        'We agree outputs that fit the time and resources available. A complete product, demo, website or set of channels would need its own scope and resources.',
        'The handover-review window is three business days. Confidentiality, rights, conflicts and changes to scope are addressed in the agreement.',
      ],
      faqs: [
        {
          question: 'Do we need to know the exact assignment before speaking?',
          answer: 'No. Tell me which decision you are facing, what material you have and what is getting in the way. In the 25-minute conversation, I can help identify the area to work on, who needs to be involved and whether three weeks is a suitable allocation.',
        },
        {
          question: 'Can this cover all three options?',
          answer: 'The fee covers one area. Product, business model and buying journey are connected, so I consider relevant implications across them. We agree one priority and its practical output before starting; separate projects need separate scopes.',
        },
        {
          question: 'Will you do the work or only recommend it?',
          answer: 'I contribute directly through research, analysis, writing, product reviews and agreed practical changes. Engineering, industrial design, development and other specialist work remain with the people responsible for them.',
        },
        {
          question: 'Is this only for technology or physical-product companies?',
          answer: 'No. I am particularly interested in premium products, robotics, IoT and applied AI, but I also work on non-technical products and services. We still need to understand who the customer is, how the offer makes money and what the buyer needs to know.',
        },
        {
          question: 'What happens after the three weeks?',
          answer: 'I hand over the completed work and a 90-day continuation plan with named responsibilities and maintenance needs. Your team can continue from there. If longer involvement would help, we can discuss it separately.',
        },
        {
          question: 'How are AI, legal and financial questions handled?',
          answer: 'I may use AI to help compare evidence, research and draft material, and I check the sources, reasoning and final wording. I consider legal and financial implications as part of the work. Where formal advice or specialist sign-off is needed, we arrange it with the appropriate people. I cannot guarantee revenue or funding.',
        },
      ],
      relatedTags: ['Product planning', 'Business model', 'Buying journey'],
    },
    {
      slug: 'interim-leadership',
      title: '90-day interim product and business leadership',
      shortTitle: 'Interim leadership',
      kicker: 'I take responsibility for an agreed product, market-entry or business role for 90 days.',
      summary: 'For an established company that needs a leader for a product, market entry or overall business direction. I contribute directly to the work, lead the team within an agreed mandate and prepare the handover.',
      price: '€9,000/month excluding VAT',
      time: '90 days · three days / 24 hours per week',
      eyebrow: 'Leadership for one quarter',
      intro: 'You may be defining a product, preparing to enter a market or looking for someone to lead a product line, business or executive team for a period. I can take responsibility for that area for 90 days. Before starting, we agree what I will lead, what I can decide and which people and resources are available.\n\nI work alongside your team and contribute to research, material and decisions as well as managing the work. We review progress throughout the three months, adjust priorities as we learn and prepare a handover with the next quarter’s priorities.',
      fit: [
        'Your business, product line or department needs a leader for a defined period.',
        'The executive team can agree the role, decision authority, team, information and resources needed to do the work.',
        'You need someone who will lead and also contribute directly to research, product decisions, commercial material or operating questions.',
        'Three days / 24 hours per week is a suitable allocation for the responsibility involved.',
      ],
      options: [
        {
          title: 'Interim product lead',
          question: 'Who will own the product priorities and connect them to the business case?',
          body: 'I research users, help shape the product experience, write requirements and lead reviews with design and development. I contribute to the brief and user testing, checking technical choices against customer needs and the business model. The handover includes product decisions, next-quarter priorities and a regular process for reviews.',
        },
        {
          title: 'Interim marketing or market-entry lead',
          question: 'Who will lead the launch or market test?',
          body: 'I research buyers, adapt the product explanation and offer, and lead the agreed launch or test. Alongside coordinating people and channels, I contribute to pages, content and customer conversations. Your team receives the improved material, market evidence, spending priorities and ongoing responsibilities.',
        },
        {
          title: 'Interim business or executive lead',
          question: 'Who will take responsibility for the overall direction during this period?',
          body: 'I work through the business model, budgets, priorities and operating decisions. I lead the management team and coordinate product, marketing and delivery, while contributing to analysis and resolving agreed issues. The handover includes a business plan, clear responsibilities and next-quarter operating priorities.',
        },
      ],
      process: [
        {
          title: 'Month 1: agree the mandate and begin work',
          body: 'I get to know the area, your team and the evidence already available. We agree goals, authority, information access and the people involved. I establish regular team meetings and progress reviews, and begin the practical work during the first month.',
        },
        {
          title: 'Month 2: lead the work and adjust priorities',
          body: 'I manage the agreed area, coordinate your team and contribute directly to the work. We review completed changes, open questions, blockers and next actions. I adjust priorities as customer, product and market evidence comes in, with a monthly checkpoint to review progress against the mandate.',
        },
        {
          title: 'Month 3: review progress and prepare the handover',
          body: 'I review progress against the agreed responsibilities, complete the handover and prepare the next-quarter plan. Your team receives completed material, decisions, named responsibilities and maintenance instructions. Monthly checkpoints have a proposed five-business-day review window. We agree any extension separately.',
        },
      ],
      deliverables: [
        'My leadership and accountability for the agreed product, market or business mandate.',
        'Research, analysis, briefs, material and decisions completed within the remit and time allocation.',
        'Coordination of the people and specialist work needed for the assignment.',
        'Regular team meetings and monthly reviews of progress, blockers and next actions.',
        'A handover of decisions, completed work and responsibilities, with a next-quarter plan suited to the mandate.',
      ],
      terms: [
        '€9,000 per month excluding VAT, paid monthly in advance. Three months: €27,000 excluding VAT.',
        'Three days / 24 hours per week over the 90-day engagement. More time or different coverage requires a separately agreed arrangement.',
        'We agree one mandate: a function, a product or overall business leadership. Scope, authority, team, access and resources are confirmed before starting.',
        'My practical contribution and leadership within the remit are included. Specialist engineering, design and implementation remain with the responsible people. Additional specialist fees, software, advertising and travel are separate.',
        'Monthly reviews and handover are included. The proposed review window at monthly checkpoints is five business days.',
        'We can agree another interim period, a lighter role or another continuation if it suits both sides. Confidentiality, rights, conflicts and scope changes are addressed in the agreement.',
      ],
      faqs: [
        {
          question: 'Can the mandate include overall executive leadership?',
          answer: 'Yes. I can lead a product or function, or take responsibility for overall business direction and the executive team. We need to agree the authority, people and resources before starting. The 24-hour weekly allocation stays the same, so the breadth of the role needs to fit it.',
        },
        {
          question: 'Is this advisory support or an operating role?',
          answer: 'It is an operating role with responsibility for the agreed remit. I research, write, analyse, lead reviews, coordinate people and contribute directly to the work. We define the role around the responsibility your company needs someone to take on.',
        },
        {
          question: 'Can one mandate cover product, marketing and business decisions?',
          answer: 'Yes, if they belong to one coherent business or executive role. We agree the breadth, priorities and team support within the stated allocation. It cannot provide the capacity of three independent full-time leaders.',
        },
        {
          question: 'What does the company need to provide?',
          answer: 'Someone available for decisions reserved to the company, access to relevant information and people, and the agreed team and resources. Before starting, we confirm which decisions I can make and where specialists need to be involved.',
        },
        {
          question: 'What should we expect at the end of 90 days?',
          answer: 'You receive the completed work, decisions and their reasons, clear responsibilities and a next-quarter plan. Depending on the mandate, this may include product priorities, launch material and market evidence, or a business plan and operating priorities. A complete product built by me alone or a guaranteed commercial result is outside this commitment.',
        },
        {
          question: 'Can we extend the engagement or change the time commitment?',
          answer: 'Yes, by agreement. We can discuss another interim period or a lighter role. Work needing more than 24 hours a week or different coverage requires a separate arrangement; the listed fee covers the stated allocation.',
        },
      ],
      relatedTags: ['Product leadership', 'Market entry', 'Business direction'],
    },
    {
      slug: 'business-ai-workshop',
      title: 'Focused business and AI workshop',
      shortTitle: 'Business and AI workshop',
      kicker: 'I prepare and run a working session on one question before you commit people and budget.',
      summary: 'I research one company question beforehand, then work through the options with your team. You receive a recommendation, working material and the assumptions to check. The question can be about AI, a product application or a business decision.',
      price: '€2,000 excluding VAT',
      time: 'Up to four hours together · up to 12 hours total',
      eyebrow: 'Preparation, workshop and written follow-up',
      intro: 'A new application, an AI proposal or a change in how customers buy can raise questions worth examining before you commit people and budget. I prepare a workshop around one of those questions in your business, using the material you share and research into what is missing.\n\nDuring the session, I work through the choices and implications with the people responsible for the decision. We create working material suited to the question, and I send a written recommendation and next step afterwards. You can use the conclusions without buying implementation or ongoing support from me.',
      fit: [
        'Your executive or departmental team needs to assess a product application, business direction or AI initiative before committing to it.',
        'You have one question to work through and enough relevant material for me to prepare.',
        'You want the people responsible for the decision to examine options, constraints and assumptions together.',
        'You need a recommendation and test brief at this stage. A completed system or full diligence project would require a different scope.',
      ],
      options: [
        {
          title: 'A new application for existing technology',
          question: 'Is this application worth pursuing?',
          body: 'I compare the intended user, available customer and competitor evidence, pricing, costs and relevant rules, using the technical constraints supplied by your team. We work through an initial comparison of applications and business cases, then prepare a brief for testing the assumptions that matter most.',
        },
        {
          title: 'Finding and using technical knowledge',
          question: 'Could AI help our team use the information we already have?',
          body: 'I review sample documents and the tasks people struggle with, then compare search or AI options, source reliability, access requirements and costs. You receive a recommendation, assumptions to check and an outline test brief for your technical team. Building the knowledge system would be a separate assignment.',
        },
        {
          title: 'AI-assisted product discovery and buying',
          question: 'How will AI change the way customers find and compare our products?',
          body: 'I review sample product information and the buying journey with your team. We identify where better facts, explanations or interfaces could help a buyer or buying assistant. The session produces a prioritised list of information, content and purchase-step changes to explore.',
        },
      ],
      process: [
        {
          title: 'Before the session: research and preparation',
          body: 'You send the question and relevant material. I review it, research the subject and prepare examples, choices and evidence for the discussion. We agree a question narrow enough to examine within the total allocation.',
        },
        {
          title: 'During the session: work through the decision',
          body: 'We spend up to four hours with the people involved. I help compare alternatives using your team’s technical and business knowledge, and record the assumptions that still need checking. Together we create material such as an option comparison, customer journey or outline brief.',
        },
        {
          title: 'After the session: recommendation and next step',
          body: 'Within three business days, I write up the conclusions, recommendation, questions still to check and people needed for the next step. Preparation, the session and follow-up take up to 12 hours in total, normally across one week.',
        },
      ],
      deliverables: [
        'A prepared session based on your company’s question and material.',
        'A comparison of the relevant alternatives, including constraints and important unknowns.',
        'Working material suited to the question, such as an initial business-case comparison, customer journey or outline test brief.',
        'A written recommendation and next step, with assumptions to check and people to involve.',
        'Written follow-up within three business days, with no required follow-on purchase.',
      ],
      terms: [
        '€2,000 excluding VAT, paid before the session.',
        'Preparation, up to four hours together and written follow-up. Up to 12 hours total, normally across one week.',
        'We agree one question. You provide relevant material and the technical constraints needed to evaluate it.',
        'The fee covers research, working material and a recommendation. A completed demo, implementation or full market or technical diligence requires a separate scope.',
        'Written follow-up is provided within three business days. No follow-on engagement is required.',
        'Any subsequent specialist delivery, tools or other work is separately agreed. Confidentiality and the use of supplied material are addressed before starting.',
      ],
      faqs: [
        {
          question: 'Does the question have to be about AI?',
          answer: 'No. I can prepare a workshop on a new application, business model or product decision. I may use AI to support research and preparation where it helps, with source checks and review.',
        },
        {
          question: 'Can we use it to assess a proposal we already have?',
          answer: 'Yes. Share the proposal, its reasoning, relevant evidence and constraints. I start from what your team already knows and prepare the session around the decision you need to make.',
        },
        {
          question: 'Will we leave with a working AI demo?',
          answer: 'No. I prepare and run the session, then provide written follow-up with a recommendation and an outline test brief where appropriate. Building a demo or implementing a workflow needs a separate scope.',
        },
        {
          question: 'What should we send before the workshop?',
          answer: 'Send the question and material relevant to it. That might include customer and competitor evidence, a product proposal, sample technical documents, or product information and buying steps. I also need your team’s technical constraints to assess the options.',
        },
        {
          question: 'Can you guarantee that AI tools will recommend our products?',
          answer: 'No. I can assess product facts, explanations and buying steps with your team and identify improvements to test. Recommendations and placement in external language models are outside our control.',
        },
        {
          question: 'How is this different from a collaborative workshop?',
          answer: 'This workshop costs €2,000 excluding VAT and focuses on one company question, with preparation, a defined time allocation and written follow-up. Collaborative workshops, including those with Matis Metsala, have a separately agreed agenda for a team or participant group.',
        },
      ],
      relatedTags: ['Applied AI', 'Knowledge discovery', 'Business-case comparison'],
    },
    {
      slug: 'collaborative-workshops',
      title: 'Collaborative workshops',
      shortTitle: 'Collaborative workshops',
      kicker: 'I run workshops with collaborators on how AI-assisted buying affects your business.',
      summary: 'Workshops with collaborators, including Matis Metsala, for companies and participant groups exploring AI-assisted discovery, sales and procurement. Current concepts cover procurement for management, product information, agent permissions and export discoverability. We use business examples to check information, assess costs and risks, and prepare next actions.',
      price: 'Fee agreed for the programme',
      time: 'Agenda and format agreed together',
      eyebrow: 'Workshops for teams and groups',
      intro: 'When customers use AI to find, compare and buy, your team needs to understand what information those tools use and which parts of the buying process may change. I run workshops with collaborators to examine these questions using participants’ businesses. We check how clearly the offer is explained, how reliable the product or service facts are and which changes would be worth making.\n\nIn workshops with Matis Metsala, I draw on product and business development, marketing and applied-AI work, including semantic search and commerce where software agents help with buying. Matis has worked in marketing since 1996, with longstanding experience of manufacturers and retailers. He contributes his understanding of customer behaviour, sales and cost-efficient distribution to the discussion.',
      fit: [
        'Company leaders and commercial teams want to understand how AI-assisted buying affects an existing product or service offer.',
        'Manufacturers, retailers and service businesses need to discuss product data, discovery, sales or procurement together.',
        'Your team or participant group can bring business examples and wants to decide on specific next actions.',
        'You are looking for a group learning format. The separate business and AI workshop focuses on one company question.',
      ],
      options: [
        {
          title: 'New buying methods and company information',
          question: 'What does a buying assistant need to understand our offer?',
          body: 'We examine changes in B2B and consumer buying, how buying assistants and agents work, and the product or service information they need. Participants check for missing or unclear company information and look at how to make it readable by software, including for chatbot answers and product recommendations.',
        },
        {
          title: 'Discoverability and accurate answers',
          question: 'Can buyers find our offer, and is the information about it correct?',
          body: 'We explain SEO, GEO and AEO through checks of search visibility and AI-generated answers. The trainers demonstrate checks on selected examples. Participants then use the same instructions on their own offers and identify changes needed in the website and underlying information.',
        },
        {
          title: 'Agents in sales and procurement',
          question: 'When is an existing tool enough, and when is a custom solution worth exploring?',
          body: 'We look at product ordering, service enquiries and bookings, comparing the requirements for existing tools and custom solutions. We examine wrong recommendations, stale information, data leakage and unwanted agent actions, then discuss permissions and which steps people should check or approve.',
        },
        {
          title: 'Costs and next actions',
          question: 'What should we do first, who should own it and what might it cost?',
          body: 'Example calculations cover data preparation, tools and development, ongoing use and maintenance, and staff time. We apply these to selected participant cases. Participants write down three next actions, each with a responsible person, deadline and estimated cost.',
        },
      ],
      process: [
        {
          title: 'Agree the audience and collect examples',
          body: 'I discuss the participants’ businesses and questions with the organiser so we can choose relevant examples in advance. The “Who does the machine buy from?” format uses three to four participant cases during the workshop.',
        },
        {
          title: 'Examine buying changes and information needs',
          body: 'In this example programme, we spend the first 45-minute block on new buying behaviour and the company data it requires. The next 45-minute block covers discoverability and demonstrations of checks that participants use on their own offers.',
        },
        {
          title: 'Compare tools, controls and costs',
          body: 'After a 20-minute break, a 45-minute block covers agents in sales and procurement, risks, permissions and human approval. We use example calculations to compare existing tools and custom solutions, including preparation, ongoing costs and employee time.',
        },
        {
          title: 'Work through participant cases',
          body: 'The final 45-minute block uses selected business cases to assess possible changes, risks and costs. Participants record three next actions with a responsible person, deadline and expected cost. We also discuss recurring questions and obstacles.',
        },
      ],
      deliverables: [
        'An understanding of how changing buying methods affect the company’s offer and business processes.',
        'Guided checks of discoverability and the accuracy of information about participants’ offers.',
        'Identification of product or service data to improve or make machine-readable.',
        'A distinction between work the company can do itself and tasks for a web partner or developer.',
        'An initial assessment of suitable agent uses, risks, controls and costs, including staff time.',
        'In the example programme, a participant-created plan of three next actions with responsible people, deadlines and estimated costs.',
      ],
      terms: [
        'We agree the audience, collaborators, agenda, format, fee and working arrangements for the programme. This is separate from the €2,000 focused business and AI workshop.',
        'The example agenda has four 45-minute blocks and a 20-minute break, using three to four participant cases selected from advance information.',
        'The programme covers examples, guided exercises and action planning. Building an agent, changing participants’ websites or completing implementation would require separate work.',
        'Joint workshops are quoted separately. We agree any post-workshop materials and delivery dates for the particular engagement; there is no standard follow-up package.',
      ],
      faqs: [
        {
          question: 'Who is Matis Metsala, and what does he contribute?',
          answer: 'Matis is an entrepreneur, sales and marketing leader, adviser and trainer who has worked with manufacturers and retailers. His roles include the Delfi launch team, Deal24 sales and marketing, Estonia country manager at Httpool Baltics and Baltic sales director at Adform. In our joint workshops, he focuses on customer needs and cost-efficient sales and distribution channels.',
        },
        {
          question: 'Is every workshop delivered with Matis?',
          answer: 'No. I agree the collaborators and their involvement for each audience and agenda. The joint format described here combines my product, business and applied-AI experience with Matis’s sales, marketing and distribution experience.',
        },
        {
          question: 'Do participants work on their own companies?',
          answer: 'Yes. In the example format, trainers demonstrate information and discoverability checks, and participants apply the instructions to their own offers. We choose three to four cases from advance information for shared discussion. This allows us to examine those cases in more detail, although we cannot give every business a full individual review.',
        },
        {
          question: 'Is the subject only relevant to online shops?',
          answer: 'No. We cover manufacturers, retailers and service providers, B2B and consumer buying, product ordering, service enquiries and bookings. We examine the information customers or their buying assistants need and the actions they should be able to take.',
        },
        {
          question: 'Will the workshop implement the changes?',
          answer: 'Implementation is separate. During the workshop, participants carry out guided checks, assess risks and costs, and decide on next actions. We help distinguish work they can do themselves from tasks for a web partner or developer.',
        },
        {
          question: 'How do we agree a workshop and its price?',
          answer: 'Tell me about the audience, business questions and format in a 25-minute conversation. I can then propose a programme and confirm collaborators and working arrangements. The fee is quoted for that programme, separately from the one-question workshop.',
        },
      ],
      relatedTags: ['Agentic commerce', 'Sales and procurement', 'Practical team learning'],
    },
  ],
  et: [
    {
      slug: 'product-to-market-reset',
      title: 'Kolmenädalane toote ja turu fookuse korrastamine',
      shortTitle: 'Toote ja turu fookuse korrastamine',
      kicker: 'Töötan teie meeskonnaga kolm nädalat ühe toote, pakkumise või turule jõudmise küsimuse kallal.',
      summary: 'Tegutsevale ettevõttele, kelle toote, pakkumise või turule jõudmise küsimus vajab süvenemist ja praktilist tööd. Vaatan üle ühe valdkonna, aitan teha kokkulepitud muudatused ja koostan meeskonnaga 90 päeva jätkuplaani.',
      price: '5 000 € + käibemaks',
      time: 'Kolm nädalat · kuni 50 tundi',
      eyebrow: 'Piiritletud töö kolmeks nädalaks',
      intro: 'Võib-olla otsustate, millist kasutusjuhtu eelistada või kuidas pakkumine üles ehitada. Või mõistavad ostjad tehnilisi näitajaid, kuid ei tee päringut. Saan kolme nädala jooksul koos teie meeskonnaga seda küsimust uurida ja teha muudatused, mille vajalikkuses kokku lepime.\n\nAlustan olemasolevast kliendiinfost, tehnilistest piirangutest ja senistest otsustest. Uurin puuduvat, võrdlen võimalusi vastutavate inimestega ja panustan ise töösse. Meeskonnale jäävad valmis materjalid, otsuste põhjendused ja järgmise 90 päeva plaan.',
      fit: [
        'Juhite tegutsevat ettevõtet, tootesuunda või osakonda ning teil on üks otsus või takistus, millega kolme nädala jooksul tegeleda.',
        'Meeskond saab tööd edasi viia, kuid toote lähteülesanne, pakkumine või turule jõudmine vajab uut pilku ja praktilist tööd.',
        'Saate jagada olemasolevaid materjale, kaasata vajalikke inimesi ja määrata ettevõttepoolse äriliste otsuste tegija.',
        'Soovite enne pikema juhtimisrolli kaalumist ühe piiritletud ülesande ära teha.',
      ],
      options: [
        {
          title: 'Toode ja kasutusjuht',
          question: 'Millise kasutaja ja kasutusjuhu järgi peaksime toote kujundama?',
          body: 'Vaatan meeskonnaga üle kasutajad, kliendiinfo ja tehnilised piirangud ning aitan koostada või täpsustada toote lähteülesannet, nõudeid ja prioriteete. Töötame läbi olulised disaini- ja kasutuskogemuse valikud ning otsustame, mida järgmisena katsetada. Füüsilise toote puhul võivad siia kuuluda ka paigaldamine, igapäevane kasutus, ühenduvus ja tugi.',
        },
        {
          title: 'Pakkumine ja ärimudel',
          question: 'Kas müüa seade välja, anda rendile või siduda teenusega?',
          body: 'Võrdlen klientide vajadusi, konkureerivaid pakkumisi ja kulueeldusi ning koostan mudelite ja hinnastuse võrdluse. Täpsustan meeskonnaga pakkumist ja valmistan ette selle katsetamise klientidega. Hindame väljaostu, renti ja teenusemudelit, sealhulgas seda, kas püsimakse sobib kliendile ja ettevõttele.',
        },
        {
          title: 'Toote selgitamine ja ostuteekond',
          question: 'Kas ostja mõistab, kuidas toode teda aitab ja miks seda valida?',
          body: 'Vaatan üle, kuidas ostja toodet leiab, hindab ja selle kohta päringu teeb. Töö võib hõlmata ühe olulise lehe või tooteselgituse ümberkirjutamist, ühe päringusammu parandamist ja ühe müügi- või turunduskanali katse ettevalmistamist. Lähtun tehnilistest võimalustest, kasutusjuhust ja tõenditest, et selgitada ostjale otsuse tegemiseks vajalikku.',
        },
      ],
      process: [
        {
          title: '1. nädal: küsimuse kokkuleppimine ja info läbivaatamine',
          body: 'Vaatan meeskonnaga üle olukorra ja materjalid, selgitan välja puuduva info ning lepime kokku muudatused, millega töötada. Hinna sees on kuni kolm teie korraldatud vestlust klientide või meeskonnaliikmetega. Kinnitame töö ulatuse, vajalikud inimesed ja selle, mis mahub 50 tunni sisse.',
        },
        {
          title: '2. nädal: kokkulepitud muudatuste tegemine',
          body: 'Uurin, analüüsin, kirjutan ja töötan ülesandega koos teie meeskonnaga. Enne teostusotsuseid arvestame asjakohaste õiguslike ja regulatiivsete nõuete, kulude ning rahaliste mõjudega. Kui otsus vajab erialast sisendit, aitan leida sobiva spetsialisti ja tema kaasamise korraldada.',
        },
        {
          title: '3. nädal: kasutuselevõtt ja üleandmine',
          body: 'Aitan kokkulepitud muudatused kasutusse võtta ning vaatan meeskonnaga üle tehtu ja lahtised küsimused. 90 päeva plaan sisaldab otsuseid ja põhjendusi, vastutajaid, kulusid, mõõdikuid ning hooldusvajadusi. Üleandmise läbivaatamiseks on kolm tööpäeva.',
        },
      ],
      deliverables: [
        'Otsus valitud küsimuses koos aluseks oleva info ja põhjendustega.',
        'Kokkulepitud ulatuses tehtud töö, näiteks täpsustatud toote lähteülesanne, pakkumiste võrdlus või oluline tooteselgitus.',
        'Järgmise katse lähteülesanne koos oluliste eelduste ja lahtiste küsimustega.',
        '90 päeva jätkuplaan koos vastutajate, kulude, mõõdikute ja hooldusvajadustega.',
        'Valmis materjalide, lahtiste ülesannete ja vastutuste üleandmine, et meeskond saaks jätkata.',
      ],
      terms: [
        '5 000 € + käibemaks, tasumine enne alustamist. Kuni 50 tundi kolme nädala jooksul.',
        'Hind hõlmab üht kokkulepitud valdkonda. Valime näidete seast ühe ülesande, mitte ei ühenda neid kolmeks projektiks. Hinna sees on kuni kolm teie korraldatud kliendi- või meeskonnavestlust.',
        'Enne alustamist lepime kokku töö ulatuse, eesmärgid, ligipääsud, meeskonna ja otsustusõiguse. Ettevõttepoolne otsustaja peab olema äriliste otsuste tegemiseks kättesaadav.',
        'Minu uurimine, analüüs, kirjutamine ja kokkulepitud praktiline panus on hinnas. Täiendavate spetsialistide tasud, tarkvara, reklaam ja reisikulud on eraldi.',
        'Lepime kokku tulemused, mis mahuvad olemasoleva aja ja ressursside sisse. Terve toote, demo, veebilehe või kanalite kogumi valmimine vajaks eraldi töömahtu ja ressursse.',
        'Üleandmise läbivaatamiseks on kolm tööpäeva. Konfidentsiaalsus, õigused, huvide konfliktid ja töö ulatuse muutmine lepitakse kokku lepingus.',
      ],
      faqs: [
        {
          question: 'Kas peame enne vestlust täpset ülesannet teadma?',
          answer: 'Ei. Kirjeldage otsust, olemasolevaid materjale ja seda, mis edasiliikumist takistab. Aitan 25-minutilisel vestlusel hinnata, milline valdkond vajab tööd, keda kaasata ja kas kolm nädalat on sobiv ajamaht.',
        },
        {
          question: 'Kas ühe hinnaga saab läbi teha kõik kolm varianti?',
          answer: 'Hind hõlmab üht valdkonda. Toode, ärimudel ja ostuteekond on seotud, seega arvestan nende mõjudega. Enne alustamist lepime kokku ühe prioriteedi ja selle tulemuse. Eraldi projektide töömaht tuleb eraldi kokku leppida.',
        },
        {
          question: 'Kas teete töö ise ära või annate ainult soovitusi?',
          answer: 'Panustan ise uurimisse, analüüsi, kirjutamisse, toote hindamisse ja kokkulepitud praktilistesse muudatustesse. Inseneeria, tööstusdisain, tarkvaraarendus ja muu erialane teostus jäävad nende eest vastutavate inimeste teha.',
        },
        {
          question: 'Kas see sobib ainult tehnoloogia- või tootmisettevõttele?',
          answer: 'Ei. Mind huvitavad eriti kõrgema hinnaklassi tooted, robootika, IoT ja rakenduslik AI, kuid töötan ka mittetehniliste toodete ja teenustega. Ka nende puhul tuleb aru saada, kes on klient, kuidas pakkumine tulu teenib ja mida ostja peab teadma.',
        },
        {
          question: 'Mis saab kolme nädala järel?',
          answer: 'Annan üle tehtud töö ja 90 päeva jätkuplaani koos vastutajate ning hooldusvajadustega. Meeskond saab selle põhjal edasi töötada. Kui pikemast koostööst oleks kasu, arutame seda eraldi.',
        },
        {
          question: 'Kuidas käsitlete AI-d ning õiguslikke ja rahalisi küsimusi?',
          answer: 'Võin kasutada AI-d info võrdlemiseks, uurimiseks ja mustandite koostamiseks. Kontrollin allikaid, põhjendusi ja lõppsõnastust ning arvestan töö käigus õiguslike ja rahaliste mõjudega. Ametliku nõu või erialase kinnituse vajaduse korral kaasame pädeva spetsialisti. Käivet ega rahastust ma garanteerida ei saa.',
        },
      ],
      relatedTags: ['Toote planeerimine', 'Ärimudel', 'Ostuteekond'],
    },
    {
      slug: 'interim-leadership',
      title: '90 päeva ajutist toote- ja ärijuhtimist',
      shortTitle: 'Ajutine juhtimisvastutus',
      kicker: 'Võtan 90 päevaks vastutuse kokkulepitud toote-, turule sisenemise või ärijuhtimise rollis.',
      summary: 'Tegutsevale ettevõttele, mis vajab juhti tootele, turule sisenemisele või äri üldsuunale. Panustan ise töösse, juhin meeskonda kokkulepitud vastutuse piires ja valmistan ette üleandmise.',
      price: '9 000 € kuus + käibemaks',
      time: '90 päeva · kolm päeva / 24 tundi nädalas',
      eyebrow: 'Juhtimisvastutus üheks kvartaliks',
      intro: 'Võite määratleda uut toodet, valmistuda turule sisenemiseks või vajada mõneks ajaks tootesuuna, äri või juhtkonna eestvedajat. Saan selle valdkonna eest 90 päevaks vastutuse võtta. Enne alustamist lepime kokku, mida juhin, mida saan otsustada ning millised inimesed ja ressursid on olemas.\n\nTöötan teie meeskonnaga koos. Lisaks juhtimisele panustan uurimisse, materjalidesse ja otsustesse. Vaatame kolme kuu jooksul edenemist üle, kohandame uue info põhjal prioriteete ning valmistame ette üleandmise ja järgmise kvartali plaani.',
      fit: [
        'Ettevõte, tootesuund või osakond vajab kindlaks ajaks vastutavat juhti.',
        'Juhtkond saab kokku leppida rolli, otsustusõiguse, meeskonna, info ja ressursid, mida töö tegemiseks vaja on.',
        'Vajate inimest, kes juhib ja panustab ise uurimisse, tooteotsustesse, ärilistesse materjalidesse või igapäevastesse tegevusküsimustesse.',
        'Kolm päeva ehk 24 tundi nädalas on selle vastutuse jaoks sobiv ajamaht.',
      ],
      options: [
        {
          title: 'Ajutine tootejuht',
          question: 'Kes vastutab tooteprioriteetide eest ja seob need ärilise põhjendusega?',
          body: 'Uurin kasutajaid, aitan kujundada kasutuskogemust, kirjutan nõudeid ja juhin toote ülevaatusi koos disaini- ja arendusmeeskonnaga. Panustan lähteülesandesse ja kasutajatestidesse, hinnates tehnilisi valikuid kliendivajaduste ning ärimudeli järgi. Üleandmine sisaldab tooteotsuseid, järgmise kvartali prioriteete ja regulaarset ülevaatuste korraldust.',
        },
        {
          title: 'Ajutine turundus- või turulemineku juht',
          question: 'Kes juhib toote turuletoomist või turukatset?',
          body: 'Uurin ostjaid, kohandan toote selgitust ja pakkumist ning juhin kokkulepitud turuletoomist või katset. Lisaks inimeste ja kanalite koordineerimisele panustan veebilehtedesse, sisusse ja kliendivestlustesse. Meeskonnale jäävad parandatud materjalid, turult kogutud info, kulutuste prioriteedid ja edasised vastutused.',
        },
        {
          title: 'Ajutine äri- või tegevjuht',
          question: 'Kes võtab selleks perioodiks vastutuse üldsuuna eest?',
          body: 'Töötan läbi ärimudeli, eelarved, prioriteedid ja tegevusotsused. Juhin juhtkonda ning koordineerin tootearendust, turundust ja teostust, panustades ise analüüsi ja kokkulepitud probleemide lahendamisse. Üleandmine sisaldab äriplaani, selgeid vastutusi ja järgmise kvartali tegevusprioriteete.',
        },
      ],
      process: [
        {
          title: '1. kuu: vastutuse kokkuleppimine ja töö alustamine',
          body: 'Tutvun valdkonna, meeskonna ja olemasoleva infoga. Lepime kokku eesmärgid, otsustusõiguse, ligipääsud ja kaasatavad inimesed. Panen paika regulaarsed meeskonnakohtumised ja edenemise ülevaatused ning alustan praktilise tööga juba esimesel kuul.',
        },
        {
          title: '2. kuu: töö juhtimine ja prioriteetide kohandamine',
          body: 'Juhin kokkulepitud valdkonda, koordineerin meeskonda ja teen ise tööd. Vaatame üle tehtud muudatused, lahtised küsimused, takistused ja järgmised sammud. Kohandan prioriteete klientidelt, tootest ja turult saadava info põhjal. Igakuisel kohtumisel hindame edenemist kokkulepitud vastutuse järgi.',
        },
        {
          title: '3. kuu: edenemise hindamine ja üleandmine',
          body: 'Hindan edenemist kokkulepitud vastutuse järgi, lõpetan üleandmise ja valmistan ette järgmise kvartali plaani. Meeskonnale jäävad valmis materjalid, otsused, vastutajad ja hooldusjuhised. Igakuiste vahekokkuvõtete läbivaatamiseks on kavandatud viis tööpäeva. Võimaliku jätku lepime kokku eraldi.',
        },
      ],
      deliverables: [
        'Minu juhtimine ja vastutus kokkulepitud toote-, turu- või ärivaldkonnas.',
        'Vastutuse ja ajamahu piires tehtud uurimine, analüüs, lähteülesanded, materjalid ja otsused.',
        'Ülesandeks vajalike inimeste ja erialase töö koordineerimine.',
        'Regulaarsed meeskonnakohtumised ning igakuised edenemise, takistuste ja järgmiste sammude ülevaatused.',
        'Otsuste, tehtud töö ja vastutuste üleandmine koos rollile vastava järgmise kvartali plaaniga.',
      ],
      terms: [
        '9 000 € kuus + käibemaks, tasumine iga kuu ette. Kolm kuud kokku 27 000 € + käibemaks.',
        '90 päeva jooksul kolm päeva ehk 24 tundi nädalas. Suurem ajamaht või teistsugune kättesaadavus vajab eraldi kokkulepet.',
        'Lepime kokku ühe juhtimisvastutuse: funktsioon, toode või äri üldjuhtimine. Töö ulatus, õigused, meeskond, ligipääsud ja ressursid kinnitatakse enne alustamist.',
        'Minu praktiline panus ja juhtimine kokkulepitud vastutuse piires on hinnas. Inseneeria, disain ja erialane teostus jäävad vastavate inimeste teha. Täiendavate spetsialistide tasud, tarkvara, reklaam ja reisikulud on eraldi.',
        'Igakuised ülevaatused ja üleandmine on hinnas. Igakuiste vahekokkuvõtete läbivaatamiseks on kavandatud viis tööpäeva.',
        'Võime kokku leppida uue juhtimisperioodi, väiksema koormusega rolli või muu jätku, kui see sobib mõlemale poolele. Konfidentsiaalsus, õigused, huvide konfliktid ja töö ulatuse muutmine lepitakse kokku lepingus.',
      ],
      faqs: [
        {
          question: 'Kas vastutus võib hõlmata kogu ettevõtte juhtimist?',
          answer: 'Jah. Võin juhtida toodet või funktsiooni või vastutada äri üldsuuna ja juhtkonna eest. Enne alustamist tuleb kokku leppida otsustusõigus, inimesed ja ressursid. Nädalane ajamaht on endiselt 24 tundi, seega peab rolli ulatus sellesse mahtuma.',
        },
        {
          question: 'Kas see on nõustamine või igapäevase juhtimise roll?',
          answer: 'See on juhtimisroll koos vastutusega kokkulepitud valdkonna eest. Uurin, kirjutan, analüüsin, juhin ülevaatusi, koordineerin inimesi ja teen ise tööd. Määratleme rolli selle järgi, mille eest teie ettevõttes on vaja vastutus võtta.',
        },
        {
          question: 'Kas üks roll võib hõlmata toote-, turundus- ja äriotsuseid?',
          answer: 'Jah, kui need kuuluvad ühe tervikliku äri- või tegevjuhtimise rolli juurde. Lepime kokku ulatuse, prioriteedid ja meeskonna toe ettenähtud ajamahu piires. Kolme iseseisva täistööajaga juhi töömahtu see ei kata.',
        },
        {
          question: 'Mida peab ettevõte omalt poolt võimaldama?',
          answer: 'Vaja on ettevõttele jäävate otsuste tegijat, ligipääsu asjakohasele infole ja inimestele ning kokkulepitud meeskonda ja ressursse. Enne alustamist kinnitame, milliseid otsuseid saan teha mina ja kus on vaja kaasata spetsialiste.',
        },
        {
          question: 'Mida peaksime 90 päeva lõpus saama?',
          answer: 'Saate tehtud töö, otsused koos põhjendustega, selged vastutused ja järgmise kvartali plaani. Rollist sõltuvalt võivad siia kuuluda tooteprioriteedid, turuletoomise materjalid ja turuinfo või äriplaan ning tegevusprioriteedid. Üksi terve toote valmisehitamine ega kindla ärilise tulemuse tagamine sellesse kokkuleppesse ei kuulu.',
        },
        {
          question: 'Kas koostööd saab pikendada või koormust muuta?',
          answer: 'Jah, kokkuleppel. Võime arutada uut juhtimisperioodi või väiksema koormusega rolli. Üle 24 tunni nädalas või teistsugust kättesaadavust vajav töö tuleb eraldi kokku leppida. Kuutasu hõlmab ettenähtud ajamahtu.',
        },
      ],
      relatedTags: ['Tootejuhtimine', 'Turule sisenemine', 'Äri üldsuund'],
    },
    {
      slug: 'business-ai-workshop',
      title: 'Fookustatud äri- ja AI-töötuba',
      shortTitle: 'Äri- ja AI-töötuba',
      kicker: 'Valmistan ette ja viin läbi töötoa ühe küsimuse kohta enne inimeste ja eelarve sidumist.',
      summary: 'Uurin enne läbi ühe ettevõtte küsimuse ja arutan valikud meeskonnaga läbi. Saate soovituse, töömaterjali ja kontrollimist vajavad eeldused. Teema võib olla AI, toote uus kasutusjuht või äriotsus.',
      price: '2 000 € + käibemaks',
      time: 'Kuni neli tundi koos · kokku kuni 12 tundi',
      eyebrow: 'Ettevalmistus, töötuba ja kirjalik kokkuvõte',
      intro: 'Uus kasutusjuht, AI-ettepanek või klientide ostuviisi muutus võib tõstatada küsimusi, mida tasub enne inimeste ja eelarve sidumist uurida. Valmistan ette töötoa ühe sellise küsimuse kohta teie ettevõttes. Lähtun jagatud materjalidest ja uurin juurde seda, mis puudu on.\n\nTöötoas arutan valikud ja nende mõjud läbi otsuse eest vastutavate inimestega. Koostame küsimusele sobiva töömaterjali ning saadan pärast kirjaliku soovituse ja järgmise sammu. Saate järeldusi kasutada ka ilma minult teostust või jätkutuge ostmata.',
      fit: [
        'Juhtkond või osakonna meeskond soovib enne otsust hinnata toote uut kasutusjuhtu, ärisuunda või AI-algatust.',
        'Teil on üks läbitöötamist vajav küsimus ja piisavalt asjakohast materjali, et saaksin valmistuda.',
        'Soovite, et otsuse eest vastutavad inimesed hindaksid koos valikuid, piiranguid ja eeldusi.',
        'Vajate praegu soovitust ja katse lähteülesannet. Valmis süsteem või täielik taustauuring nõuaks teistsugust töömahtu.',
      ],
      options: [
        {
          title: 'Olemasoleva tehnoloogia uus kasutusjuht',
          question: 'Kas selle kasutusjuhuga tasub edasi minna?',
          body: 'Võrdlen kavandatud kasutajat, olemasolevat kliendi- ja konkurendiinfot, hinnastust, kulusid ning asjakohaseid nõudeid. Lähtun meeskonna antud tehnilistest piirangutest. Töötame läbi kasutusjuhtude ja nende ärilise tasuvuse esialgse võrdluse ning koostame lähteülesande olulisemate eelduste katsetamiseks.',
        },
        {
          title: 'Tehniliste teadmiste leidmine ja kasutamine',
          question: 'Kas AI aitaks meeskonnal olemasolevat infot paremini kasutada?',
          body: 'Vaatan näidisdokumente ja ülesandeid, millega inimestel on raskusi, ning võrdlen otsingu- või AI-võimalusi, allikate usaldusväärsust, ligipääsunõudeid ja kulusid. Saate soovituse, kontrollimist vajavad eeldused ja katse lähteülesande kavandi tehnilisele meeskonnale. Teadmussüsteemi ehitamine oleks eraldi ülesanne.',
        },
        {
          title: 'AI-abiga toodete leidmine ja ostmine',
          question: 'Kuidas muudab AI seda, kuidas kliendid meie tooteid leiavad ja võrdlevad?',
          body: 'Vaatan meeskonnaga üle tooteinfo näited ja ostuteekonna. Leiame kohad, kus täpsemad faktid, selgitused või liidesed võiksid ostjat või ostuabilist aidata. Töötoas koostame tähtsuse järjekorras nimekirja info-, sisu- ja ostusammude muudatustest, mida edasi uurida.',
        },
      ],
      process: [
        {
          title: 'Enne töötuba: uurimine ja ettevalmistus',
          body: 'Saadate küsimuse ja asjakohased materjalid. Vaatan need läbi, uurin teemat ning valmistan aruteluks ette näited, valikud ja info. Lepime kokku piisavalt piiritletud küsimuse, et jõuaksime seda ettenähtud aja jooksul käsitleda.',
        },
        {
          title: 'Töötoas: otsuse läbitöötamine',
          body: 'Töötame kaasatud inimestega kuni neli tundi. Aitan võrrelda võimalusi, kasutades meeskonna tehnilisi ja ärilisi teadmisi, ning panen kirja kontrollimist vajavad eeldused. Koostame koos valikute võrdluse, klienditeekonna, lähteülesande kavandi või muu sobiva materjali.',
        },
        {
          title: 'Pärast töötuba: soovitus ja järgmine samm',
          body: 'Kolme tööpäeva jooksul panen kirja järeldused, soovituse, kontrollimist vajavad küsimused ja järgmise sammu jaoks vajalikud inimesed. Ettevalmistus, töötuba ja kokkuvõte võtavad kokku kuni 12 tundi, tavaliselt ühe nädala jooksul.',
        },
      ],
      deliverables: [
        'Ettevalmistatud töötuba teie ettevõtte küsimuse ja materjalide põhjal.',
        'Asjakohaste võimaluste võrdlus koos piirangute ja oluliste teadmata asjaoludega.',
        'Küsimusele sobiv töömaterjal, näiteks esialgne tasuvuse võrdlus, klienditeekond või katse lähteülesande kavand.',
        'Kirjalik soovitus ja järgmine samm koos kontrollimist vajavate eelduste ning kaasatavate inimestega.',
        'Kirjalik kokkuvõte kolme tööpäeva jooksul, ilma kohustuseta järgmist teenust osta.',
      ],
      terms: [
        '2 000 € + käibemaks, tasumine enne töötuba.',
        'Ettevalmistus, kuni neli tundi koos ja kirjalik kokkuvõte. Kokku kuni 12 tundi, tavaliselt ühe nädala jooksul.',
        'Lepime kokku ühe küsimuse. Ettevõte jagab asjakohast materjali ja hindamiseks vajalikke tehnilisi piiranguid.',
        'Hind hõlmab uurimist, töömaterjali ja soovitust. Valmis demo, teostus või täielik turu- või tehniline taustauuring nõuaks eraldi töömahtu.',
        'Kirjalik kokkuvõte valmib kolme tööpäeva jooksul. Jätkukoostöö ei ole kohustuslik.',
        'Hilisem erialane teostus, tööriistad või muu töö lepitakse kokku eraldi. Konfidentsiaalsuse ja materjalide kasutamise täpsustame enne alustamist.',
      ],
      faqs: [
        {
          question: 'Kas küsimus peab olema AI kohta?',
          answer: 'Ei. Võin valmistada töötoa ette uue kasutusjuhu, ärimudeli või tooteotsuse kohta. Vajaduse korral kasutan AI-d uurimise ja ettevalmistuse toetamiseks, kontrollides allikaid ja väljundit.',
        },
        {
          question: 'Kas saame hinnata juba olemasolevat ettepanekut?',
          answer: 'Jah. Jagage ettepanekut, selle põhjendust, asjakohast infot ja piiranguid. Lähtun meeskonna olemasolevatest teadmistest ja valmistan töötoa ette otsuse järgi, mida peate tegema.',
        },
        {
          question: 'Kas töötoa lõpuks valmib töötav AI-demo?',
          answer: 'Ei. Valmistan töötoa ette, viin selle läbi ja saadan kirjaliku kokkuvõtte koos soovituse ning vajaduse korral katse lähteülesande kavandiga. Demo ehitamine või töövoo teostamine tuleb eraldi kokku leppida.',
        },
        {
          question: 'Mida peaksime enne töötuba saatma?',
          answer: 'Saatke küsimus ja selle jaoks olulised materjalid. Need võivad olla kliendi- ja konkurendiinfo, tooteettepanek, tehniliste dokumentide näited või tooteinfo ja ostusammud. Valikute hindamiseks vajan ka teie meeskonna tehnilisi piiranguid.',
        },
        {
          question: 'Kas saate tagada, et AI-tööriistad meie tooteid soovitavad?',
          answer: 'Ei. Saan koos meeskonnaga hinnata tooteinfot, selgitusi ja ostusamme ning leida parandusi, mida katsetada. Soovitused ja nähtavus välistes keelemudelites ei ole meie kontrolli all.',
        },
        {
          question: 'Mille poolest erineb see koostööpartneritega töötoast?',
          answer: 'See töötuba maksab 2 000 eurot + käibemaks ja keskendub ühe ettevõtte küsimusele. Hinnas on ettevalmistus, kindel ajamaht ja kirjalik kokkuvõte. Koostööpartneritega töötoad, sealhulgas Matis Metsalaga, lähtuvad meeskonna või osalejate grupi jaoks eraldi kokkulepitud kavast.',
        },
      ],
      relatedTags: ['Rakenduslik AI', 'Teadmiste leidmine', 'Ärilise põhjendatuse hindamine'],
    },
    {
      slug: 'collaborative-workshops',
      title: 'Töötoad koostööpartneritega',
      shortTitle: 'Töötoad koostööpartneritega',
      kicker: 'Viin koostööpartneritega läbi töötubasid AI-abiga ostmise mõjust teie ettevõttele.',
      summary: 'Töötoad koos koostööpartneritega, sealhulgas Matis Metsalaga, ettevõtetele ja osalejate gruppidele, kes uurivad AI-abiga leitavust, müüki ja hankeid. Praegused kontseptsioonid käsitlevad hankimist juhtkonnale, tooteinfot, agentide õigusi ja ekspordi leitavust. Kasutame ettevõtete näiteid info kontrollimiseks, kulude ja riskide hindamiseks ning järgmiste tegevuste kavandamiseks.',
      price: 'Tasu kokkuleppel vastavalt programmile',
      time: 'Kava ja formaat lepime kokku',
      eyebrow: 'Töötoad meeskondadele ja gruppidele',
      intro: 'Kui kliendid kasutavad leidmiseks, võrdlemiseks ja ostmiseks AI-d, tuleb meeskonnal mõista, millist infot need tööriistad kasutavad ja kuidas ostuprotsess võib muutuda. Viin koostööpartneritega läbi töötubasid, kus uurime neid küsimusi osalejate ettevõtete näitel. Vaatame, kui arusaadav on pakkumine, kui usaldusväärne on toote- või teenuseinfo ja milliseid muudatusi tasub teha.\n\nMatis Metsalaga tehtavates töötubades lähtun oma toote- ja äriarenduse, turunduse ning rakendusliku AI kogemusest. Siia kuuluvad ka tähenduspõhine otsing ja kaubandus, kus tarkvaraagendid aitavad osta. Matis on töötanud turunduses alates 1996. aastast ning tal on pikaajaline kogemus tootjate ja jaemüüjatega. Tema panus on ostukäitumise, müügi ja kulutõhusa turustamise tundmine.',
      fit: [
        'Ettevõtete juhid ja müügi- või turundusmeeskonnad tahavad mõista AI-abiga ostmise mõju olemasolevale toote- või teenusepakkumisele.',
        'Tootjad, jaemüüjad ja teenusepakkujad soovivad koos arutada tooteandmeid, leitavust ning müügi- või hankevõimalusi.',
        'Meeskond või osalejate grupp saab kaasa tuua ettevõtete näiteid ja soovib kokku leppida konkreetsed järgmised tegevused.',
        'Otsite grupile sobivat õppevormi. Eraldi äri- ja AI-töötuba keskendub ühe ettevõtte ühele küsimusele.',
      ],
      options: [
        {
          title: 'Uued ostuviisid ja ettevõtte info',
          question: 'Mida peab ostuabiline meie pakkumise kohta mõistma?',
          body: 'Uurime B2B- ja eratarbijate ostukäitumise muutusi, ostuabiliste ja agentide toimimist ning neile vajalikku toote- ja teenuseinfot. Osalejad otsivad ettevõtte infos puudusi ja ebaselgusi ning vaatavad, kuidas teha andmed tarkvarale loetavaks, sealhulgas vestlusroboti vastuste ja tootesoovituste jaoks.',
        },
        {
          title: 'Leitavus ja info täpsus',
          question: 'Kas ostjad leiavad meie pakkumise ja kas selle kohta antakse õiget infot?',
          body: 'Selgitame SEO, GEO ja AEO mõisteid otsingunähtavuse ning AI-vastuste kontrollimise kaudu. Koolitajad näitavad kontrolle valitud näidetel. Osalejad rakendavad samu juhiseid oma pakkumisele ja leiavad veebilehel ning alusandmetes vajalikud muudatused.',
        },
        {
          title: 'Agendid müügis ja hangetes',
          question: 'Millal piisab olemasolevast tööriistast ja millal tasub uurida erilahendust?',
          body: 'Vaatame toodete tellimist, teenuste hinnapäringuid ja broneerimist ning võrdleme olemasolevate tööriistade ja erilahenduste nõudeid. Käsitleme valesid soovitusi, vananenud infot, andmelekkeid ja soovimatuid agenditoiminguid. Seejärel arutame õigusi ning samme, mida inimene peaks kontrollima või kinnitama.',
        },
        {
          title: 'Kulud ja järgmised tegevused',
          question: 'Millest alustada, kes vastutab ja milline võiks olla kulu?',
          body: 'Näidisarvutused hõlmavad andmete korrastamist, tööriistu ja arendust, jooksvat kasutust ja hooldust ning töötajate ajakulu. Rakendame neid valitud osalejate juhtumitele. Osalejad panevad kirja kolm järgmist tegevust, igaühel vastutaja, tähtaeg ja eeldatav maksumus.',
        },
      ],
      process: [
        {
          title: 'Sihtrühma kokkuleppimine ja näidete kogumine',
          body: 'Arutan korraldajaga osalejate ettevõtteid ja küsimusi, et saaksime valida sobivad näited ette. „Kellelt ostab masin?” formaadis käsitleme töötoa jooksul kolme kuni nelja osaleja juhtumit.',
        },
        {
          title: 'Ostuviiside ja infovajaduse uurimine',
          body: 'Selle kavanäite esimeses 45-minutilises osas käsitleme uusi ostuviise ja nende jaoks vajalikke ettevõtte andmeid. Järgmises 45-minutilises osas selgitame leitavust ning näitame kontrolle, mida osalejad rakendavad oma pakkumisele.',
        },
        {
          title: 'Tööriistade, kontrollide ja kulude võrdlemine',
          body: 'Pärast 20-minutilist pausi käsitleme 45 minuti jooksul agente müügis ja hangetes, riske, õigusi ning inimese kinnitusi. Võrdleme näidisarvutustega olemasolevaid tööriistu ja erilahendusi, arvestades ettevalmistust, jooksvaid kulusid ja töötajate aega.',
        },
        {
          title: 'Osalejate juhtumite läbitöötamine',
          body: 'Viimases 45-minutilises osas hindame valitud ärijuhtumite põhjal võimalikke muudatusi, riske ja kulusid. Osalejad panevad kirja kolm järgmist tegevust koos vastutaja, tähtaja ja eeldatava kuluga. Arutame ka korduvaid küsimusi ja takistusi.',
        },
      ],
      deliverables: [
        'Arusaam sellest, kuidas uued ostuviisid mõjutavad ettevõtte pakkumist ja äriprotsesse.',
        'Juhendatud kontrollid osalejate pakkumiste leitavuse ja nende kohta antava info täpsuse hindamiseks.',
        'Nimekiri toote- või teenuseandmetest, mida on vaja parandada või masinloetavaks teha.',
        'Eristus töö vahel, mida ettevõte saab teha ise ja milleks vajab veebipartnerit või arendajat.',
        'Esialgne hinnang agentide sobivatele kasutusviisidele, riskidele, kontrollidele ja kuludele, sealhulgas töötajate ajale.',
        'Kavanäite puhul osaleja koostatud kolme järgmise tegevuse plaan koos vastutajate, tähtaegade ja eeldatavate kuludega.',
      ],
      terms: [
        'Lepime programmi jaoks kokku sihtrühma, koostööpartnerid, kava, formaadi, tasu ja töökorralduse. See on eraldi 2 000-eurosest fookustatud äri- ja AI-töötoast.',
        'Kavanäites on neli 45-minutilist osa ja 20-minutiline paus ning kolm kuni neli eelinfo alusel valitud osaleja juhtumit.',
        'Programm hõlmab näiteid, juhendatud harjutusi ja tegevuste kavandamist. Agendi ehitamine, osalejate veebilehtede muutmine või teostuse lõpetamine vajaks eraldi tööd.',
        'Ühistele töötubadele teen eraldi pakkumise. Võimalikud töötoajärgsed materjalid ja tähtajad lepime kokku konkreetse koostöö jaoks; standardset jätkupaketti ei ole.',
      ],
      faqs: [
        {
          question: 'Kes on Matis Metsala ja milline on tema panus?',
          answer: 'Matis on ettevõtja, müügi- ja turundusjuht, nõustaja ning koolitaja, kes on töötanud tootjate ja jaemüüjatega. Tema kogemusse kuuluvad Delfi käivitamismeeskond, Deal24 müük ja turundus, Httpool Balticsi Eesti maajuhi ning Adformi Baltikumi müügidirektori töö. Meie ühistes töötubades keskendub ta kliendivajadustele ning kulutõhusatele müügi- ja turustuskanalitele.',
        },
        {
          question: 'Kas kõik töötoad toimuvad Matis Metsalaga?',
          answer: 'Ei. Lepin iga sihtrühma ja kava jaoks kokku koostööpartnerid ning nende osaluse. Siin kirjeldatud ühine formaat ühendab minu toote-, äri- ja rakendusliku AI kogemuse Matise müügi-, turundus- ja turustamiskogemusega.',
        },
        {
          question: 'Kas osalejad töötavad oma ettevõtete näidetega?',
          answer: 'Jah. Kavanäite järgi näitavad koolitajad info- ja leitavuskontrolle ning osalejad rakendavad juhiseid oma pakkumisele. Valime eelinfo põhjal kolm kuni neli juhtumit ühiseks aruteluks, et neid põhjalikumalt käsitleda. Iga ettevõtte täielikuks eraldi ülevaatuseks aega ei jätku.',
        },
        {
          question: 'Kas teema on oluline ainult e-poodidele?',
          answer: 'Ei. Käsitleme tootjaid, jaemüüjaid ja teenusepakkujaid, B2B- ja eratarbijate ostmist, toodete tellimist ning teenuste hinnapäringuid ja broneerimist. Uurime, millist infot kliendid või nende ostuabilised vajavad ja milliseid toiminguid nad peaksid saama teha.',
        },
        {
          question: 'Kas töötoa jooksul viiakse muudatused ellu?',
          answer: 'Teostus on eraldi töö. Töötoa jooksul teevad osalejad juhendatud kontrolle, hindavad riske ja kulusid ning otsustavad järgmised tegevused. Aitame eristada ise tehtavat tööd veebipartneri või arendaja ülesannetest.',
        },
        {
          question: 'Kuidas lepime kokku töötoa ja hinna?',
          answer: 'Kirjeldage 25-minutilisel vestlusel sihtrühma, ärilisi küsimusi ja soovitud formaati. Saan seejärel pakkuda sobiva programmi ning kinnitada koostööpartnerid ja töökorralduse. Hind kujuneb selle programmi järgi, eraldi ühe küsimuse töötoast.',
        },
      ],
      relatedTags: ['Agentkaubandus', 'Müük ja hanked', 'Praktiline meeskonnaõpe'],
    },
  ],
}

export function getService(locale: Locale, slug: string): Service | undefined {
  return servicesByLocale[locale].find((service) => service.slug === slug)
}
