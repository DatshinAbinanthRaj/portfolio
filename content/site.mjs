// Single source of truth for every word on the site.
// Edit here, then run `npm run build`. Keep every statement verifiable.

export const person = {
  name: "Datshin Abinanth Raj",
  short: "Datshin",
  brand: "DATSHIN",
  city: "Helsinki, Finland",
  email: "abinanth28@gmail.com",
  linkedin: "https://www.linkedin.com/in/datshin-abinanth-raj-n-h-a09144176/",
  github: "https://github.com/DatshinAbinanthRaj",
  cv: "/Datshin_Abinanth_Raj_CV.pdf",
  certifications: "/certifications",
  site: "https://www.datshinabinanth.com",
  positioning: "AI Evaluation | Engineering Technology | BIM & Digital Transformation",
  description:
    "Datshin Abinanth Raj is a Helsinki-based engineering and AI professional: more than ten years of structural CAD, reinforcement detailing and engineering QA, now working in AI evaluation.",
  year: 2026,
};

export const hero = {
  lines: ["Engineering detail.", "Human judgement."],
  intro:
    "I'm Datshin Abinanth Raj, a Helsinki-based engineering and AI professional with over a decade in structural CAD, engineering documentation and quality assurance, now working where engineering meets artificial intelligence.",
};

