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
  site: "https://www.datshinabinanth.com",
  positioning: "AI Evaluation | Engineering Technology | BIM & Digital Transformation",
  description:
    "Datshin Abinanth Raj is a Helsinki-based engineering and AI professional: more than ten years of structural CAD, reinforcement detailing and engineering QA, now working in AI evaluation.",
  year: 2026,
};

export const hero = {
  lines: ["I build with precision.", "I think beyond drawings."],
  intro:
    "I'm Datshin Abinanth Raj, a Helsinki-based engineering and AI professional with over a decade in structural CAD, engineering documentation and quality assurance, now working where engineering meets artificial intelligence.",
};

// "Partners in crime" row: organisations I have worked for (employment, not clients or endorsements).
export const workedWith = {
  label: "Experience built with",
  names: ["micro1", "Tata Projects", "Assystem", "Hadrian Solutions", "Estatika", "ENOIA", "CAD-Eploy", "C-Tech"],
};

export const about = {
  tag: "About",
  lead: "Datshin",
  text:
    "has spent more than a decade with structural drawings, reinforcement details and engineering documentation. Today I bring that same attention to detail to AI evaluation, quality assurance and engineering technology.",
  button: { label: "See my work", href: "#work" },
};

export const expertise = {
  index: "02",
  label: "Expertise",
  title: "I check, detail and build where engineering meets AI.",
  body:
    "AI response evaluation, reasoning review and human feedback. Structural drafting, reinforcement detailing and bar bending schedules to BS 8666, DIN and Eurocode practice. BIM workflows and model coordination. Drawing verification and structured QA. Leading a detailing team of eight and training drafters. And a growing set of small, tested tools that put AI to work on engineering problems.",
  button: { label: "View LinkedIn", href: "https://www.linkedin.com/in/datshin-abinanth-raj-n-h-a09144176/" },
  list: ["AI Evaluation", "Human Data", "Structural CAD", "Rebar Detailing", "BIM", "Quality Assurance", "Team Leadership", "Engineering AI"],
};

export const howIWork = {
  index: "03",
  label: "How I work",
  titleA: "Ten years of drawings",
  titleB: "taught me this.",
  aside: "(My process is as easy as 1… 2… 3…)",
  avatar: "/art/avatar.webp",
  items: [
    { n: "01", title: "One Source", text: "Every drawing, schedule and model has to agree. I trace each value back to where it came from, whether it sits in a rebar schedule or in an AI model's answer." },
    { n: "02", title: "Two Checks", text: "Nothing leaves my desk unchecked. On drawings that meant a second review. In AI evaluation it means a clear rubric, the quoted evidence and a reason for every score." },
    { n: "03", title: "Three Questions", text: "Is it right? Can we prove it? Who decides? Tools can flag and sort, but a qualified person makes the call. I build my AI tools around that rule." },
  ],
};

export const profile = {
  index: "04",
  label: "Profile",
  titleA: "Engineer by training.",
  titleB: "Evaluator by choice.",
  paras: [
    "I started in 2015 as a junior structural draftsman in India, drawing reinforced concrete for projects in Dubai and the UK.",
    "Since then I've detailed, checked and coordinated structures for projects in India, Germany, the UK, the UAE, the Maldives, France, the US and Canada, and led a detailing team of eight.",
    "In January 2026 I moved to Helsinki. I study Business Information Technology at Haaga-Helia and work as an AI trainer at micro1.",
  ],
  button: { label: "Say hello", href: "mailto:abinanth28@gmail.com" },
  image: "/art/frame.webp",
  imageAlt: "David with the Head of Goliath, Caravaggio, 1610 (public domain)",
};

export const eras = {
  index: "05",
  label: "Before and after AI",
  before: {
    a: "BEFORE",
    b: "// AI",
    cards: [
      { n: "[01]", title: "DRAWN TO DETAIL.", text: "Ten years of structural CAD and reinforcement detailing in AutoCAD, Revit and SOFiCAD, for projects across eight countries." },
      { n: "[02]", title: "CHECKED TWICE.", text: "Bar bending schedules and drawing checks to BS 8666, DIN and Eurocode practice. Rebar details had to match the schedule, line by line." },
      { n: "[03]", title: "LED THE TEAM.", text: "Team leader at Hadrian Solutions: led eight to ten detailers, won a Swiss client with SOFiCAD pilot drawings and trained drafters on rebar standards." },
    ],
  },
  after: {
    a: "AFTER",
    b: "// AI",
    cards: [
      { n: "[01]", title: "EVALUATE MODELS.", text: "AI trainer at micro1 since March 2026: authoring and reviewing engineering reasoning tasks and rubrics for AI training. Client work stays confidential." },
      { n: "[02]", title: "BUILD TOOLS.", text: "Open, tested Python tools for evaluation and QA: evidence checks, annotation agreement, human-data KPIs and rule-based schedule validation." },
      { n: "[03]", title: "STUDY ADOPTION.", text: "My bachelor's thesis at Haaga-Helia asks why some Finnish AEC firms bring AI into everyday BIM work while others stay at pilot stage." },
    ],
  },
};

// status: completed | prototype | demo | research | concept | experience
export const statusLabel = {
  completed: "Completed",
  prototype: "Prototype in testing",
  demo: "Working demo",
  research: "Research in progress",
  concept: "Concept",
  experience: "Professional experience",
};

