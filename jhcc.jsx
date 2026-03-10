import { useState, useEffect, useRef } from "react";

const STARTUPS = [
  {
    name: "Ramp",
    sector: "FinTech",
    hq: "NYC",
    stage: "Series D+",
    raised: "$1.6B+",
    backers: "Founders Fund, Stripe, D1 Capital",
    hiring: ["Business Systems Engineer", "GTM roles", "Product"],
    founders: "Eric Glyman (CEO), Karim Atiyeh (CTO)",
    linkedinSearch: "https://www.linkedin.com/company/ramp-financial/people/",
    website: "https://ramp.com",
    sponsorship: "Yes — active H-1B sponsor",
    why: "Fastest growing corporate card; massive GTM expansion underway",
    vibeCodeIdea: "Build a dashboard that analyzes a startup's publicly available financial data (from SEC filings or Crunchbase) and auto-generates a one-page financial health scorecard — showing burn rate signals, revenue proxies, and competitive positioning. Send it to their finance/product team as a cold intro.",
    emailHook: "Your expense management platform is changing how startups think about financial ops. I've been building Deticktor — a hardware-meets-AI startup — while running GTM at a maternal health startup, and I'd love to bring that cross-functional founder energy to your team."
  },
  {
    name: "Hebbia",
    sector: "AI / Enterprise",
    hq: "NYC",
    stage: "Series B",
    raised: "$130M+",
    backers: "Andreessen Horowitz, Index Ventures, Peter Thiel",
    hiring: ["Product Manager", "Solutions Engineer", "GTM"],
    founders: "George Sivulka (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/hebbia-ai/people/",
    website: "https://hebbia.ai",
    sponsorship: "Likely — well-funded, hires internationally",
    why: "One of NYC's hottest AI companies; used by top financial institutions",
    vibeCodeIdea: "Build a prototype that takes a PDF (like a clinical trial report or pitch deck) and uses an LLM API to extract structured insights, key figures, and a one-page summary. Show it can work with messy, real-world documents — directly relevant to their Matrix product.",
    emailHook: "I've been reading about Matrix and how it's reshaping document intelligence for finance. At Cornell, I studied how to translate complex technical systems into user-facing products, and at Deticktor I've done exactly that — turning a hardware prototype into a company."
  },
  {
    name: "EliseAI",
    sector: "AI / Real Estate & Healthcare",
    hq: "NYC",
    stage: "Series D",
    raised: "$140M+",
    backers: "Sapphire Ventures, Point72",
    hiring: ["Product Manager", "Customer Success", "BD"],
    founders: "Minna Song (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/eliseai/people/",
    website: "https://eliseai.com",
    sponsorship: "Likely — large well-funded team",
    why: "Rare AI company with real traction in healthcare AND real estate verticals",
    vibeCodeIdea: "Build a conversational AI prototype for patient intake — a simple chatbot that collects patient info, triages urgency, and outputs a structured summary for providers. Directly relevant to their healthcare expansion.",
    emailHook: "EliseAI's push into healthcare conversational AI resonates deeply with me — I'm co-founding Deticktor in animal health and interning at a maternal healthcare startup. I understand the nuances of building products for healthcare users who need trust and simplicity."
  },
  {
    name: "Beacon Health",
    sector: "Healthcare / AI",
    hq: "NYC",
    stage: "YC W26 (Seed)",
    raised: "YC-backed",
    backers: "Y Combinator",
    hiring: ["Healthcare Ops", "Software Engineer", "GTM"],
    founders: "Check YC directory",
    linkedinSearch: "https://www.linkedin.com/company/beacon-health-ai/people/",
    website: "https://www.ycombinator.com/companies/beacon-health",
    sponsorship: "Possible — early stage, case by case",
    why: "Fresh YC W26 — building AI agents for primary care, huge TAM",
    vibeCodeIdea: "Build a preventive care reminder engine — input a patient panel CSV, output a prioritized list of overdue screenings, gap-in-care alerts, and auto-drafted referral letters. This is literally what they're building.",
    emailHook: "Congrats on YC W26. Primary care AI is deeply personal to me — I've been building at the intersection of healthcare and tech through Deticktor and my GTM work at Partum Care Now. I'd love to be an early team member who brings healthcare domain expertise AND builder energy."
  },
  {
    name: "Headway",
    sector: "Healthcare / Mental Health",
    hq: "NYC",
    stage: "Series C",
    raised: "$225M+",
    backers: "Andreessen Horowitz, Accel, GV",
    hiring: ["Product Manager", "Strategy & Ops", "GTM"],
    founders: "Andrew Adams (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/headway/people/",
    website: "https://headway.co",
    sponsorship: "Yes — active H-1B sponsor",
    why: "Making mental healthcare accessible; massive scale, strong culture",
    vibeCodeIdea: "Build a therapist-patient matching prototype that uses a simple questionnaire to recommend providers based on specialization, availability, and insurance compatibility — with a clean, calming UI.",
    emailHook: "Headway's mission to make therapy accessible hits close to home — as an international student navigating a new healthcare system, I've seen firsthand how hard it is. I bring product sense from Cornell and GTM execution from two healthcare startups."
  },
  {
    name: "Abridge",
    sector: "Healthcare / AI",
    hq: "NYC + Pittsburgh",
    stage: "Series C",
    raised: "$212M+",
    backers: "Lightspeed, CVS Health Ventures, Andreessen Horowitz",
    hiring: ["Product", "Solutions", "Customer Success"],
    founders: "Shiv Rao (CEO, MD)",
    linkedinSearch: "https://www.linkedin.com/company/abridge-ai/people/",
    website: "https://abridge.com",
    sponsorship: "Likely — large team, well-funded",
    why: "AI-powered medical conversation summarization; deployed at major health systems",
    vibeCodeIdea: "Build a simple voice-to-summary tool: record a mock patient-doctor conversation, transcribe it, and use an LLM to extract the assessment, plan, and follow-up items in a structured clinical note format.",
    emailHook: "AI-generated clinical notes is one of the most impactful applications of LLMs in healthcare right now. I've been living at this intersection — building Deticktor (AI + health) while driving GTM for a maternal health startup. I understand both the tech and the clinical user."
  },
  {
    name: "Talkiatry",
    sector: "Healthcare / Mental Health",
    hq: "NYC",
    stage: "Series B",
    raised: "$117M+",
    backers: "Andreessen Horowitz, Forerunner Ventures",
    hiring: ["Operations", "Growth", "Product"],
    founders: "Robert Krayn (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/talkiatry/people/",
    website: "https://talkiatry.com",
    sponsorship: "Possible — growing team",
    why: "In-network psychiatry at scale; one of the fastest growing mental health companies",
    vibeCodeIdea: "Build a patient onboarding flow prototype — a multi-step form that collects symptoms, insurance info, and preferences, then uses a matching algorithm to suggest the best-fit psychiatrist. Focus on a warm, accessible UI.",
    emailHook: "Talkiatry is solving one of healthcare's most broken workflows — getting people to the right psychiatrist, fast. I've been building product and GTM at two healthcare startups and I understand how critical smooth onboarding is for patient conversion."
  },
  {
    name: "Rogo",
    sector: "AI / FinTech",
    hq: "NYC",
    stage: "Series C",
    raised: "$75M+",
    backers: "Top VCs",
    hiring: ["GTM", "Solutions Engineer", "Product"],
    founders: "Check LinkedIn",
    linkedinSearch: "https://www.linkedin.com/company/rogoai/people/",
    website: "https://rogo.ai",
    sponsorship: "Likely — heavy hiring post-raise",
    why: "Just raised $75M Series C (Feb 2026); AI research for investment banking",
    vibeCodeIdea: "Build a mini financial research agent: given a company name, it scrapes public data and generates a one-page investment brief with key metrics, recent news, and competitive landscape. Show it works for 3-5 real companies.",
    emailHook: "Congrats on the Series C. I've been following Rogo's work in AI-powered financial research. As a founder who's pitched to investors and raised capital, I know the pain of manual research — and I'm excited about what your platform unlocks."
  },
  {
    name: "Formation Bio",
    sector: "Biotech / AI",
    hq: "NYC",
    stage: "Series D",
    raised: "$372M+",
    backers: "Andreessen Horowitz, Sequoia",
    hiring: ["Strategy", "Operations", "BD"],
    founders: "Albert Wenger, etc.",
    linkedinSearch: "https://www.linkedin.com/company/formationbio/people/",
    website: "https://formationbio.com",
    sponsorship: "Yes — large team, active sponsor",
    why: "Using AI to accelerate drug development; massive funding, serious mission",
    vibeCodeIdea: "Build a clinical trial tracker dashboard — pull public clinical trial data from ClinicalTrials.gov API and display ongoing trials by phase, therapeutic area, and enrollment status with a clean visualization.",
    emailHook: "Formation Bio's approach to accelerating drug development with AI is exactly the kind of mission I want to spend my career on. I bring a unique combo: Cornell engineering management training, healthcare startup experience, and a founder's ability to ship fast."
  },
  {
    name: "Maywood",
    sector: "AI / FinTech",
    hq: "NYC",
    stage: "YC-backed (Seed)",
    raised: "YC + angels",
    backers: "Y Combinator",
    hiring: ["Finance Domain Expert", "GTM", "Product"],
    founders: "Check YC directory",
    linkedinSearch: "https://www.linkedin.com/company/maywood-ai/people/",
    website: "https://www.ycombinator.com/companies/maywood",
    sponsorship: "Possible — early stage",
    why: "Automating deal execution for investment banks — huge pain point, huge market",
    vibeCodeIdea: "Build a CIM (Confidential Information Memorandum) auto-generator: input company name + financials, output a clean, formatted pitch deck with standard IB sections (executive summary, financial overview, market context).",
    emailHook: "Banking workflows are painfully manual — I've seen it from the founder side, putting together decks and diligence docs for my own startup. Maywood's approach to automating this is brilliant. I'd love to help you scale the GTM side as someone who knows the pain firsthand."
  },
  {
    name: "Heron Data",
    sector: "AI / FinTech",
    hq: "NYC",
    stage: "YC S20",
    raised: "Funded",
    backers: "Y Combinator",
    hiring: ["Product Manager (NYC)", "Product Engineer"],
    founders: "Check LinkedIn",
    linkedinSearch: "https://www.linkedin.com/company/heron-data/people/",
    website: "https://herondata.io",
    sponsorship: "Possible",
    why: "Automating document-heavy workflows in financial services",
    vibeCodeIdea: "Build a bank statement parser prototype — upload a PDF bank statement, extract transactions, categorize them automatically, and display a financial summary dashboard.",
    emailHook: "Document automation in financial services is a massive pain point. I've experienced this firsthand at ExpatFile, where I'm building AI pipelines to parse and convert tax documents. I'd love to bring that experience to Heron Data."
  },
  {
    name: "Rippling",
    sector: "HR Tech / SaaS",
    hq: "NYC + SF",
    stage: "Series F",
    raised: "$1.2B+",
    backers: "Founders Fund, Greenoaks",
    hiring: ["Sales Enablement", "EOR Implementation", "PM"],
    founders: "Parker Conrad (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/rippling/people/",
    website: "https://rippling.com",
    sponsorship: "Yes — known H-1B sponsor (58 in 2024)",
    why: "One of the fastest growing SaaS companies; massive NYC presence",
    vibeCodeIdea: "Build an employee onboarding flow prototype — a multi-step wizard that collects new hire info, auto-generates welcome docs, sets up system access checklist, and provides a timeline view of the first 30 days.",
    emailHook: "Rippling's vision of unifying HR, IT, and finance into one platform is the kind of systems thinking I love. At Cornell I studied engineering management — how to build systems that scale — and at my startup I've lived the pain of manual HR workflows."
  },
  {
    name: "Zocdoc",
    sector: "Healthcare / Consumer",
    hq: "NYC",
    stage: "Late Stage",
    raised: "$375M+",
    backers: "Founders Fund, Khosla, Atomico",
    hiring: ["Product", "Strategy", "Growth"],
    founders: "Oliver Kharraz (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/zocdoc/people/",
    website: "https://zocdoc.com",
    sponsorship: "Yes — established company, active sponsor",
    why: "The booking.com of healthcare; iconic NYC startup, massive user base",
    vibeCodeIdea: "Build a 'doctor matchmaker' prototype — a clean UI where users input symptoms, insurance, and preferences, and get a ranked list of providers with availability and match scores. Add a 'why this doctor' explainer for each match.",
    emailHook: "Zocdoc has simplified healthcare access for millions — and as an international student who had to navigate the US healthcare system from scratch, I've felt your product's impact personally. I want to help you make it even better."
  },
  {
    name: "Cityblock Health",
    sector: "Healthcare",
    hq: "NYC",
    stage: "Series D",
    raised: "$900M+",
    backers: "General Catalyst, Kinnevik",
    hiring: ["Strategy", "Operations", "Product"],
    founders: "Toyin Ajayi (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/cityblock-health/people/",
    website: "https://cityblock.com",
    sponsorship: "Likely — large org",
    why: "Value-based care for underserved communities; mission-driven + well-funded",
    vibeCodeIdea: "Build a social determinants of health (SDOH) screener — a simple tool that takes patient zip code and demographics and surfaces relevant community resources (food banks, transportation, mental health) using public datasets.",
    emailHook: "Cityblock's approach to whole-person care for underserved communities is the most meaningful work happening in healthcare. I've written about food insecurity in Mumbai and I've built in healthcare — I want to bring that global perspective and builder mindset to your team."
  },
  {
    name: "Noom",
    sector: "Healthcare / Consumer",
    hq: "NYC",
    stage: "Late Stage",
    raised: "$600M+",
    backers: "Silver Lake, Sequoia",
    hiring: ["Product", "Growth", "Strategy"],
    founders: "Saeju Jeong (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/noom/people/",
    website: "https://noom.com",
    sponsorship: "Yes — large company, active sponsor",
    why: "Behavior change platform; massive consumer brand, expanding into clinical",
    vibeCodeIdea: "Build a habit tracking prototype with behavioral nudges — a clean mobile-first UI that tracks daily health habits, shows streaks, and uses an LLM to generate personalized motivational messages based on user patterns.",
    emailHook: "Noom's approach to behavior change through psychology and technology is brilliant. I'm passionate about making health tools that people actually use — my startup Deticktor was born from seeing pet owners struggle with a daily health check that should be simple."
  },
  {
    name: "AlphaSense",
    sector: "AI / FinTech",
    hq: "NYC",
    stage: "Series F",
    raised: "$620M+",
    backers: "Viking Global, Goldman Sachs",
    hiring: ["Product Manager", "Solutions", "GTM"],
    founders: "Jack Kokko (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/alphasense/people/",
    website: "https://alphasense.com",
    sponsorship: "Yes — large team, international hires",
    why: "AI-powered market intelligence for finance; consistently top-ranked enterprise AI",
    vibeCodeIdea: "Build a competitive intelligence dashboard: input a company name and get auto-generated summaries of recent earnings calls, news sentiment, and peer comparisons using public data and LLM summarization.",
    emailHook: "AlphaSense's market intelligence platform is transforming how investment professionals research. I've seen the power of turning unstructured data into decisions — at ExpatFile I'm doing the same with tax documents, and at Deticktor with veterinary health data."
  },
  {
    name: "Dataminr",
    sector: "AI / Enterprise",
    hq: "NYC",
    stage: "Series F",
    raised: "$700M+",
    backers: "Fidelity, Goldman Sachs",
    hiring: ["Product", "Solutions", "BD"],
    founders: "Ted Bailey (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/dataminr/people/",
    website: "https://dataminr.com",
    sponsorship: "Yes — large international team",
    why: "Real-time AI for detecting breaking events; used by Fortune 500 and governments",
    vibeCodeIdea: "Build a real-time news alert prototype — a dashboard that pulls from public RSS feeds and uses NLP to detect trending/breaking topics, classify urgency, and display a live feed with sentiment indicators.",
    emailHook: "Dataminr's ability to surface critical information before it hits mainstream news is fascinating. I'm drawn to problems where speed and accuracy matter — at my startup, detecting ticks early can mean the difference between a healthy and sick pet. Same principle, different domain."
  },
  {
    name: "Stripe",
    sector: "FinTech / Payments",
    hq: "SF + NYC",
    stage: "Late Stage",
    raised: "$2.3B+",
    backers: "Sequoia, Andreessen Horowitz",
    hiring: ["Account Executive (NYC)", "Product Lead", "PM"],
    founders: "Patrick & John Collison",
    linkedinSearch: "https://www.linkedin.com/company/stripe/people/",
    website: "https://stripe.com",
    sponsorship: "Yes — 219 H-1B apps in 2025, 100% approval",
    why: "Defining internet payments; incredible engineering culture + NYC biz dev team",
    vibeCodeIdea: "Build a startup financial dashboard prototype that connects to Stripe's public API docs and shows a mock revenue dashboard with MRR, churn rate, and cohort analysis — the kind of tool a Stripe PM would appreciate.",
    emailHook: "Every startup I've built with has used Stripe. As a founder, I've experienced your product from the customer side. Now I want to bring that perspective — plus my GTM and product skills — to help other founders succeed with Stripe."
  },
  {
    name: "Plaid",
    sector: "FinTech",
    hq: "SF + NYC",
    stage: "Late Stage",
    raised: "$734M+",
    backers: "NEA, Ribbit Capital",
    hiring: ["FinTech Account Manager", "Product", "BD"],
    founders: "Zach Perret (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/plaid/people/",
    website: "https://plaid.com",
    sponsorship: "Yes — established fintech, international hires",
    why: "Financial data infrastructure powering thousands of fintech apps",
    vibeCodeIdea: "Build a personal finance aggregator prototype using Plaid's sandbox API — connect mock bank accounts and display a unified dashboard with spending categories, trends, and savings recommendations.",
    emailHook: "Plaid powers the financial infrastructure that every fintech app depends on. At ExpatFile, I've seen how critical clean financial data integration is. I'd love to bring my cross-functional experience across product, engineering, and GTM to your team."
  },
  {
    name: "Socure",
    sector: "AI / Identity",
    hq: "NYC",
    stage: "Series E",
    raised: "$247M+",
    backers: "Accel, Commerce Ventures",
    hiring: ["Product", "Solutions Engineer", "BD"],
    founders: "Johnny Ayers (CEO)",
    linkedinSearch: "https://www.linkedin.com/company/socure/people/",
    website: "https://socure.com",
    sponsorship: "Likely — large team",
    why: "AI identity verification; winning market share from legacy players fast",
    vibeCodeIdea: "Build an identity verification flow prototype — a clean multi-step form that collects user info, runs mock verification checks (document upload, selfie match, data cross-reference), and returns a trust score with risk breakdown.",
    emailHook: "Identity fraud is one of the biggest unsolved problems in fintech. At Cornell I worked on data analytics and at Bayer I built dashboards for compliance — I understand how to turn complex data signals into actionable product decisions."
  },
  {
    name: "Rollstack",
    sector: "AI / Productivity",
    hq: "NYC",
    stage: "YC-backed",
    raised: "Insight Partners + YC",
    backers: "Y Combinator, Insight Partners",
    hiring: ["Software Engineer", "Product", "GTM"],
    founders: "Check LinkedIn",
    linkedinSearch: "https://www.linkedin.com/company/rollstack/people/",
    website: "https://rollstack.com",
    sponsorship: "Possible",
    why: "Auto-generating slide decks from data; used by SoFi, Zillow",
    vibeCodeIdea: "Build a 'pitch deck generator' — input company name, key metrics, and value prop, and auto-generate a clean 5-slide deck in the browser using HTML/CSS. Show it can produce investor-ready output.",
    emailHook: "As a founder who's built probably 50 pitch decks by hand, Rollstack solves one of the most painful recurring tasks in startups. I'd love to help you bring this to more teams — I know exactly who needs it and why."
  },
  {
    name: "Camber (Mental Health)",
    sector: "Healthcare / AI",
    hq: "NYC",
    stage: "YC-backed",
    raised: "a16z + YC",
    backers: "Y Combinator, Andreessen Horowitz, Craft",
    hiring: ["Product", "Operations", "Growth"],
    founders: "Check YC directory",
    linkedinSearch: "https://www.linkedin.com/company/camber-health/people/",
    website: "https://www.ycombinator.com/companies/camber",
    sponsorship: "Possible — well-backed",
    why: "Building software for clinicians to improve quality of care; a16z backed",
    vibeCodeIdea: "Build a clinician workflow tool prototype — a simple dashboard where mental health providers can see their patient panel, track treatment progress, flag at-risk patients, and auto-generate session notes.",
    emailHook: "Camber's mission to make behavioral health more accessible through better clinician tooling resonates deeply. I've been building at the intersection of healthcare and tech, and I understand the clinical workflow challenges you're solving."
  },
  {
    name: "Arcline",
    sector: "Legal Tech",
    hq: "NYC",
    stage: "YC W26",
    raised: "YC-backed",
    backers: "Y Combinator",
    hiring: ["Founder's Associate"],
    founders: "Check YC directory",
    linkedinSearch: "https://www.linkedin.com/company/arcline-legal/people/",
    website: "https://www.ycombinator.com/companies/arcline",
    sponsorship: "Possible — early stage",
    why: "Startup legal work with same-day turnaround — every startup needs this",
    vibeCodeIdea: "Build a legal document template generator — input company details and auto-generate common startup legal docs (NDA, advisor agreement, SAFE note) with clean formatting and fillable fields.",
    emailHook: "As a startup founder, legal work is one of the most painful and expensive parts of building a company. Arcline's model of elite lawyers with same-day turnaround is exactly what founders need. I'd love to help you build the GTM motion — I know your customer because I am one."
  },
  {
    name: "Corgi Insurance",
    sector: "FinTech / InsurTech",
    hq: "NYC",
    stage: "YC S24",
    raised: "YC-backed",
    backers: "Y Combinator",
    hiring: ["Strategic Finance Lead"],
    founders: "Check YC directory",
    linkedinSearch: "https://www.linkedin.com/company/corgi-insurance/people/",
    website: "https://www.ycombinator.com/companies/corgi-insurance",
    sponsorship: "Possible",
    why: "AI financial infrastructure — insurance meets AI",
    vibeCodeIdea: "Build an insurance quote comparison tool — input basic profile info and display side-by-side plan comparisons with coverage breakdowns, premium calculations, and a recommendation engine.",
    emailHook: "Insurance is one of the most complex financial products for consumers to navigate. As an international student who had to figure out US insurance from scratch, I've lived this pain. I'd love to help Corgi make it radically simpler."
  },
  {
    name: "Bunkerhill Health",
    sector: "Healthcare / AI",
    hq: "NYC",
    stage: "YC W19",
    raised: "YC + investors",
    backers: "Y Combinator",
    hiring: ["Forward Deployed Product Lead"],
    founders: "Check LinkedIn",
    linkedinSearch: "https://www.linkedin.com/company/bunkerhill-health/people/",
    website: "https://bunkerhillhealth.com",
    sponsorship: "Possible",
    why: "Building the 'system of action' for health systems — not just data, but decisions",
    vibeCodeIdea: "Build a clinical decision support prototype — input patient symptoms and vitals, output a prioritized list of differential diagnoses with recommended next steps and relevant clinical guidelines.",
    emailHook: "The concept of a 'system of action' for health systems is powerful — most healthtech stops at data, but Bunkerhill pushes into decisions. I've been building at this exact intersection with Deticktor and my maternal health work."
  }
];