// "Partners in crime" row: organisations I have worked for (employment, not clients or endorsements).
// Professional experience. Source: Datshin's CV of 23 Dec 2026 (dates, locations, duties) and the
// same CV for job titles (owner chose the 23 Dec wording). Nothing here may be added without a CV line behind it.
export const experience = {
  index: "06",
  label: "Experience",
  titleA: "A decade of engineering.",
  titleB: "A new chapter in AI.",
  intro: "More than ten years of structural CAD, reinforcement detailing, BIM and engineering quality checks on projects across Germany, the UK, India, the US, Canada, Dubai, the Maldives and France. Since 2026 I bring the same checking discipline to AI evaluation.",
  software: "Engineering software across these roles: AutoCAD, CADS RC, RebarCAD, SOFiCAD, Tekla Structures (working knowledge), Revit (basic knowledge).",
  phases: { ai: "AI EVALUATION · 2026 –", eng: "STRUCTURAL ENGINEERING & CAD · 2015 – 2026" },
  shift: "2026 · From checking drawings to checking models",
  roles: [
    { phase: "ai", current: true, company: "micro1", title: "AI Trainer", period: "2026 – Present", where: "Remote",
      summary: "Author and review engineering reasoning tasks, scoring rubrics and reference answers for AI training pipelines, and analyse model failures. Client work is confidential.",
      duties: [
        "Author engineering and STEM evaluation tasks with realistic scenarios, measurable deliverables, reference files and expected solutions, designed to expose reasoning weaknesses in large language models.",
        "Design scoring rubrics with objective criteria for technical accuracy, completeness and instruction compliance, removing ambiguous, overlapping or contradictory criteria.",
        "Evaluate multimodal, multi-document reasoning across structural, architectural, MEP and geotechnical drawings, reports, specifications and calculations, and flag discrepancies between sources.",
        "Verify numerical answers for unit consistency, rounding, tolerances and calculation logic; identify hallucinations, unsupported assumptions and inconsistencies.",
        "Review Python and computational outputs of engineering calculations, diagnose automated quality-validation failures and revise tasks from evaluator feedback.",
      ],
      skills: ["Task authoring", "Rubric design", "Multimodal evaluation", "Numerical verification", "Reasoning-error detection", "Python output review"] },
    { phase: "eng", company: "Tata Projects", title: "Assistant Manager – Engineering", period: "2025 – 2026", where: "Gujarat, India",
      summary: "Civil and structural BIM coordination on a semiconductor fab project.",
      duties: [
        "Coordinated civil and structural BIM deliverables for a semiconductor fab project in Dholera, Gujarat.",
        "Reviewed structural drawings and models before issue and helped resolve clashes between design and site teams.",
        "Planned and tracked drawing-package progress across cross-functional teams.",
      ],
      projects: ["Semiconductor fab, Dholera, Gujarat"],
      skills: ["BIM deliverable coordination", "Drawing and model review", "Clash resolution", "Package progress tracking"] },
    { phase: "eng", company: "Assystem India", title: "Senior CAD Designer – BIM, Ports & Onshore", period: "2024 – 2025", where: "Chennai, India",
      summary: "Structural CAD and BIM drawings for port and onshore infrastructure.",
      duties: ["Produced and checked 2D/3D structural CAD and BIM drawings for port and onshore infrastructure projects in India, the Maldives and France, working with multi-discipline teams."],
      projects: ["Port and onshore infrastructure: India, the Maldives, France"],
      skills: ["AutoCAD", "Revit", "2D/3D structural CAD", "BIM drawings"] },
    { phase: "eng", company: "Hadrian Solutions", title: "CAD Team Lead – Structural Detailing", period: "2023 – 2024", where: "Chennai, India",
      summary: "Led a team of eight CAD technicians delivering rebar and shop drawings for German structural projects.",
      duties: [
        "Responsible for task allocation, deadlines, QA/QC and the final check before drawings went to clients.",
        "Trained the team, and six to seven drafters in a second office, on SOFiCAD and detailing standards.",
      ],
      achievements: ["Produced pilot drawings in SOFiCAD that helped win a new Swiss client and follow-on work."],
      leadership: "Team of eight CAD technicians; QA/QC and delivery schedules; training in two offices.",
      skills: ["SOFiCAD", "Rebar and shop drawings", "QA/QC", "Task allocation", "Training"] },
    { phase: "eng", company: "Estatika GmbH", title: "Rebar & Formwork Detailer", period: "2021 – 2023", where: "Remote, Germany",
      summary: "Reinforcement and formwork drawings for German concrete projects.",
      duties: [
        "Produced reinforcement and formwork drawings for German residential and industrial concrete projects to DIN 1045 / Eurocode 2, with bar bending schedules and steel lists from engineers' calculations.",
        "Worked in a remote detailing team, splitting packages and cross-checking each other's drawings and revisions before issue.",
      ],
      projects: ["German residential and industrial concrete projects"],
      skills: ["DIN 1045", "Eurocode 2", "Bar bending schedules", "Peer cross-checking"] },
    { phase: "eng", company: "ENOIA", legal: "Enoia Babcock Borsig", title: "Senior CAD Draftsman / Checker", period: "2020 – 2021", projectsIn: "UK and Dubai projects",
      summary: "Checking rebar and structural drawings for UK and Dubai projects.",
      duties: ["Checked rebar and structural drawings for UK and Dubai projects.", "Built Excel rebar calculation sheets to BS 8666."],
      skills: ["BS 8666", "Excel", "Drawing checking"] },
    { phase: "eng", company: "Tata Projects", title: "Senior Engineer – Rebar Detailing", period: "2019 – 2020", projectsIn: "EPC infrastructure and industrial projects",
      summary: "Rebar drawings and schedules for EPC infrastructure and industrial projects.",
      duties: ["Rebar drawings and schedules to IS 456 / IS 2502 for EPC infrastructure and industrial projects."],
      skills: ["IS 456", "IS 2502", "Rebar schedules"] },
    { phase: "eng", company: "CAD-Eploy", legal: "CAD-Eploy Engineering", title: "Associate Rebar Detailer", period: "2018 – 2019", projectsIn: "US and Canadian buildings",
      summary: "Reinforcement detailing for US and Canadian buildings.",
      duties: ["Reinforcement detailing and schedules for US and Canadian buildings to ACI / CRSI standards."],
      skills: ["ACI", "CRSI", "Reinforcement detailing"] },
    { phase: "eng", company: "C-Tech", legal: "C-Tech RC Design", title: "CAD Technician / Rebar Detailer", period: "2015 – 2018", projectsIn: "Dubai and UK building projects",
      summary: "Where it started: structural and reinforcement drawings.",
      duties: ["Structural and reinforcement drawings for Dubai and UK building projects."],
      skills: ["Structural drawings", "Reinforcement drawings"] },
  ],
};