export const work = {
  index: "06",
  label: "Selected work",
  title: "Selected Work",
  sub: "Four pieces of work, each labelled for what it is: a prototype, a working demo, research or professional experience.",
  panel: "Datshin",
  projects: [
    { name: "StructReview AI", status: "prototype", img: "/art/sprint-1.webp", alt: "The Calling of Saint Matthew, Caravaggio",
      text: "Reads rebar callouts on RC drawing PDFs and reconciles them with bar bending schedules. Rules decide every finding, with its evidence, and a reviewer accepts or rejects each one. Tested on synthetic cases only; private repository." },
    { name: "RebarQA and Evaluation Tools", status: "demo", img: "/art/sprint-2.webp", alt: "Saint Jerome Writing, Caravaggio", href: "https://github.com/DatshinAbinanthRaj/AI-Projects-by-Datshin",
      text: "Rule-based bar bending schedule validation with a human review queue, plus twelve small tested tools for checking model output and an annotation quality dashboard. All on synthetic or simulated data, with automated tests." },
    { name: "AI in BIM, Finland", status: "research", img: "/art/sprint-3.webp", alt: "Pollice Verso, Jean-Léon Gérôme",
      text: "My bachelor's thesis at Haaga-Helia: a qualitative interview study, framed by the TOE framework, on why some Finnish AEC firms bring AI into everyday BIM work while others stay at pilot stage. Interviews planned for spring 2027." },
    { name: "Engineering Years", status: "experience", img: "/art/sprint-4.webp", alt: "The Cardsharps, Caravaggio",
      text: "2015 to 2025: structural CAD, BIM and reinforcement detailing for C-Tech, CAD-Eploy, Tata Projects, Enoia, Estatika, Hadrian Solutions and Assystem, including leading a detailing team of eight. No client drawings are shown." },
  ],
};

export const rules = {
  index: "07",
  label: "Work rules",
  marquee: "WORK RULES",
  intro:
    "Every drawing office has a list pinned somewhere near the plotter: check the revision, check the scale, check it again. These are the rules I keep, from ten years of engineering documentation and my work in AI evaluation. Hover over or tap each one to see the painting I pair with it.",
  list: [
    "CHECK THE SOURCE.",
    "SHOW YOUR EVIDENCE.",
    "A FLAG IS A QUESTION, NOT A VERDICT.",
    "DRAW IT ONCE. DRAW IT RIGHT.",
    "IF THE NUMBERS DON'T ADD UP, STOP.",
    "KNOW WHICH STANDARD APPLIES.",
    "AUTOMATE THE BORING PART, NOT THE JUDGEMENT.",
    "KEEP A HUMAN IN THE LOOP.",
    "WRITE IT DOWN SO THE NEXT PERSON CAN CHECK IT.",
    "TEST BEFORE YOU TRUST.",
    "MEASURE TWICE. SUBMIT ONCE.",
    "NEVER CLAIM WHAT YOU CAN'T SHOW.",
    "TRAIN THE TEAM, NOT JUST THE TOOL.",
    "SMALL DETAILS ADD UP.",
    "SHARE WHAT YOU KNOW.",
    "STAY CURIOUS. LEARN THE LANGUAGE.",
    "LOOK AT IT FROM EVERY ANGLE.",
  ],
};

export const story = {
  index: "08",
  label: "Good work begins with better questions",
  title: "Good work begins with better questions.",
  titleLines: ["Good work begins", "with better questions."],
  paras: [
    "On a reinforced concrete project, every bar on the drawing has to appear in the bar bending schedule with the same mark, diameter, shape and length.",
    "The drawing is made by one person, the schedule often by another, and the site only sees what reaches it. One mismatch can mean a bar cut, bent and delivered wrong before anyone notices.",
    "For more than ten years my job was to stop that from happening: read the drawing, read the schedule, and check that both tell the same story.",
    "Today I bring the same discipline to AI. A model's answer is the drawing; the evidence behind it is the schedule. My work is to check that they agree, flag where they don't, and leave a clear record for the person who decides.",
    "It always comes down to the same few ingredients: the source, the evidence, a clear rubric and…",
  ],
  button: { label: "Datshin", href: "#contact" },
  image: "/art/story.webp",
};

export const faq = {
  index: "09",
  label: "FAQ",
  titleA: "You've got questions.",
  titleB: "I've got answers.",
  items: [
    { q: "What roles am I open to?", a: "Full-time roles in AI evaluation, human data operations, AI operations or engineering technology. I'm based in Helsinki and open to opportunities anywhere in Finland: on-site, hybrid, remote or with relocation." },
    { q: "Where am I based?", a: "Helsinki, Finland, since January 2026. I work in English, speak Tamil natively and I'm learning Finnish." },
    { q: "What's my education?", a: "BBA in Business Information Technology at Haaga-Helia (in progress, spring 2027), an Undergraduate Certificate of Completion in Computer Science from Golden Gate University (30 US academic credits) and a Diploma in Civil Engineering (2015)." },
    { q: "Can I see the code?", a: "Yes. My public projects, with their tests, are on GitHub. StructReview AI and anything under client agreements stay private." },
  ],
};

export const footer = {
  ask: "WANT TO TALK?",
  cta: "HERE",
  wordmark: "datshin",
};
