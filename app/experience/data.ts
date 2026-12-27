import { BICON_ANNOUNCEMENT, BICON_POST, hackathonSubmissions, LABLAB_PROFILE, RECOMMENDATIONS, STANFORD_2025, STANFORD_2026 } from "../evidence/repository";

export type Evidence = { title: string; description: string; href?: string; image?: string; label?: string; linkLabel?: string };
export type Story = {
  slug: string; kind: string; title: string; organisation: string; period: string;
  location?: string; headline: string; summary: string; context: string; challenge: string;
  contribution: string[]; approach: string[]; outcome: string[];
  approachStages?: { title: string; items: string[] }[]; learning?: string[]; followUp?: { title: string; paragraphs: string[]; links: { label: string; href: string }[] };
  stack: string[]; evidence: Evidence[]; caveat?: string; figure?: { src: string; alt: string; caption: string }; story?: string; bullets?: string[];
};

export const stories: Story[] = [
  {
    slug: "techloset",
    kind: "Software development · AI delivery",
    title: "Agentic AI Developer",
    organisation: "Techloset",
    period: "Nov 2026 – Present",
    location: "Faisalabad, Pakistan",
    headline: "Translate client business requirements into AI-powered software solutions.",
    summary: "I joined Techloset, a software development company in Faisalabad, as an Agentic AI Developer. I work from the client's business problem first, then translate it into technical requirements and solutions. Alongside the engineering team, I work on LLM-integrated workflows from solution development through delivery.",
    context: "The work begins with the client's business challenge and the technical requirements needed to turn it into a software solution.",
    challenge: "The challenge is translating business needs into a practical AI-enabled delivery workflow while working with engineering teams from solution development through implementation.",
    contribution: [
      "Analyse client challenges and turn business needs into technical requirements.",
      "Work with engineering teams on LLM-integrated workflows, from solution development through delivery.",
      "Explore AI-driven workflows and LLM integrations as part of building solutions for clients."
    ],
    approach: [
      "Start from the business problem rather than the technology stack.",
      "Map the client problem into technical requirements and solution flow.",
      "Collaborate with engineering teams on LLM-integrated delivery work."
    ],
    outcome: [
      "Working from client requirements to AI-powered software delivery.",
      "Supporting LLM-integrated workflows as part of client solution development."
    ],
    stack: ["AI workflows", "LLM integrations", "Python", "FastAPI"],
    evidence: [
      {
        title: "Redacted employment offer",
        description: "The offer letter confirms a full-time Agentic AI Developer offer at TechloSet Solutions, effective 13 November 2026. Salary, office address, and signatures are redacted. This is evidence of the offer and stated role, not an employment contract or independent proof of ongoing work.",
        image: "/evidence/techloset-offer-letter-redacted.png",
        label: "Offer letter"
      },
      {
        title: "Redacted payslip, November 2026",
        description: "My November 2026 payslip from Techloset. It shows my name, department and the pay period, which supports that I started work after the offer. Payroll lists my designation as Associate Software Engineer; the offer letter names the role Agentic AI Developer. Pay, attendance, bank details, employee ID and the signature are hidden.",
        image: "/evidence/techloset-payslip-redacted.png",
        label: "Payslip"
      }
    ],
    story: "I joined Techloset, a software development company in Faisalabad, as an Agentic AI Developer. I work from the client's business problem first, then translate it into technical requirements and solutions. Alongside the engineering team, I work on LLM-integrated workflows from solution development through delivery.",
    bullets: [
      "Analyse client challenges and turn business needs into technical requirements.",
      "Work with engineering teams on LLM-integrated workflows, from solution development through delivery.",
      "Explore AI-driven workflows and LLM integrations as part of building solutions for clients."
    ]
  },
  {
    slug: "muster-broker-copilot",
    kind: "Product development · Product discovery · Workflow design · Conversational automation",
    title: "Product Engineer",
    organisation: "MUSTER",
    period: "Jan 2026 – Oct 2026",
    location: "Doha, Qatar",
    headline: "Defined and prototyped an AI-powered lead-qualification workflow for real-estate brokers.",
    summary: "At MUSTER I worked on an early-stage product concept for real-estate lead management. I mapped how brokers qualify enquiries, translated the workflow into browser and Telegram demonstrations, and prepared a short client-facing walkthrough. Alongside the prototype work, I researched prospects across Qatar, Pakistan, and selected GCC markets and drafted initial ideal-customer-profile criteria.",
    context: "Real-estate brokers need a clear lead-qualification workflow before follow-up and viewing coordination can happen.",
    challenge: "The work needed to move beyond a generic chatbot concept and turn real-estate enquiry handling into a product workflow that could be demoed and tested.",
    contribution: [
      "Mapped real-estate workflows (lead qualification, follow-ups, property-viewing coordination) and turned user needs into product functionality.",
      "Designed conversational and browser-based prototypes for qualifying property enquiries, including questions about budget, bedroom requirements, move-in timing, and rent-versus-buy intent.",
      "Demonstrated the concept through a Telegram workflow using n8n and prepared a browser-based product walkthrough for prospective contacts.",
      "Researched and mapped prospects across Qatar, Pakistan, and selected GCC markets, and drafted ideal-customer-profile criteria to prioritise them."
    ],
    approach: [
      "Start with the broker workflow and identify the information needed to qualify an enquiry.",
      "Translate those requirements into a conversational flow and browser-based demonstration.",
      "Use the Telegram automation, walkthrough, prospect conversations, and market research to present and refine the early product concept."
    ],
    outcome: [
      "Defined and prototyped an AI-powered lead-qualification workflow for real-estate brokers.",
      "Prepared browser and Telegram demonstrations, a client-facing walkthrough, and market-research materials to support product discussions with prospective contacts."
    ],
    stack: ["Product development", "Product discovery", "Workflow design", "Conversational automation"],
    evidence: [
      {
        title: "Prospect conversation and demo request",
        description: "A redacted WhatsApp exchange recording a prospective contact's request to see the demonstration. It provides context for the product discussion and shows how I connected a prospect's interest to a tangible workflow demo; it is evidence of interest in a demonstration, not a customer, pilot, or validation of commercial demand.",
        image: "/evidence/brokercopilot/whatsapp-prospect-demo.jpg",
        label: "Prospect interest"
      },
      {
        title: "Market research workbook snapshots",
        description: "Snapshots of the structured market and prospect research used to explore target segments across the selected geographies. They show the discovery work behind deciding whom to approach and what workflow to investigate, rather than treating AI as a solution in search of a problem. Overlapping workbook versions are not counted as unique prospects.",
        image: "/evidence/brokercopilot/market-research-snapshots.png",
        label: "Product discovery"
      },
      {
        title: "Broker Copilot browser demonstration",
        description: "A screenshot of the browser-based qualification interface, showing a simulated property conversation about budget, move-in timing, and rent-or-buy intent. It makes the product concept inspectable and shows how I translated workflow requirements into a testable software experience; the screenshot represents a demonstration, not a production deployment.",
        image: "/evidence/brokercopilot/web-qualification-demo.png",
        label: "Browser demonstration"
      },
      {
        title: "Telegram qualification conversation",
        description: "A screenshot of the demonstrated bot asking for a rental budget and bedroom requirements, responding to the prospect's inputs, and showing n8n as the automation layer. It is a concrete trace of how the qualification concept was expressed as a conversational workflow, beyond a written product idea.",
        image: "/evidence/brokercopilot/telegram-qualification-flow.jpg",
        label: "Demonstrated workflow"
      },
      {
        title: "Recorded outreach status snapshots",
        description: "Snapshots of status labels recorded in the prospecting workbooks. They show how I kept track of the discovery and outreach process; the labels do not independently verify message delivery, replies, conversions, or customer adoption.",
        image: "/evidence/brokercopilot/outreach-status-snapshots.png",
        label: "Outreach tracking"
      },
      {
        title: "Niche, roadmap, and competitor discussion",
        description: "A redacted conversation documenting discussion of the product niche, roadmap, and competitor context. It shows the product reasoning around the prototype: connecting the workflow to a market context and exploring what should be built next, without treating discussion as proof of a commercial commitment.",
        image: "/evidence/brokercopilot/whatsapp-market-roadmap.jpg",
        label: "Product discussion"
      },
      {
        title: "Live browser demonstration",
        description: "Try the browser demonstration of the qualification flow. It is a prototype, not a production application.",
        href: "https://brokercopilot-ai-dem-fnqn.bolt.host/",
        label: "Product demonstration",
        linkLabel: "Open live demonstration"
      },
      {
        title: "Client-facing product walkthrough",
        description: "A short walkthrough prepared to explain the Broker Copilot workflow to prospective contacts. It shows how I communicated the product concept as a coherent user journey, complementing the browser and Telegram demonstrations. A walkthrough demonstrates the concept; it does not establish deployment or adoption.",
        href: "https://youtube.com/shorts/lHWRA9EHLfQ?feature=share",
        label: "Walkthrough video",
        linkLabel: "Watch walkthrough"
      }
    ],
    caveat: "The screenshots, live demo, and walkthrough document product discovery and prototype demonstrations. Prospect conversations and workbook status labels are not evidence of paying customers, a completed pilot, production deployment, conversion, revenue, measurable business impact, or product-market fit.",
    story: "At MUSTER, I worked on an early-stage product concept for real-estate lead management. I started with the broker workflow: what information is needed to qualify an enquiry, how follow-up should work, and how a viewing might be arranged. I translated that into a conversational flow covering rental budget, bedroom requirements, move-in timing, and rent-versus-buy intent. I prepared a browser-based interface and a Telegram demonstration using n8n, then created a short walkthrough to make the concept easy to inspect and discuss. In parallel, I mapped prospects across Qatar, Pakistan, and selected GCC markets, drafted initial ideal-customer-profile criteria, and tracked outreach. The evidence below shows those actual discovery materials and demonstrations: the workflow and interface I prepared, how I presented the concept, and the market and prospect context around it. This was early product exploration and prototyping, not a claim of production deployment or commercial traction.",
    bullets: [
      "Mapped real-estate workflows (lead qualification, follow-ups, property-viewing coordination) and turned user needs into product functionality.",
      "Designed conversational and browser-based prototypes for automated lead qualification.",
      "Prepared a Telegram workflow and client-facing walkthrough to demonstrate the product concept.",
      "Researched and mapped prospects across Qatar, Pakistan, and selected GCC markets, and drafted ideal-customer-profile criteria to prioritise them."
    ]
  },
  {
    slug: "lablab-engineering",
    kind: "Collaborative projects · Hackathons",
    title: "Applied AI Developer",
    organisation: "lablab.ai",
    period: "Aug 2024 – Aug 2026",
    location: "Stockholm, Sweden",
    headline: "Built AI prototypes with hackathon teams: 17 events attended and 12 submissions on the public record.",
    summary: "On lablab.ai I built AI prototypes in time-boxed hackathon teams. The work centered on retrieval-augmented generation (document retrieval, embeddings, semantic search) and multi-step agent workflows with task decomposition, structured outputs, and tool integration, each delivered as a working demo.",
    context: "Hackathon teams operate under short delivery windows and need working prototypes to demonstrate value quickly.",
    challenge: "The challenge was to align AI capability with a working application prototype while staying within the constraints of the project timeline.",
    contribution: [
      "Implemented retrieval-augmented generation workflows using document retrieval, embeddings, and semantic search.",
      "Integrated LLM capabilities into application prototypes built with Python, FastAPI, and REST APIs.",
      "Built multi-step agent workflows with task decomposition, structured outputs, and tool integration.",
      "Delivered working demonstrations in time-constrained team projects."
    ],
    approach: [
      "Use retrieval, embeddings, and semantic search to ground the prototype.",
      "Turn model capability into a working application flow.",
      "Ship a demonstrable result under the hackathon deadline."
    ],
    outcome: [
      "Built and demonstrated AI prototypes under hackathon deadlines.",
      "12 team submissions and 10 completion certificates, all at participant level."
    ],
    stack: ["Python", "FastAPI", "RAG", "Semantic search", "Agent workflows"],
    evidence: [
      { title: "Public hackathon record", description: "Events attended, submissions and certificates.", href: LABLAB_PROFILE, label: "Profile", linkLabel: "Open profile" },
      ...hackathonSubmissions.map((item) => ({ title: item.title, description: `Team submission. ${item.event}.`, href: item.href, label: "Submission", linkLabel: "Open submission" }))
    ],
    caveat: "These were team entries. The public pages show what was submitted, not who built each part, and I do not claim an award for them.",
    story: "On lablab.ai I built AI prototypes in time-boxed hackathon teams. The work centered on retrieval-augmented generation (document retrieval, embeddings, semantic search) and multi-step agent workflows with task decomposition, structured outputs, and tool integration, each delivered as a working demo.",
    bullets: [
      "Implemented retrieval-augmented generation workflows using document retrieval, embeddings, and semantic search.",
      "Integrated LLM capabilities into application prototypes built with Python, FastAPI, and REST APIs.",
      "Built multi-step agent workflows with task decomposition, structured outputs, and tool integration.",
      "Delivered working demonstrations in time-constrained team projects."
    ]
  },
  {
    slug: "stanford-code-in-place",
    kind: "Teaching · Volunteer",
    title: "Section Leader",
    organisation: "Stanford Code in Place",
    period: "2025 and 2026",
    location: "California, United States",
    headline: "Taught introductory Python to a live class in two consecutive years.",
    summary: "As a Code in Place Section Leader I ran weekly live Python sessions for a beginner cohort. I guided learners through exercises, helped them debug and reason through problems, and gave feedback on their assignments.",
    context: "Introductory learners need practical support and feedback to build confidence while learning core programming concepts.",
    challenge: "The challenge was helping learners reason through exercises and debugging in a live online setting without overwhelming them.",
    contribution: [
      "Guided learners through programming exercises, debugging, and problem-solving.",
      "Explained programming concepts and gave feedback on assignments."
    ],
    approach: [
      "Break down the problem into smaller, understandable steps.",
      "Guide learners through debugging and reasoning rather than only giving the answer.",
      "Give feedback that helps them improve their understanding."
    ],
    outcome: [
      "Completed the Section Leader programme in both 2025 and 2026.",
      "Ran all six scheduled sessions in 2025, from first steps to lists and dictionaries."
    ],
    stack: ["Python", "Teaching", "Debugging"],
    evidence: [
      { title: "Stanford credential, 2026", description: "Section Leader record of completion, issued 15 June 2026. The link opens Stanford's own verification page.", image: "/proof/cip-2026.webp", href: STANFORD_2026, label: "Publicly verifiable", linkLabel: "Verify on Stanford's site" },
      { title: "Stanford credential, 2025", description: "Section Leader record of completion, issued 30 June 2025.", image: "/proof/cip-2025.webp", href: STANFORD_2025, label: "Publicly verifiable", linkLabel: "Verify on Stanford's site" },
      { title: "Learner feedback", description: "Recommendations written by two people from the 2025 course. Names are hidden.", image: "/proof/cip-feedback.webp", href: "https://www.linkedin.com/feed/update/urn:li:activity:7335302599950196736/", label: "Feedback", linkLabel: "Open original post" },
      { title: "Recommendation from Roua Lazrag, 2026", description: "“He has this great ability to make coding feel less intimidating, creating an environment where no question felt too small.”", href: RECOMMENDATIONS, label: "LinkedIn recommendation", linkLabel: "Read it on LinkedIn" }
    ],
    story: "As a Code in Place Section Leader I ran weekly live Python sessions for a beginner cohort. I guided learners through exercises, helped them debug and reason through problems, and gave feedback on their assignments.",
    bullets: [
      "Guided learners through programming exercises, debugging, and problem-solving.",
      "Explained programming concepts and gave feedback on assignments."
    ]
  },
  {
    slug: "1337-ventures-backend",
    kind: "Project-based experience · Backend development",
    title: "Backend Developer",
    organisation: "1337 Ventures",
    period: "Jun 2025 – Sep 2025",
    location: "Kuala Lumpur, Malaysia",
    headline: "Contributed backend components to an AI automation SaaS MVP during a six-week accelerator sprint.",
    summary: "During a six-week accelerator development sprint at 1337 Ventures, I contributed to the backend of an AI automation SaaS MVP. My part was assigned backend functionality in Python and FastAPI for the AI automation features, plus application workflows for document ingestion and structured-output generation. I worked with the startup team through product development and iteration. This was a project-based engineering contribution.",
    context: "A time-boxed accelerator sprint requires rapid backend contributions that support a product workflow without waiting for a fully settled product specification.",
    challenge: "The challenge was contributing meaningful backend functionality in a short sprint while product needs were still evolving.",
    contribution: [
      "Implemented backend functionality in Python and FastAPI for the MVP's AI automation features.",
      "Contributed to application workflows for document ingestion and structured-output generation.",
      "Worked with the startup team through product development and iteration.",
      "Project-based engineering contribution."
    ],
    approach: [
      "Translate product requirements into backend functionality.",
      "Build data and document workflows required by the MVP.",
      "Support product iteration through a six-week sprint."
    ],
    outcome: [
      "Contributed backend functionality to the MVP during the sprint.",
      "Worked as a project-based contributor through product development and iteration."
    ],
    stack: ["Python", "FastAPI", "AI automation", "Document workflows"],
    evidence: [{ title: "LinkedIn experience entry", description: "This role rests on my own account. I have not published a reference or work sample.", href: "https://www.linkedin.com/in/faraz369", label: "Self-reported", linkLabel: "Open LinkedIn profile" }],
    story: "During a six-week accelerator development sprint at 1337 Ventures, I contributed to the backend of an AI automation SaaS MVP. My part was assigned backend functionality in Python and FastAPI for the AI automation features, plus application workflows for document ingestion and structured-output generation. I worked with the startup team through product development and iteration. This was a project-based engineering contribution.",
    bullets: [
      "Implemented backend functionality in Python and FastAPI for the MVP's AI automation features.",
      "Contributed to application workflows for document ingestion and structured-output generation.",
      "Worked with the startup team through product development and iteration.",
      "Project-based engineering contribution."
    ]
  },
  {
    slug: "nic-data-engineering",
    kind: "Internship · Data engineering",
    title: "AI and Data Intern",
    organisation: "National Incubation Center Faisalabad",
    period: "May 2024 – Jul 2024",
    headline: "A three-month internship automating startup reporting with Python.",
    summary: "During a three-month internship at NIC Faisalabad, I worked on reporting for a portfolio of 30+ startups that relied on manual spreadsheets. I built Python ETL workflows for recurring cohort, retention and funding reports, added data-quality checks, and used Jupyter and Papermill so each report could be reproduced. By my own estimate, this reduced manual analyst time by about 60%, or about 12 hours a week.",
    context: "Portfolio reporting depended on manual spreadsheet work across a large set of companies and recurring reporting needs.",
    challenge: "The challenge was turning repeated portfolio reporting into a reliable ETL and reporting workflow without sacrificing data quality.",
    contribution: [
      "Built ETL workflows in Python, Pandas, SQLAlchemy, and PostgreSQL to process portfolio performance data.",
      "Automated recurring cohort, retention, and funding reports.",
      "Added data-quality checks to keep reporting outputs consistent and reliable.",
      "Used Jupyter and Papermill to make reports reproducible."
    ],
    approach: [
      "Process portfolio performance data into a consistent ETL flow.",
      "Automate recurring reporting rather than rely on manual spreadsheet work.",
      "Use data-quality checks to keep outputs reliable."
    ],
    outcome: [
      "Automated KPI reporting for a portfolio of 30+ startups.",
      "My own estimate: about 60% less manual analyst time, or about 12 hours a week. I have no published record of the measurement."
    ],
    stack: ["Python", "Pandas", "SQLAlchemy", "PostgreSQL", "ETL", "Data validation"],
    evidence: [{ title: "Internship certificate", description: "Confirms a three-month internship from 1 May to 30 July 2024. It does not describe the work or its results.", image: "/proof/nic.webp", label: "Supported by document" }, { title: "PortfolioPulse, a related project", description: "An independently built backend project demonstrating multi-tenant reporting concepts, organisation-scoped records, CSV ingestion, validation, review workflows and PostgreSQL-backed persistence.", href: "https://github.com/faraz-369/portfolio-pulse", label: "GitHub repository" }],
    story: "During a three-month internship at NIC Faisalabad, I worked on reporting for a portfolio of 30+ startups that relied on manual spreadsheets. I built Python ETL workflows for recurring cohort, retention and funding reports, added data-quality checks, and used Jupyter and Papermill so each report could be reproduced. By my own estimate, this reduced manual analyst time by about 60%, or about 12 hours a week.",
    bullets: [
      "Built ETL workflows in Python, Pandas, SQLAlchemy, and PostgreSQL to process portfolio performance data.",
      "Automated recurring cohort, retention, and funding reports.",
      "Added data-quality checks to keep reporting outputs consistent and reliable.",
      "Used Jupyter and Papermill to make reports reproducible."
    ]
  }
];