export const workedWith = {
  label: "Experience built with",
  names: ["micro1", "Tata Projects", "Assystem", "Hadrian Solutions", "Estatika", "ENOIA", "CAD-Eploy", "C-Tech"],
};

export const about = {
  tag: "About",
  lead: "I",
  text:
    "bring over a decade of BIM/CAD Engineering experience into the world of artificial intelligence. Today, I work at the intersection of engineering, AI evaluation and digital technology, combining technical precision with human judgment to build more reliable, practical and intelligent systems.",
  button: { label: "See my work", href: "#work" },
};

export const expertise = {
  index: "02",
  label: "Expertise",
  titleLines: ["Engineering precision.", "AI intelligence."],
  body: [
    "I work at the intersection of structural engineering, artificial intelligence and digital technology.",
    "My expertise spans AI evaluation, reasoning assessment, human feedback, structural drafting, reinforcement detailing, BIM coordination and engineering quality assurance.",
    "With over a decade of engineering experience, team leadership and hands-on AI evaluation, I focus on building practical solutions to complex, real-world problems.",
  ],
  button: { label: "View LinkedIn", href: "https://www.linkedin.com/in/datshin-abinanth-raj-n-h-a09144176/" },
  list: ["AI Evaluation", "Human Data", "Structural CAD", "Rebar Detailing", "BIM", "Quality Assurance", "Team Leadership", "Engineering AI"],
};

export const howIWork = {
  index: "03",
  label: "How I work",
  titleA: "A decade of engineering.",
  titleB: "A mindset built for what's next.",
  aside: "(My process is as easy as 1… 2… 3…)",
  avatar: "/media/avatar-datshin.webp",
  avatarAlt: "Datshin Abinanth Raj, black-and-white portrait",
  items: [
    { n: "01.", title: "Understand the problem.", text: "Every great solution starts with understanding the problem. Whether reviewing an engineering drawing or evaluating an AI response, I establish the requirements, examine the evidence and define what success looks like before taking action." },
    { n: "02.", title: "Challenge assumptions.", text: "I look beyond the obvious answer. I challenge assumptions, verify calculations, examine reasoning and test edge cases to identify weaknesses before they become real-world problems." },
    { n: "03.", title: "Make quality repeatable.", text: "Quality should never depend on chance. I turn individual findings into clear standards, structured evaluation criteria and practical workflows that help teams deliver consistent, reliable results." },
  ],
};

export const profile = {
  index: "04",
  label: "Profile",
  titleA: "Engineer by training.",
  titleB: "Builder by mindset.",
  paras: [
    "For more than a decade, my work revolved around details most people would never notice. A misplaced dimension, a missing reinforcement bar or a drawing that didn't agree with the schedule.",
    "Today, I bring that same precision to artificial intelligence, evaluating model reasoning, identifying weaknesses and improving the reliability of intelligent systems.",
    "Based in Helsinki, I work at the intersection of engineering, human judgment and AI. My ambition is to turn complex challenges into practical, reliable technology that creates meaningful real-world impact.",
  ],
  button: { label: "Say hello", href: "mailto:abinanth28@gmail.com" },
  image: "/art/frame.webp",
  imageAlt: "David with the Head of Goliath, Caravaggio, 1610 (public domain)",
};