const EMAIL_TEMPLATES = {
  founder_to_founder: (startup, name) => `Subject: ${name} — Founder who wants to build with you

Hi ${startup.founders?.split('(')[0]?.split(',')[0]?.trim() || 'there'},

I'm Ehlaam — Cornell Engineering Management grad, co-founder of Deticktor (a tick-detection startup that came out of Cornell's Animal Health Hackathon), and currently driving BD and GTM at a maternal healthcare startup.

${startup.emailHook}

A bit about me:
• Co-founded Deticktor — won the hackathon, joined Rev's Hardware Accelerator, raised ~$10K, and formalized as an LLC
• Running GTM at Partum Care Now (maternal health) — customer discovery, partnerships, go-to-market planning
• Built AI data pipelines at ExpatFile; created compliance dashboards at Bayer (nominated for Baychamp award)
• Mentor at Curious Cardinals — teaching the next generation of builders
• Published researcher (IEEE) and national hackathon winner (Smart India Hackathon 2022)

I'm on OPT with STEM extension eligibility, so there's a clear, low-friction path to employment.

I'm not looking for any job — I'm looking for a team where I can bring founder-level intensity to a role in product, strategy, or GTM. Would love 15 minutes to chat.

Best,
Ehlaam Imran
ehlaamimran.com | linkedin.com/in/ehlaam-imran-524215189
Cornell MEng '24 | Co-founder, Deticktor`,

  value_first: (startup, name) => `Subject: Built something for ${startup.name} — would love your take

Hi ${startup.founders?.split('(')[0]?.split(',')[0]?.trim() || 'there'},

I'm Ehlaam — Cornell Engineering Management grad and co-founder of a healthcare startup (Deticktor). I've been following ${startup.name} closely and got excited enough to build a small project inspired by your product:

${startup.vibeCodeIdea.split('.').slice(0, 2).join('.')}. 

I put together a working prototype — happy to share it if you're curious.

${startup.emailHook}

I'm targeting PM, strategy, or GTM roles and I'm on OPT with STEM extension. I'd love to learn about any opportunities on your team.

15 minutes for a chat?

Best,
Ehlaam Imran
ehlaamimran.com | linkedin.com/in/ehlaam-imran-524215189`,

  warm_concise: (startup, name) => `Subject: Quick note from a Cornell founder re: ${startup.name}

Hi ${startup.founders?.split('(')[0]?.split(',')[0]?.trim() || 'there'},

${startup.emailHook}

I'm Ehlaam — MEng from Cornell, co-founder of Deticktor (healthcare/AI), currently in BD & GTM at a maternal health startup. I'm looking for a full-time PM, strategy, or GTM role at a mission-driven company.

On OPT with STEM extension — clean path to full-time.

Would love a quick chat if you're open to it.

Best,
Ehlaam
ehlaamimran.com`
};