export const recognitions: Story[] = [
  {
    slug: "ibm-granite-hackathon", kind: "Team hackathon", title: "AdvancedLeads AI", organisation: "Team PolyEns · Generative AI Hackathon with IBM Granite", period: "Feb 2025",
    headline: "Two AI agents argue for and against a sales lead, so a person can see the reasoning before acting on it.",
    summary: "Our four-person team built and submitted a working lead-assessment prototype during a 48-hour online lablab.ai event built around IBM Granite models.",
    context: "The brief was to use IBM Granite models to make business operations more efficient. The event page records 267 teams and 88 submitted projects. Entries were judged on use of the technology, presentation, business value and originality.",
    challenge: "A single model that scores a sales lead gives a number that is hard to question. We had one weekend to build something that showed both sides of the case.",
    contribution: ["Took part as one of four members of Team PolyEns.", "The public code history does not show my individual share, so I describe the build as team work."],
    approach: ["A prediction model filters leads using past sales data.", "A scraper gathers current information about the company.", "Two Granite agents argue for and against pursuing it.", "A judge agent answers approve, reject or proceed with caution, and gives its reasons."],
    outcome: ["Submitted a FastAPI and Next.js prototype with public code, slides and a video.", "Received a completion certificate from lablab.ai.", "The experience is relevant to my work now: splitting a decision between agents, and making the result explainable to the person who has to act on it."],
    figure: { src: "/proof/advancedleads.webp", alt: "One agent argues for the lead, one argues against, and a judge agent gives the verdict", caption: "Concept illustration made for this page, not a screenshot of the prototype." },
    stack: ["IBM Granite", "FastAPI", "Next.js", "Multi-agent design"],
    evidence: [
      { title: "Completion certificate", description: "Issued by lablab.ai for the event held 21 to 23 February 2025.", image: "/proof/granite.webp", href: "https://lablab.build/u/@Faraz_Mubeen/ai-hackathons/generative-ai-hackathon-with-ibm-granite/certificate", label: "Publicly verifiable", linkLabel: "Open certificate page" },
      { title: "Team submission", description: "The public project page, listing all four members of Team PolyEns.", href: "https://lablab.build/ai-hackathons/generative-ai-hackathon-with-ibm-granite/polyens/advancedleadsgeneration-ai", label: "Publicly verifiable", linkLabel: "Open submission" },
      { title: "Source code", description: "The team repository, with the architecture described in its README.", href: "https://github.com/GhaouiYoussef/Lablab.ai-LeadGenerationExpert", label: "Publicly verifiable", linkLabel: "Open repository" },
      { title: "Event record", description: "Archived event page with the number of teams and submitted projects.", href: "https://web.archive.org/web/20250616135834/https://lablab.ai/event/generative-ai-hackathon-with-ibm-granite", label: "Publicly verifiable", linkLabel: "Open archived page" }
    ]
  },
  {
    slug: "calico-spring-2025", kind: "Team contest", title: "CALICO Spring 2025", organisation: "Team Hawkeye · UC Berkeley student-run contest", period: "Apr 2025",
    headline: "96th place in an international programming contest.",
    summary: "Team Hawkeye placed 96th on the final scoreboard, solving nine scored problem parts in Python.",
    context: "CALICO is a timed programming contest run by students at UC Berkeley, with problems that become steadily harder.",
    challenge: "Three of us had to divide the problems, test quickly and recover from wrong answers before time ran out.",
    contribution: ["Competed as one of three team members and coordinated the team."],
    approach: ["Secured the simpler problems first, then moved to the harder variants.", "Used rejected submissions to find edge cases and time limits."],
    outcome: ["Final rank: 96.", "Nine scored problem parts solved."],
    stack: ["Python", "Algorithms", "Teamwork"],
    evidence: [{ title: "Final scoreboard", description: "Captured after the contest closed. Team Hawkeye is highlighted at rank 96.", image: "/proof/calico.webp", href: "https://www.linkedin.com/feed/update/urn:li:activity:7322304609450975232/", label: "Supported by document", linkLabel: "Open original post" }],
    caveat: "I found no public copy of the Spring 2025 standings, so the rank rests on this screenshot."
  },
  {
    slug: "cs50-puzzle-day", kind: "Team event", title: "CS50x Puzzle Day 2025", organisation: "Team Cipher Crackers · Harvard CS50", period: "Apr 2025",
    headline: "Nine of nine puzzles solved.",
    summary: "Team Cipher Crackers solved every puzzle in Harvard CS50's annual event.",
    context: "Puzzle Day is an open event of logic puzzles. It needs reasoning rather than programming.",
    challenge: "Each puzzle hides its own rules, so the team had to work out what was being asked before solving it.",
    contribution: ["Took part as a member of Team Cipher Crackers."],
    approach: ["Break each puzzle into smaller constraints.", "Compare interpretations and test answers as a team."],
    outcome: ["Team result: 9 of 9."],
    stack: ["Reasoning", "Teamwork"],
    evidence: [
      { title: "CS50 certificate", description: "Names me and states that the team solved 9 of 9 puzzles.", image: "/proof/cs50.webp", label: "Supported by document" },
      { title: "Results extract", description: "Lists Cipher Crackers, Pakistan, with a score of 9.", image: "/proof/cs50-list.webp", href: "https://www.linkedin.com/feed/update/urn:li:activity:7317283200525856768/", label: "Supported by document", linkLabel: "Open original post" }
    ],
    caveat: "Many teams reached a full score, so this is not a ranking or a win."
  },
  {
    slug: "bicon-billbachao", kind: "Final-year project", title: "BillBachao", organisation: "NUML Faisalabad · BICON Cohort 10", period: "2026",
    headline: "Explaining Pakistani electricity bills over WhatsApp.",
    summary: "BillBachao is my final-year project, supervised by Dr. Naeem Raza. Three of us are named on the thesis. I designed and built the project myself. It was selected for BICON-NUML Cohort 10 in 2026.",
    context: "Electricity bills in Pakistan carry many separate charges that households find hard to interpret.",
    challenge: "The explanation had to be useful to someone who will not install a new app or read a tariff table.",
    contribution: ["Designed and built BillBachao myself. This is my own account.", "One of three authors named on the thesis."],
    approach: ["Use WhatsApp, which people already have.", "Break the bill into individual charges, compare it with earlier months and suggest savings."],
    outcome: ["Shortlisted to pitch at BICON's Startup Pitching Day.", "Selected for BICON-NUML Cohort 10, announced by the NUML Computing Society in June 2026.", "Thesis submitted in July 2026."],
    stack: ["Product design", "Applied AI"],
    evidence: [
      { title: "University announcement", description: "Published by the NUML Computing Society on 3 June 2026. It names me and BillBachao among the projects selected for BICON-NUML Cohort 10. GreenTrack, also shown, is Shaheer Asim's separate project.", image: "/proof/bicon-numl.jpg", href: BICON_ANNOUNCEMENT, label: "Publicly verifiable", linkLabel: "Open the university's post" },
      { title: "Bound thesis", description: "The cover names the three authors, the supervisor and the university.", image: "/proof/thesis.webp", href: BICON_POST, label: "Supported by document", linkLabel: "Open selection and thesis post" },
      { title: "Product concept", description: "A concept image of the chat and dashboard, not a screenshot of a released product.", image: "/proof/billbachao.webp", label: "Concept" }
    ],
    followUp: {
      title: "First, it has to understand the message.",
      paragraphs: [
        "A WhatsApp helper has to read messages the way people type them. In Pakistan that is often Roman Urdu, where one word has several common spellings: bijli or bijlee, bill or bil.",
        "In December 2026 I began studying that problem in Samajh, a separate project. It checks whether one request still leads to the same action when only the spelling changes.",
        "Samajh is not part of BillBachao. Its requests include paying a bill and asking for the due date. It has not yet been tested on questions about the charges."
      ],
      links: [{ label: "Try Samajh", href: "https://samajh-omega.vercel.app" }, { label: "Read the draft report", href: "https://samajh-omega.vercel.app/report" }]
    },
    caveat: "Selection is not funding, launch or customer demand, and I make no claim about what followed it."
  },
  {
    slug: "algoverse-scholarship", kind: "Programme offer", title: "Algoverse AI Research", organisation: "Algoverse AI Research", period: "2025",
    headline: "Offered a place with 45% of tuition covered.",
    summary: "I was offered admission to the Summer/Fall 2025 cohort, with a merit scholarship covering 45% of tuition.",
    context: "Algoverse mentors small student teams through an AI research paper.",
    challenge: "Places are offered after a written application.",
    contribution: ["Applied individually and received the offer."],
    approach: ["Submitted an application covering my academic background and interest in AI."],
    outcome: ["Admission and a 45% merit scholarship offered."],
    stack: ["AI research"],
    evidence: [{ title: "Admission email", description: "States the cohort and the scholarship offered.", image: "/proof/algoverse.webp", label: "Supported by document" }],
    caveat: "This is an offer. It is not a claim that I completed the programme or published through it."
  }
];

export const allStories = [...stories, ...recognitions];