// Each card: title + number (top), statement / expertise / tools (middle), explanation (bottom).
export const eras = {
  index: "05",
  label: "Before and after AI",
  before: {
    a: "BEFORE",
    b: "// AI",
    cards: [
      { n: "[01]", title: "DRAWN TO DETAIL.", stat: "10+ YEARS", area: "STRUCTURAL CAD & DETAILING", tools: "AutoCAD · CADS RC · RebarCAD · SOFiCAD",
        text: "Produced structural drawings and reinforcement details for international engineering projects, translating design requirements into clear construction documentation." },
      { n: "[02]", title: "CHECKED TWICE.", stat: "QUALITY ASSURANCE", area: "DRAWINGS & BAR BENDING SCHEDULES", tools: "AutoCAD · Excel · CADS RC · RebarCAD",
        text: "Reviewed reinforcement details, drawing revisions, schedules and technical documentation for consistency and accuracy." },
      { n: "[03]", title: "LED THE TEAM.", stat: "ENGINEERING DELIVERY", area: "TEAM COORDINATION", tools: "SOFiCAD · AutoCAD · Excel",
        text: "Coordinated engineering deliverables, reviewed technical outputs and supported team members in maintaining consistent drawing quality." },
      { n: "[04]", title: "CONNECTED INFORMATION.", stat: "BIM", area: "DIGITAL ENGINEERING", tools: "Tekla Structures · Revit · Navisworks",
        text: "Worked with engineering information and digital coordination workflows while developing my understanding of BIM-based project delivery." },
    ],
  },
  after: {
    a: "AFTER",
    b: "// AI",
    cards: [
      { n: "[01]", title: "EVALUATE MODELS.", stat: "AI EVALUATION", area: "HUMAN FEEDBACK", tools: "Rubrics · Reasoning · Evidence · Quality Review",
        text: "Author and review engineering-related AI evaluation tasks, assess response quality and identify reasoning failures while protecting confidential client information." },
      { n: "[02]", title: "BUILD TOOLS.", stat: "PYTHON", area: "QUALITY ENGINEERING", tools: "Python · pytest · pandas · Streamlit · SQLite",
        text: "Develop practical evaluation tools for response scoring, annotation quality, evidence checking and human review workflows." },
      { n: "[03]", title: "HUMAN DATA QUALITY.", stat: "HUMAN-IN-THE-LOOP", area: "REVIEW & VALIDATION", tools: "Agreement · Accuracy · Review Queues · Quality Metrics",
        text: "Explore how automated validation and structured human review can improve the reliability of AI training and evaluation datasets." },
      { n: "[04]", title: "RESEARCH THE FUTURE.", stat: "AI + BIM", area: "HELSINKI, FINLAND", tools: "Technology · Organisation · Environment",
        text: "Investigating the adoption of artificial intelligence in BIM workflows in Finland through my ongoing academic thesis research." },
    ],
  },
};

export const categories = {
  A: "Human Data Quality & Evaluation",
  B: "Applied AI Builds",
  C: "Ventures",
};

// status: completed | prototype | demo | research | concept | experience | prelaunch | showcase
export const statusLabel = {
  completed: "Completed",
  prototype: "Prototype in testing",
  demo: "Working demo",
  research: "Research in progress",
  concept: "Concept",
  experience: "Professional experience",
  prelaunch: "Pre-launch",
  showcase: "Showcase project",
  live: "Live website",
};