// Color theme
const colors = {
  bg: "#0a0a0f",
  card: "#12121a",
  cardHover: "#1a1a25",
  accent: "#c9a55a",
  accentDim: "#8a7040",
  text: "#e8e4dd",
  textDim: "#8a8780",
  border: "#2a2a35",
  success: "#4a9e6a",
  tag: "#1e1e2a"
};

function App() {
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [emailStyle, setEmailStyle] = useState("founder_to_founder");
  const [searchTerm, setSearchTerm] = useState("");
  const [sectorFilter, setSectorFilter] = useState("All");
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [view, setView] = useState("grid"); // grid | detail | emails
  const detailRef = useRef(null);

  const sectors = ["All", ...Array.from(new Set(STARTUPS.map(s => s.sector.split(" / ")[0])))];
  
  const filtered = STARTUPS.filter(s => {
    const matchSearch = !searchTerm || 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.sector.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.vibeCodeIdea.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSector = sectorFilter === "All" || s.sector.includes(sectorFilter);
    return matchSearch && matchSector;
  });

  const copyEmail = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  useEffect(() => {
    if (selectedStartup && detailRef.current) {
      detailRef.current.scrollTop = 0;
    }
  }, [selectedStartup]);

  const renderStageTag = (stage) => {
    const color = stage.includes("YC") ? "#f59e0b" : 
                  stage.includes("Seed") ? "#8b5cf6" :
                  stage.includes("Series A") ? "#3b82f6" :
                  stage.includes("Series B") ? "#06b6d4" :
                  stage.includes("Series C") ? "#10b981" :
                  "#6b7280";
    return (
      <span style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: "4px",
        fontSize: "11px",
        fontWeight: 600,
        letterSpacing: "0.5px",
        color: color,
        background: color + "18",
        border: `1px solid ${color}30`
      }}>{stage}</span>
    );
  };

  return (
    <div style={{
      fontFamily: "'Newsreader', 'Georgia', serif",
      background: colors.bg,
      color: colors.text,
      minHeight: "100vh",
      width: "100%"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${colors.bg}; }
        ::-webkit-scrollbar-thumb { background: ${colors.border}; border-radius: 3px; }
        ::selection { background: ${colors.accent}40; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>

      {/* Header */}
      <div style={{
        padding: "32px 40px 24px",
        borderBottom: `1px solid ${colors.border}`,
        background: `linear-gradient(180deg, ${colors.card} 0%, ${colors.bg} 100%)`
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accentDim, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 6 }}>
                Ehlaam Imran — Job Hunt Command Center
              </div>
              <h1 style={{ fontSize: 28, fontWeight: 300, letterSpacing: "-0.5px", lineHeight: 1.2 }}>
                <span style={{ color: colors.accent, fontWeight: 600 }}>{STARTUPS.length}</span> Funded Startups.{" "}
                <span style={{ color: colors.textDim }}>Personalized Emails. Pitch Ideas.</span>
              </h1>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <a href="https://ehlaamimran.com" target="_blank" rel="noopener noreferrer" style={{
                fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent, textDecoration: "none",
                padding: "6px 12px", border: `1px solid ${colors.accent}40`, borderRadius: 4
              }}>ehlaamimran.com</a>
              <a href="https://www.linkedin.com/in/ehlaam-imran-524215189/" target="_blank" rel="noopener noreferrer" style={{
                fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent, textDecoration: "none",
                padding: "6px 12px", border: `1px solid ${colors.accent}40`, borderRadius: 4
              }}>LinkedIn</a>
            </div>
          </div>

          {/* Search + Filters */}
          <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <input
              type="text"
              placeholder="Search startups, sectors, ideas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: colors.card,
                border: `1px solid ${colors.border}`,
                borderRadius: 6,
                padding: "8px 14px",
                color: colors.text,
                fontFamily: "'DM Mono', monospace",
                fontSize: 12,
                width: 280,
                outline: "none"
              }}
            />
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {sectors.map(s => (
                <button key={s} onClick={() => setSectorFilter(s)} style={{
                  background: sectorFilter === s ? colors.accent + "20" : "transparent",
                  border: `1px solid ${sectorFilter === s ? colors.accent + "60" : colors.border}`,
                  color: sectorFilter === s ? colors.accent : colors.textDim,
                  borderRadius: 4,
                  padding: "5px 10px",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  cursor: "pointer",
                  transition: "all 0.2s"
                }}>{s}</button>
              ))}
            </div>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.textDim, marginLeft: "auto" }}>
              {filtered.length} results
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 40px", display: "flex", gap: 24, minHeight: "calc(100vh - 160px)" }}>
        
        {/* Left: Startup List */}
        <div style={{ flex: selectedStartup ? "0 0 380px" : "1", transition: "flex 0.3s", overflow: "hidden" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filtered.map((s, i) => (
              <div
                key={s.name}
                onClick={() => setSelectedStartup(s)}
                style={{
                  background: selectedStartup?.name === s.name ? colors.accent + "10" : colors.card,
                  border: `1px solid ${selectedStartup?.name === s.name ? colors.accent + "40" : colors.border}`,
                  borderRadius: 8,
                  padding: "14px 16px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  animation: `fadeIn 0.3s ease ${i * 0.03}s both`
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{s.name}</span>
                  {renderStageTag(s.stage)}
                </div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.textDim, marginBottom: 4 }}>
                  {s.sector} · {s.hq} · Raised {s.raised}
                </div>
                {!selectedStartup && (
                  <div style={{ fontSize: 13, color: colors.textDim, lineHeight: 1.5, marginTop: 6 }}>
                    {s.why}
                  </div>
                )}
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 6 }}>
                  {s.hiring.slice(0, selectedStartup ? 2 : 3).map(role => (
                    <span key={role} style={{
                      fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.success,
                      background: colors.success + "15", padding: "2px 6px", borderRadius: 3
                    }}>Hiring: {role}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Detail Panel */}
        {selectedStartup && (
          <div ref={detailRef} style={{
            flex: 1,
            background: colors.card,
            border: `1px solid ${colors.border}`,
            borderRadius: 12,
            padding: 0,
            overflow: "auto",
            maxHeight: "calc(100vh - 200px)",
            position: "sticky",
            top: 24,
            animation: "slideIn 0.3s ease"
          }}>
            {/* Detail Header */}
            <div style={{
              padding: "24px 28px 20px",
              borderBottom: `1px solid ${colors.border}`,
              background: `linear-gradient(135deg, ${colors.accent}08 0%, transparent 50%)`
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 4 }}>{selectedStartup.name}</h2>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: colors.textDim }}>
                    {selectedStartup.sector} · {selectedStartup.hq}
                  </div>
                </div>
                <button onClick={() => setSelectedStartup(null)} style={{
                  background: "transparent", border: `1px solid ${colors.border}`, color: colors.textDim,
                  borderRadius: 4, padding: "4px 10px", cursor: "pointer", fontFamily: "'DM Mono', monospace", fontSize: 11
                }}>✕ Close</button>
              </div>
            </div>

            <div style={{ padding: "20px 28px" }}>
              {/* Quick Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
                {[
                  { label: "Raised", value: selectedStartup.raised },
                  { label: "Stage", value: selectedStartup.stage },
                  { label: "Sponsorship", value: selectedStartup.sponsorship }
                ].map(stat => (
                  <div key={stat.label} style={{
                    background: colors.bg, borderRadius: 6, padding: "10px 12px",
                    border: `1px solid ${colors.border}`
                  }}>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.textDim, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>
                      {stat.label}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Backers */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.accentDim, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6 }}>Backers</div>
                <div style={{ fontSize: 13, color: colors.text, lineHeight: 1.6 }}>{selectedStartup.backers}</div>
              </div>

              {/* Why This Company */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.accentDim, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6 }}>Why This Company</div>
                <div style={{ fontSize: 14, lineHeight: 1.7, color: colors.text }}>{selectedStartup.why}</div>
              </div>

              {/* Founders */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.accentDim, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6 }}>Founders / Key People</div>
                <div style={{ fontSize: 13, marginBottom: 8 }}>{selectedStartup.founders}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <a href={selectedStartup.linkedinSearch} target="_blank" rel="noopener noreferrer" style={{
                    fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent,
                    textDecoration: "none", padding: "4px 10px", border: `1px solid ${colors.accent}40`, borderRadius: 4
                  }}>→ Find people on LinkedIn</a>
                  <a href={selectedStartup.website} target="_blank" rel="noopener noreferrer" style={{
                    fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.textDim,
                    textDecoration: "none", padding: "4px 10px", border: `1px solid ${colors.border}`, borderRadius: 4
                  }}>→ Company website</a>
                </div>
              </div>

              {/* Open Roles */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.accentDim, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6 }}>Open Roles (Matching Your Profile)</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {selectedStartup.hiring.map(role => (
                    <span key={role} style={{
                      fontFamily: "'DM Mono', monospace", fontSize: 12, color: colors.success,
                      background: colors.success + "15", padding: "4px 10px", borderRadius: 4,
                      border: `1px solid ${colors.success}30`
                    }}>{role}</span>
                  ))}
                </div>
              </div>

              {/* Vibe Code Project Idea */}
              <div style={{
                marginBottom: 24,
                background: `linear-gradient(135deg, ${colors.accent}08 0%, ${colors.accent}03 100%)`,
                border: `1px solid ${colors.accent}25`,
                borderRadius: 8,
                padding: "16px 18px"
              }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.accent, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 8 }}>
                  ⚡ Vibe Code Project — Build This & Email It
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.7, color: colors.text }}>
                  {selectedStartup.vibeCodeIdea}
                </div>
              </div>

              {/* Email Drafts */}
              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.accentDim, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 12 }}>
                  Cold Email Drafts
                </div>

                <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
                  {[
                    { key: "founder_to_founder", label: "Founder-to-Founder" },
                    { key: "value_first", label: "Value-First (w/ Project)" },
                    { key: "warm_concise", label: "Warm & Concise" }
                  ].map(style => (
                    <button key={style.key} onClick={() => setEmailStyle(style.key)} style={{
                      background: emailStyle === style.key ? colors.accent + "20" : "transparent",
                      border: `1px solid ${emailStyle === style.key ? colors.accent + "60" : colors.border}`,
                      color: emailStyle === style.key ? colors.accent : colors.textDim,
                      borderRadius: 4, padding: "5px 10px", cursor: "pointer",
                      fontFamily: "'DM Mono', monospace", fontSize: 11, transition: "all 0.2s"
                    }}>{style.label}</button>
                  ))}
                </div>

                <div style={{
                  background: colors.bg, borderRadius: 8, padding: "16px 18px",
                  border: `1px solid ${colors.border}`, position: "relative"
                }}>
                  <pre style={{
                    fontFamily: "'DM Mono', monospace", fontSize: 12, lineHeight: 1.7,
                    color: colors.text, whiteSpace: "pre-wrap", wordWrap: "break-word"
                  }}>
                    {EMAIL_TEMPLATES[emailStyle](selectedStartup, "Ehlaam")}
                  </pre>
                  <button
                    onClick={() => copyEmail(EMAIL_TEMPLATES[emailStyle](selectedStartup, "Ehlaam"), selectedStartup.name)}
                    style={{
                      position: "absolute", top: 12, right: 12,
                      background: copiedIdx === selectedStartup.name ? colors.success + "20" : colors.accent + "15",
                      border: `1px solid ${copiedIdx === selectedStartup.name ? colors.success + "60" : colors.accent + "40"}`,
                      color: copiedIdx === selectedStartup.name ? colors.success : colors.accent,
                      borderRadius: 4, padding: "4px 12px", cursor: "pointer",
                      fontFamily: "'DM Mono', monospace", fontSize: 11, transition: "all 0.2s"
                    }}
                  >
                    {copiedIdx === selectedStartup.name ? "✓ Copied!" : "Copy Email"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        padding: "20px 40px",
        borderTop: `1px solid ${colors.border}`,
        fontFamily: "'DM Mono', monospace",
        fontSize: 11,
        color: colors.textDim,
        textAlign: "center"
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto", lineHeight: 1.8 }}>
          <strong style={{ color: colors.accent }}>Quick Links:</strong>{" "}
          <a href="https://www.ycombinator.com/companies/location/new-york/hiring" target="_blank" rel="noopener noreferrer" style={{ color: colors.textDim }}>YC NYC Hiring</a> · {" "}
          <a href="https://www.workatastartup.com/" target="_blank" rel="noopener noreferrer" style={{ color: colors.textDim }}>Work at a Startup</a> · {" "}
          <a href="https://startupjobs.nyc/" target="_blank" rel="noopener noreferrer" style={{ color: colors.textDim }}>StartupJobs NYC</a> · {" "}
          <a href="https://www.builtinnyc.com/articles/healthcare-startups-nyc" target="_blank" rel="noopener noreferrer" style={{ color: colors.textDim }}>Built In NYC Healthcare</a> · {" "}
          <a href="https://topstartups.io/?industries=Healthcare" target="_blank" rel="noopener noreferrer" style={{ color: colors.textDim }}>TopStartups Healthcare</a> · {" "}
          <a href="https://wellfound.com" target="_blank" rel="noopener noreferrer" style={{ color: colors.textDim }}>Wellfound</a> · {" "}
          <a href="https://h1bgrader.com/states/new-york-ny" target="_blank" rel="noopener noreferrer" style={{ color: colors.textDim }}>H-1B Grader (NY)</a>
          <div style={{ marginTop: 8, color: colors.textDim + "80" }}>
            Built for Ehlaam Imran · Cornell MEng · Co-founder, Deticktor · March 2026
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