// Every claim below was checked against the repository or supplied by Datshin (see report).
export const work = {
  index: "07",
  label: "Selected work",
  title: "Selected Work",
  sub: "Ten projects across human data quality, applied AI and my own ventures. Each one is labelled for what it is.",
  panel: "Projects",
  projects: [
    { name: "PulseTrace", cat: "B", status: "demo", img: "/art/work-01.webp", alt: "The Cardsharps, Caravaggio, 1594 (public domain)",
      problem: "Can blood-flow signals in a face video help flag a possible deepfake for human review?",
      text: "A screening aid that reads remote photoplethysmography (rPPG) signals from the forehead and cheeks and checks whether they share one consistent pulse. It gives a score and a human-review band, not a forensic verdict.",
      features: ["Face and skin-region tracking", "Pulse agreement and frequency checks", "Evidence breakdown per signal", "42 automated tests; lint and security checks in CI"],
      note: "Accuracy 1.00 on 30 synthetic benchmark clips shows the pipeline works as designed, not accuracy on real deepfakes. Next step: FaceForensics++.",
      stack: ["Python", "NumPy", "SciPy", "OpenCV", "Matplotlib", "Streamlit", "pytest"],
      href: "https://github.com/DatshinAbinanthRaj/pulsetrace-rppg-deepfake-screening" },
    { name: "LLM Evaluation Engine", cat: "A", status: "demo", img: "/art/work-02.webp", alt: "The School of Athens, Raphael, 1511 (public domain)",
      problem: "How do you turn reviewer ratings and automated checks into a fair, repeatable pass or fail for each model response?",
      text: "Scores LLM responses against a weighted rubric, combines human ratings with automated checks and writes a model comparison report.",
      features: ["Weighted rubric with critical criteria", "Automated checks for forbidden content and refusals", "Seeded bootstrap for head-to-head comparisons", "38 automated tests"],
      stack: ["Python (standard library)", "pytest"],
      href: "https://github.com/DatshinAbinanthRaj/AI-Projects-by-Datshin/tree/main/projects/hdm-003-llm-response-evaluation-scoring-engine" },
    { name: "Annotation QC Dashboard", cat: "A", status: "demo", img: "/art/work-03.webp", alt: "The Anatomy Lesson of Dr Nicolaes Tulp, Rembrandt, 1632 (public domain)",
      problem: "Which annotators and batches need a closer look before their labels reach a training set?",
      text: "A dashboard that measures gold accuracy and peer agreement per annotator, with confidence intervals, and flags who needs review.",
      features: ["Gold accuracy with Wilson confidence intervals", "Pairwise agreement and disputed items", "Adjustable thresholds", "Markdown report export"],
      stack: ["Python", "pandas", "Streamlit", "Plotly", "pytest"],
      href: "https://github.com/DatshinAbinanthRaj/AI-Projects-by-Datshin/tree/main/projects/hdm-002-annotation-quality-control-dashboard" },
    { name: "Human-in-the-Loop Rebar QA", cat: "A", status: "demo", img: "/art/work-04.webp", alt: "Saint Jerome Writing, Caravaggio, 1606 (public domain)",
      problem: "How can software check a bar bending schedule without taking the final decision away from a person?",
      text: "Rule-based checks on bar bending schedule rows, with each finding routed to auto-accept, auto-flag, human review or QA sampling.",
      features: ["Cut-length and stock-length checks", "Review queue with recorded decisions", "SQLite audit trail", "28 automated tests"],
      stack: ["Python", "SQLite", "pytest"],
      href: "https://github.com/DatshinAbinanthRaj/AI-Projects-by-Datshin/tree/main/projects/hdm-001-human-in-the-loop-rebar-qa" },
    { name: "AI Evaluation Portfolio", cat: "A", status: "completed", img: "/art/work-05.webp", alt: "The Calling of Saint Matthew, Caravaggio, 1600 (public domain)",
      problem: "What small, testable tools does everyday AI evaluation work actually need?",
      text: "Twelve small tools for checking model output and evaluation data, each with its own tests and a demo run.",
      features: ["Evidence spans and numeric answers", "Annotation agreement and pairwise preference", "Dataset leakage and agent trace audits", "Regression gate and human review queue"],
      stack: ["Python", "unittest"],
      href: "https://github.com/DatshinAbinanthRaj/ai-evaluation-portfolio" },
    { name: "DraftingHelpBot", cat: "B", status: "completed", img: "/art/work-06.webp", alt: "The Astronomer, Johannes Vermeer, 1668 (public domain)",
      problem: "Can a simple chatbot answer drafting-office questions such as the status of a drawing?",
      text: "A Dialogflow ES agent built for Haaga-Helia's Applied Artificial Intelligence course, with a greeting intent and a drawing-status intent that reads back the drawing number.",
      features: ["Greeting and drawing-status intents", "Parameter extraction for drawing numbers", "Dialogflow Messenger demo page"],
      stack: ["Dialogflow ES", "HTML"],
      href: "https://github.com/DatshinAbinanthRaj/draftinghelpbot" },
    { name: "Bluff Club", cat: "B", status: "showcase", img: "/art/work-07.webp", alt: "Pollice Verso, Jean-Léon Gérôme, 1872 (public domain)",
      problem: "A Handshake AI Skills Studio challenge, October 2026.",
      text: "Built with ChatGPT for the challenge and approved for the Handshake Showcase on 31 October 2026.",
      features: ["Built in October 2026", "Approved for the Handshake Showcase"],
      stack: ["ChatGPT"] },
    { name: "HappyVerse Summit", cat: "B", status: "live", img: "/art/work-08.webp", alt: "The Night Watch, Rembrandt, 1642 (public domain)",
      problem: "HappyVerse Summit Finland needed an event website.",
      text: "I built happyversesummit.com as AI Tech Team Lead for HappyVerse Summit Finland, April to June 2026.",
      features: ["Event website", "Built April to June 2026"],
      stack: ["Lovable", "Supabase"],
      live: "https://happyversesummit.com" },
    { name: "Tarkento", cat: "C", status: "prelaunch", img: "/art/work-09.webp", alt: "A Philosopher Lecturing on the Orrery, Joseph Wright of Derby, 1766 (public domain)",
      problem: "A mismatch between reinforcement drawings and the bar bending schedule can mean steel cut wrong before anyone notices.",
      text: "My Helsinki engineering venture for reinforcement detailing and BBS checking. Software compares drawings and schedules with written, deterministic rules; a reinforcement expert reviews every finding. The checking software is still in testing and the website is not launched yet.",
      features: ["BBS check against drawings", "Detailing packages", "Every finding traced to a rule, a sheet and a schedule row"],
      stack: ["Python (static site build)", "HTML · CSS · JavaScript", "Cloudflare Pages", "Cloudflare Turnstile", "Resend"] },
    { name: "Tyrvel", cat: "C", status: "prototype", img: "/art/work-10.webp", alt: "An Experiment on a Bird in the Air Pump, Joseph Wright of Derby, 1768 (public domain)",
      problem: "Companies deploying customer-facing AI agents need evidence that the agents are accurate, safe and honest in the languages their customers use.",
      text: "My AI company. Its engine, AgentProof (v0.5), runs scripted customer conversations in Finnish, Swedish and English, scores them on ten dimensions and exports a sheet so a fluent human reviewer can overrule automated scores. Technical evidence only, not a certification.",
      features: ["Ten scoring dimensions, including EU AI Act Article 50 disclosure", "Human review export and import", "HTML report and JSON summary", "19 automated tests"],
      stack: ["Python", "Pydantic", "Jinja2", "httpx", "pytest", "GitHub Actions"] },
  ],
};

export const rules = {
  index: "08",
  label: "Work rules",
  marquee: "WORK RULES",
  intro: "17 principles I work by. Inspired by people I admire.",
  introLines: ["17 principles I work by.", "Inspired by people I admire."],
  note: "These are my personal working principles, inspired by people I admire. They are not quotations or endorsements.",
  // person: who inspired the rule; title verified Dec 2026 (sources in the delivery report)
  list: [
    { t: "START WITH THE RIGHT QUESTION.", p: "Sundar Pichai", r: "CEO, Google and Alphabet" },
    { t: "LOOK BEYOND THE FIRST ANSWER.", p: "Aravind Srinivas", r: "Co-founder and CEO, Perplexity" },
    { t: "BUILD THINGS THAT LAST.", p: "Shiv Nadar", r: "Founder, HCL" },
    { t: "UNDERSTAND THE PROBLEM DEEPLY.", p: "Sridhar Vembu", r: "Co-founder and Chief Scientist, Zoho" },
    { t: "STAY GROUNDED AS YOU GROW.", p: "Thalapathy Vijay", r: "Chief Minister of Tamil Nadu; actor" },
    { t: "QUESTION EVERY ASSUMPTION.", p: "Elon Musk", r: "Founder and CEO, SpaceX" },
    { t: "BUILD FOR REAL PEOPLE.", p: "Sam Altman", r: "CEO, OpenAI" },
    { t: "PUT SAFETY INTO THE DESIGN.", p: "Dario Amodei", r: "Co-founder and CEO, Anthropic" },
    { t: "MAKE QUALITY A HABIT.", p: "Tim Cook", r: "Executive Chairman, Apple" },
    { t: "THINK BEYOND THE CURRENT SCALE.", p: "Mark Zuckerberg", r: "Founder and CEO, Meta" },
    { t: "PRACTISE THE FUNDAMENTALS.", p: "Sachin Tendulkar", r: "Former Indian cricketer" },
    { t: "BUILD WITH LONG-TERM VISION.", p: "Adityaram", r: "Founder, Adityaram Group" },
    { t: "STAY HUMBLE. KEEP LEARNING.", p: "Rajinikanth", r: "Actor" },
    { t: "CHECK THE EVIDENCE.", p: "Aravind Srinivas", r: "Co-founder and CEO, Perplexity" },
    { t: "KEEP HUMAN JUDGEMENT IN THE LOOP.", p: "Dario Amodei", r: "Co-founder and CEO, Anthropic" },
    { t: "LEAD BY EXAMPLE.", p: "Sundar Pichai", r: "CEO, Google and Alphabet" },
    { t: "LEAVE THE WORK BETTER THAN YOU FOUND IT.", p: "Sachin Tendulkar", r: "Former Indian cricketer" },
  ],
};

export const story = {
  index: "09",
  label: "Good work begins with better questions",
  title: "Good work begins with better questions.",
  titleLines: ["Good work begins", "with better questions."],
  paras: [
    "In structural engineering, even a small discrepancy can have significant consequences. A misplaced dimension, an incorrect reinforcement detail or a drawing that doesn't match its bar bending schedule can turn into an expensive mistake.",
    "For over a decade, I learned to identify these problems before they reached the construction site. Precision wasn't optional. It was a responsibility.",
    "Today, I bring that same discipline to artificial intelligence. I examine how models reason, verify their responses against supporting evidence and identify failures before they become real-world problems.",
    "The technology may have changed, but my approach remains the same:",
  ],
  closing: "Question assumptions. Verify the evidence. Never compromise on quality.",
  signature: "Datshin",
  image: "/art/story.webp",
};

export const faq = {
  index: "10",
  label: "FAQ",
  titleA: "You've got questions.",
  titleB: "I've got answers.",
  // `html` answers are trusted site copy (links to GitHub and the Certifications page).
  items: [
    { q: "What opportunities am I open to?", a: "I'm interested in opportunities across AI evaluation, AI operations, human data operations, quality assurance, BIM, structural CAD and engineering technology. I'm open to on-site, hybrid and remote roles, including relocation anywhere in Finland." },
    { q: "Where am I based?", a: "I'm based in Helsinki, Finland, and open to international opportunities. I work professionally in English, speak Tamil natively and am actively developing my Finnish language skills." },
    { q: "What's my educational background?", html: '<ul class="faq-list"><li><a href="/certifications">BBA with an IT Specialisation</a>, Haaga-Helia University of Applied Sciences (expected spring 2027).</li><li><a href="/certifications">Undergraduate Certificate of Completion in Computer Science</a>, Golden Gate University, USA (2025, 30 US academic credits).</li><li><a href="/certifications">Diploma in Civil Engineering</a> (2015).</li></ul>' },
    { q: "Can I explore your projects?", html: 'Absolutely. My public projects, technical implementations and available documentation can be explored on <a href="https://github.com/DatshinAbinanthRaj" target="_blank" rel="noopener">GitHub</a> and through this portfolio. Proprietary and client-confidential work remains private.' },
  ],
};

export const footer = {
  ask: "WANT TO TALK?",
  cta: "HERE",
  wordmark: "datshin",
};
