/**
 * PROFILE DATA — edit this file to update the website.
 * Every fact here comes from Datshin's own statements, CV or public GitHub.
 * Rule: never add numbers, clients or results you cannot back up.
 * Items still to confirm are listed in docs/REVIEW.md.
 */

export const site = {
  url: 'https://datshinabinanth.com',
  name: 'Datshin Abinanth Raj',
  fullName: 'Datshin Abinanth Raj N H',
  firstName: 'Datshin',
  lastName: 'Abinanth Raj',
  location: 'Helsinki, Finland',
  email: 'abinanth28@gmail.com',
  linkedin: 'https://www.linkedin.com/in/datshin-abinanth-raj-n-h-a09144176',
  github: 'https://github.com/DatshinAbinanthRaj',
  headline: ['Built on engineering.', 'Driven by AI.'],
  role: 'AI Trainer & Structural BIM Specialist',
  intro:
    'Ten years detailing reinforced concrete for projects across Europe, the Middle East, North America and Asia. Now I write and check the tasks that train AI models, and I build evaluation tools in Python.',
  statement:
    'Bridging artificial intelligence, human data operations and the built environment through technical expertise, quality-driven workflows and practical innovation.',
  availability: 'Open to full-time roles · Helsinki or remote',
  resumes: {
    ai: '/resume/Datshin-Abinanth-Raj-AI-Human-Data-Resume.pdf',
    bim: '/resume/Datshin-Abinanth-Raj-BIM-Engineering-Resume.pdf',
  },
};

/** Floating "collaborator cursor" labels. Only skills backed by work or public repos. */
export const cursorLabels = {
  ai: ['LLM Evaluation', 'Human Data', 'Rubric QA', 'Python', 'pytest', 'Annotation QA', 'RL Environments', 'Multimodal Tasks', 'Fairlearn', 'Agent Traces'],
  bim: ['AutoCAD', 'Revit', 'SOFiCAD', 'Navisworks', 'Rebar Detailing', 'BBS', 'Eurocode 2', 'DIN 1045', 'BS 8666', 'Solibri'],
};

/** Hero / achievements counters — each one is traceable (see docs/REVIEW.md). */
export const metrics = [
  { value: 10, suffix: '+', label: 'Years in structural detailing', note: '2015 – 2025, eight engineering roles' },
  { value: 8, suffix: '', label: 'Countries of project work', note: 'UAE, UK, US, Canada, India, Germany, Maldives, France' },
  { value: 8, suffix: '', label: 'Drafters led as team leader', note: 'Hadrian Solutions, 2023 – 2024' },
  { value: 4, suffix: '', label: 'Design code families', note: 'Eurocode 2, DIN 1045, BS 8666, IS 456 / IS 2502' },
];

export const aiMetrics = [
  { value: 12, suffix: '', label: 'Evaluation tools published', note: 'ai-evaluation-portfolio on GitHub' },
  { value: 215, suffix: '', label: 'Automated tests passing', note: 'Across 6 projects in AI-Projects-by-Datshin' },
  { value: 209, suffix: '', label: 'ECTS credits recorded', note: 'BBA in Business IT, Haaga-Helia' },
];

export type Track = 'ai' | 'bim';

export interface Job {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  track: Track;
  summary: string;
  points: string[];
  tools: string[];
}

/** Newest first. */
export const experience: Job[] = [
  {
    id: 'micro1',
    company: 'micro1',
    role: 'AI Trainer — Engineering Workflows (contract)',
    start: '2026',
    end: 'Present',
    location: 'Remote',
    track: 'ai',
    summary: 'Write and check expert-level material used to train and evaluate AI models in engineering.',
    points: [
      'Author multimodal reasoning tasks built from engineering drawings, documents and data.',
      'Build reinforcement-learning task environments for AI training pipelines.',
      'Apply structural-detailing judgment to decide what a correct, checkable answer looks like.',
    ],
    tools: ['Multimodal tasks', 'RL environments', 'Rubrics', 'Engineering QA'],
  },
  {
    id: 'tata-2025',
    company: 'Tata Projects',
    role: 'Assistant Manager — Civil & Structural',
    start: '2025',
    end: '2025',
    location: 'Dholera, Gujarat, India',
    track: 'bim',
    summary: 'Civil and structural BIM for a semiconductor fabrication facility.',
    points: [
      'Coordinated civil and structural BIM for a semiconductor fab project in Dholera.',
      'Produced mechanical and 2D detail drawings: part drawings, GD&T and bills of materials.',
    ],
    tools: ['Revit', 'Navisworks', 'AutoCAD', 'BIM coordination'],
  },
  {
    id: 'assystem',
    company: 'Assystem India',
    role: 'Senior CAD Designer — BIM, Ports & Onshore',
    start: '2024',
    end: '2025',
    location: 'Chennai, India',
    track: 'bim',
    summary: 'BIM and CAD deliverables for port and onshore infrastructure.',
    points: ['Delivered structural BIM and CAD packages for projects in India, the Maldives and France.'],
    tools: ['Revit', 'AutoCAD', 'Navisworks'],
  },
  {
    id: 'hadrian',
    company: 'Hadrian Solutions',
    role: 'Team Leader — Structural Detailing',
    start: '2023',
    end: '2024',
    location: 'Chennai, India',
    track: 'bim',
    summary: 'Led a structural detailing team delivering German projects.',
    points: [
      'Led a team of 8 drafters in the Chennai office.',
      'Won a Swiss client by producing pilot drawings in SOFiCAD and training the team to deliver them.',
      'Trained 6–7 drafters in the Kerala office on SOFiCAD and rebar standards.',
    ],
    tools: ['SOFiCAD', 'DIN 1045', 'Eurocode 2', 'Team leadership'],
  },
  {
    id: 'estatika',
    company: 'Estatika GmbH',
    role: 'Structural CAD Draftsman',
    start: '2021',
    end: '2023',
    location: 'Germany (remote)',
    track: 'bim',
    summary: 'Formwork and reinforcement drawings for German building projects.',
    points: [
      'Drew formwork and reinforcement plans in SOFiCAD and Allplan to DIN standards.',
      'Worked remotely alongside a German engineering team of about five.',
      'Also produced mechanical 2D drawings to ISO and DIN standards.',
    ],
    tools: ['SOFiCAD', 'Allplan', 'DIN 1045', 'AutoCAD'],
  },
  {
    id: 'enoia',
    company: 'Enoia Babcock Borsig',
    role: 'Senior Draftsperson',
    start: '2020',
    end: '2021',
    location: 'Chennai, India',
    track: 'bim',
    summary: 'Rebar detailing and schedules for UK and Dubai projects.',
    points: [
      'Prepared bar bending schedules to BS 8666 with Excel-based rebar calculations.',
      'Produced mechanical part drawings, GD&T and BOMs to ISO and ANSI standards.',
    ],
    tools: ['AutoCAD', 'BS 8666', 'Excel', 'BBS'],
  },
  {
    id: 'tata-2019',
    company: 'Tata Projects',
    role: 'Senior Engineer — Rebar Detailing',
    start: '2019',
    end: '2020',
    location: 'Hyderabad, India',
    track: 'bim',
    summary: 'Rebar detailing for Indian infrastructure projects.',
    points: ['Detailed reinforcement to Indian Standards (IS 456 / IS 2502).'],
    tools: ['AutoCAD', 'IS 456', 'IS 2502', 'BBS'],
  },
  {
    id: 'cadeploy',
    company: 'CAD-Eploy Engineering',
    role: 'Associate CAD Technician',
    start: '2018',
    end: '2019',
    location: 'Hyderabad, India',
    track: 'bim',
    summary: 'Rebar detailing drawings and schedules for North American projects.',
    points: ['Detailed reinforcement and schedules for projects in the US and Canada.'],
    tools: ['AutoCAD', 'RebarCAD', 'BBS'],
  },
  {
    id: 'ctech',
    company: 'C-Tech RC Design',
    role: 'Junior Structural Draftsman',
    start: '2015',
    end: '2018',
    location: 'Chennai, India',
    track: 'bim',
    summary: 'First role: reinforced concrete drawings and bar bending schedules.',
    points: ['Produced RC detail drawings and bar bending schedules for projects in Dubai and the UK.'],
    tools: ['AutoCAD', 'CADS RC', 'BS 8666', 'BBS'],
  },
];

export type ProjectCategory = 'AI' | 'Human Data' | 'LLM Evaluation' | 'Automation' | 'BIM' | 'Structural Engineering' | 'Research';

export interface Project {
  slug: string;
  title: string;
  kicker: string;
  track: Track;
  type: 'Independent project' | 'Professional work' | 'Course project' | 'Academic research';
  year: string;
  categories: ProjectCategory[];
  short: string;
  tags: string[];
  github?: string;
  link?: string;
  visual: 'pulse' | 'grid' | 'bars' | 'nodes' | 'rebar' | 'wire' | 'section' | 'plan' | 'web' | 'doc';
  study: {
    problem: string;
    objective: string;
    role: string;
    method: string[];
    quality?: string;
    deliverables: string[];
    results?: string[];
    lessons?: string;
    standards?: string[];
  };
}

export const projects: Project[] = [
  {
    slug: 'pulsetrace',
    title: 'PulseTrace',
    kicker: 'Deepfake screening from facial blood flow',
    track: 'ai',
    type: 'Independent project',
    year: '2026',
    categories: ['AI', 'Automation'],
    short: 'Checks whether the forehead and both cheeks share one heartbeat. Real faces usually do; many generated faces do not.',
    tags: ['Python', 'Computer vision', 'rPPG', 'Human review'],
    github: 'https://github.com/DatshinAbinanthRaj/pulsetrace-rppg-deepfake-screening',
    visual: 'pulse',
    study: {
      problem: 'Deepfake detectors are often black boxes. A reviewer needs to know why a clip was flagged, and when the tool should not decide at all.',
      objective: 'Build a readable screening aid based on remote photoplethysmography (rPPG), inspired by Intel FakeCatcher.',
      role: 'Sole author: signal pipeline, scoring, web UI, CLI and evaluation harness.',
      method: [
        'Track the face and sample skin pixels on the forehead and both cheeks.',
        'Extract a pulse signal per region (green channel, POS or CHROM) and band-pass to 42–240 BPM.',
        'Score five kinds of evidence: pulse strength, BPM agreement, correlation, coherence and stability.',
      ],
      quality: 'Returns LIKELY_REAL, LIKELY_FAKE, NEEDS_REVIEW or INCONCLUSIVE, with plain-language reasons, so uncertain clips go to a human queue instead of getting a guess.',
      deliverables: ['Python package', 'Web UI with reviewer labelling', 'CLI and webcam mode', 'Evaluation harness with a human-review queue'],
      lessons: 'Hand-weighted, auditable features were chosen because no licensed deepfake training set was available. Scores need validation on real benchmark data before any production use.',
    },
  },
  {
    slug: 'ai-evaluation-toolkit',
    title: 'AI Evaluation Toolkit',
    kicker: '12 tools for checking AI and annotation output',
    track: 'ai',
    type: 'Independent project',
    year: '2026',
    categories: ['AI', 'LLM Evaluation', 'Human Data', 'Automation'],
    short: 'Evidence-span checks, numeric answer checks, annotator agreement, preference reports, leakage checks and agent trace audits.',
    tags: ['Python', 'Standard library', 'Cohen kappa', 'JSON'],
    github: 'https://github.com/DatshinAbinanthRaj/ai-evaluation-portfolio',
    visual: 'grid',
    study: {
      problem: 'Many evaluation checks are done by hand: does the quote exist in the source, does the number match after unit conversion, do two annotators agree?',
      objective: 'Turn recurring evaluation checks into small deterministic tools that anyone can run locally.',
      role: 'Designed and documented all 12 tools, with sample data and tests.',
      method: [
        'Evidence Span Checker and Numeric Answer Checker for factual and numerical verification.',
        'Annotation Agreement, Pairwise Preference Report and Human Review Queue for human data quality.',
        'Dataset Leakage Check, Agent Trace Auditor, Structured Output Validator, Retrieval Ranking Evaluator and Regression Gate for pipeline QA.',
      ],
      quality: 'Standard library only, synthetic sample data, automated tests and a single run_all.py entry point.',
      deliverables: ['12 runnable tools', 'Sample datasets', 'JSON outputs', 'Validation notes'],
    },
  },
  {
    slug: 'human-data-lab',
    title: 'Human Data Management Lab',
    kicker: 'An ongoing series of HDM and rebar-QA projects',
    track: 'ai',
    type: 'Independent project',
    year: '2026',
    categories: ['Human Data', 'LLM Evaluation', 'Automation', 'Structural Engineering'],
    short: 'Six published projects so far, including a human-in-the-loop rebar QA system, an annotation QC dashboard and an automated BBS validator.',
    tags: ['Python', 'pandas', 'Streamlit', 'SQLite', 'pytest'],
    github: 'https://github.com/DatshinAbinanthRaj/AI-Projects-by-Datshin',
    visual: 'bars',
    study: {
      problem: 'Human data teams need tooling for agreement, throughput and quality, and construction data has the same problems.',
      objective: 'Build a growing library of small, tested projects for Human Data Management roles.',
      role: 'Author of each project. Built with AI assistance as a learning and portfolio exercise; all data synthetic or publicly licensed.',
      method: [
        '001 Human-in-the-Loop Rebar QA System (Python, SQLite).',
        '002 Annotation Quality Control Dashboard (pandas, Streamlit, Plotly).',
        '003 LLM Response Evaluation and Scoring Engine.',
        '004 Automated BBS Validator (openpyxl). 005 Human Data Ops KPI Dashboard. 006 Multi-Annotator Agreement Analyzer.',
      ],
      quality: 'Every project ships with tests: 215 passing across the six published projects.',
      deliverables: ['6 projects with docs and tests', 'Project registry (CSV/JSON)', 'Skills matrix'],
      lessons: 'Engineering outputs are prototypes and need engineering review before real use.',
    },
  },
  {
    slug: 'eu-ai-act-fairness-audit',
    title: 'EU AI Act Fairness Audit',
    kicker: 'Can a model never see sex and still be unfair?',
    track: 'ai',
    type: 'Course project',
    year: '2026',
    categories: ['AI', 'Research'],
    short: 'Audited an income-prediction model per group with Fairlearn and tested two mitigation methods.',
    tags: ['Python', 'scikit-learn', 'Fairlearn', 'Responsible AI'],
    github: 'https://github.com/DatshinAbinanthRaj/eu-ai-act-fairness-audit',
    visual: 'nodes',
    study: {
      problem: 'Income prediction stands in for hiring and credit scoring, which are high-risk uses under Annex III of the EU AI Act.',
      objective: 'Test whether removing protected attributes is enough to make a model fair.',
      role: 'Team project (Haaga-Helia, Applied AI). My part: the model, the fairness audit, the mitigation tests and the charts.',
      method: [
        'Logistic regression on the open Adult Census Income dataset.',
        'Per-group audit with Fairlearn.',
        'Compared demographic parity and equalized odds post-processing.',
      ],
      results: [
        '85.2% accuracy overall, but relationship and marital status acted as proxies for sex.',
        'Predicted selection ratio women/men fell to 0.30, below the 0.36 in the data.',
        'Demographic parity raised the ratio to 0.97 but widened the equalized-odds gap to 0.297.',
      ],
      lessons: 'Choosing a definition of "fair" is a governance decision, not a technical one.',
      deliverables: ['Notebook with outputs', 'Results table', 'Charts for the team presentation'],
    },
  },
  {
    slug: 'happyverse-website',
    title: 'HappyVerse Summit Website',
    kicker: 'Event website, built and maintained',
    track: 'ai',
    type: 'Professional work',
    year: '2026',
    categories: ['Automation'],
    short: 'Built happyversesummit.com during a short internship with HappyVerse Summit Finland.',
    tags: ['Lovable', 'Supabase', 'Payments', 'Referrals'],
    link: 'https://happyversesummit.com',
    visual: 'web',
    study: {
      problem: 'The summit needed a website for tickets, referrals and the event agenda.',
      objective: 'Ship a working event site quickly with AI-assisted development tools.',
      role: 'Built the website (April – June 2026).',
      method: ['Built in Lovable with a Supabase backend.', 'Added a payment flow and a referral system.', 'Maintained the Day 1 agenda section.'],
      deliverables: ['happyversesummit.com'],
    },
  },
  {
    slug: 'ai-in-bim-thesis',
    title: 'AI Adoption in BIM Workflows',
    kicker: 'Bachelor’s thesis · ongoing',
    track: 'ai',
    type: 'Academic research',
    year: '2026 – 2027',
    categories: ['Research', 'BIM'],
    short: 'What drives and blocks AI adoption in BIM-based work at Finnish AEC and construction-technology firms.',
    tags: ['Qualitative research', 'TOE framework', 'Interviews', 'BIM'],
    visual: 'doc',
    study: {
      problem: 'AI tools for BIM are spreading, but adoption in Finnish AEC firms is uneven and poorly understood.',
      objective: 'Identify drivers and barriers to AI adoption in BIM-based workflows, using the Technology–Organization–Environment (TOE) framework.',
      role: 'Thesis author, Haaga-Helia University of Applied Sciences.',
      method: ['Semi-structured interviews with professionals at firms operating in Finland.', 'Hybrid deductive–inductive thematic analysis.'],
      deliverables: ['Project plan (in progress)', 'Thesis — planned completion spring 2027'],
      lessons: 'Research is ongoing. No findings are published here.',
    },
  },
  {
    slug: 'semiconductor-fab-bim',
    title: 'Semiconductor Fab BIM',
    kicker: 'Tata Projects · Dholera, India',
    track: 'bim',
    type: 'Professional work',
    year: '2025',
    categories: ['BIM', 'Structural Engineering'],
    short: 'Civil and structural BIM coordination on a semiconductor fabrication facility.',
    tags: ['Revit', 'Navisworks', 'BIM coordination'],
    visual: 'wire',
    study: {
      problem: 'A semiconductor fab packs dense structure and services into tight tolerances, so model coordination matters.',
      objective: 'Deliver coordinated civil and structural BIM for the fab.',
      role: 'Assistant Manager, Civil & Structural.',
      method: ['Civil and structural modelling and coordination.', 'Mechanical and 2D detail drawings with GD&T and BOMs.'],
      deliverables: ['Structural BIM content', 'Coordinated drawings'],
    },
  },
  {
    slug: 'ports-onshore-bim',
    title: 'Ports & Onshore BIM',
    kicker: 'Assystem India · India, Maldives, France',
    track: 'bim',
    type: 'Professional work',
    year: '2024 – 2025',
    categories: ['BIM', 'Structural Engineering'],
    short: 'Structural BIM and CAD packages for port and onshore projects in three countries.',
    tags: ['Revit', 'AutoCAD', 'Navisworks'],
    visual: 'plan',
    study: {
      problem: 'International port and onshore work means different clients, codes and drawing conventions in one team.',
      objective: 'Produce consistent structural BIM and CAD deliverables across projects.',
      role: 'Senior CAD Designer — BIM.',
      method: ['Structural modelling and drawing production.', 'Model review for coordination.'],
      deliverables: ['Structural BIM models', 'CAD drawing packages'],
    },
  },
  {
    slug: 'german-rc-detailing',
    title: 'German RC Detailing',
    kicker: 'Estatika GmbH · remote',
    track: 'bim',
    type: 'Professional work',
    year: '2021 – 2023',
    categories: ['Structural Engineering'],
    short: 'Formwork and reinforcement plans for German building projects, drawn to DIN standards.',
    tags: ['SOFiCAD', 'Allplan', 'DIN 1045', 'Eurocode 2'],
    visual: 'rebar',
    study: {
      problem: 'German reinforcement plans follow strict DIN conventions; each sheet must be buildable and checkable.',
      objective: 'Deliver formwork (Schalplan) and reinforcement (Bewehrungsplan) drawings for German projects.',
      role: 'Structural CAD Draftsman, working remotely with a German engineering team of about five.',
      method: ['Formwork and reinforcement plans in SOFiCAD and Allplan.', 'Reinforcement to DIN 1045 / Eurocode 2.'],
      standards: ['DIN 1045', 'Eurocode 2'],
      deliverables: ['Formwork plans', 'Reinforcement plans and schedules'],
    },
  },
  {
    slug: 'detailing-team-swiss-pilot',
    title: 'Building a Detailing Team',
    kicker: 'Hadrian Solutions · team leader',
    track: 'bim',
    type: 'Professional work',
    year: '2023 – 2024',
    categories: ['Structural Engineering'],
    short: 'Led 8 drafters, won a Swiss client through SOFiCAD pilot drawings, and trained a second office.',
    tags: ['SOFiCAD', 'Team leadership', 'Training', 'DIN'],
    visual: 'section',
    study: {
      problem: 'A new client required SOFiCAD output the team had not produced before.',
      objective: 'Prove capability with pilot drawings, then make the team able to deliver at scale.',
      role: 'Team Leader, Structural Detailing.',
      method: ['Produced the pilot drawings in SOFiCAD myself.', 'Trained the team on SOFiCAD and rebar standards.', 'Trained 6–7 drafters in the Kerala office.'],
      results: ['The Swiss client was won on the strength of the pilot drawings.'],
      standards: ['DIN 1045', 'Eurocode 2'],
      deliverables: ['Pilot drawing set', 'Trained team in two offices'],
    },
  },
  {
    slug: 'uk-rebar-schedules',
    title: 'UK Rebar Schedules',
    kicker: 'Enoia Babcock Borsig · UK & Dubai',
    track: 'bim',
    type: 'Professional work',
    year: '2020 – 2021',
    categories: ['Structural Engineering'],
    short: 'Bar bending schedules to BS 8666 with Excel-based rebar calculations.',
    tags: ['BS 8666', 'AutoCAD', 'Excel', 'BBS'],
    visual: 'bars',
    study: {
      problem: 'Schedules drive fabrication; an error in a shape code or length becomes a wrong bar on site.',
      objective: 'Produce accurate BS 8666 schedules and detail drawings for UK and Dubai projects.',
      role: 'Senior Draftsperson.',
      method: ['Rebar calculations in Excel.', 'Shape codes and schedules to BS 8666.'],
      standards: ['BS 8666'],
      deliverables: ['Bar bending schedules', 'RC detail drawings'],
    },
  },
];

export const education = [
  {
    school: 'Haaga-Helia University of Applied Sciences',
    degree: 'BBA, Business Information Technology — Digital Services',
    period: 'Jan 2026 – expected 2027',
    place: 'Helsinki, Finland',
    status: 'ongoing' as const,
    detail: '209 credits recorded; final grades pending in two courses, then the thesis.',
  },
  {
    school: 'Golden Gate University',
    degree: 'Computer Science coursework — 30 US credits',
    period: '2024 – 2025',
    place: 'California, USA (online)',
    status: 'completed' as const,
    detail: 'Credit-bearing coursework, not a completed degree.',
  },
  {
    school: 'Murugappa Polytechnic College',
    degree: 'Diploma in Civil Engineering',
    period: '2012 – 2015',
    place: 'Chennai, India',
    status: 'completed' as const,
    detail: '',
  },
];

export const certifications = [
  { name: 'Elements of AI', issuer: 'University of Helsinki & MinnaLearn', date: 'Completed', category: 'Artificial intelligence', status: 'completed', url: '' },
  { name: 'Introduction to Agents', issuer: 'Mercor', date: 'Nov 2026', category: 'Artificial intelligence', status: 'completed', url: '' },
  { name: 'buildingSMART openBIM Professional Certification', issuer: 'buildingSMART International', date: 'Planned', category: 'BIM and engineering', status: 'planned', url: '' },
  { name: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', date: 'Planned', category: 'Cloud computing', status: 'planned', url: '' },
  { name: 'Microsoft Azure AI Fundamentals', issuer: 'Microsoft', date: 'Planned', category: 'Cloud computing', status: 'planned', url: '' },
];

export const skills = [
  {
    group: 'AI & LLM evaluation', track: 'ai',
    pro: ['Multimodal reasoning task authoring', 'RL environment authoring', 'Rubric-based evaluation'],
    working: ['Evidence & numeric verification', 'Pairwise preference analysis', 'Agent trace auditing', 'Fairness auditing (Fairlearn)'],
    learning: ['Cloud AI services'],
  },
  {
    group: 'Human data operations', track: 'ai',
    pro: ['Expert data quality review'],
    working: ['Annotation agreement (Cohen kappa)', 'Human review queues', 'Dataset leakage checks', 'Ops KPI dashboards'],
    learning: ['Human Data Management at scale'],
  },
  {
    group: 'Programming & automation', track: 'ai',
    pro: [],
    working: ['Python', 'pandas', 'pytest', 'SQLite', 'Streamlit', 'Jupyter', 'Lovable', 'Supabase', 'Google Workspace + Gemini'],
    learning: ['Robotic process automation', 'Power BI'],
  },
  {
    group: 'BIM & CAD', track: 'bim',
    pro: ['AutoCAD', 'Revit', 'SOFiCAD', 'CADS RC', 'RebarCAD'],
    working: ['Navisworks', 'Solibri', 'ACC / BIM 360', 'Tekla (basic)', 'Allplan (basic)', 'Fusion 360', 'SolidWorks'],
    learning: ['openBIM / IFC workflows'],
  },
  {
    group: 'Structural engineering', track: 'bim',
    pro: ['Reinforced concrete detailing', 'Bar bending schedules', 'Formwork drawings', 'Drawing QA'],
    working: ['Mechanical 2D drafting, GD&T, BOMs', 'Formwork site supervision'],
    learning: [],
  },
  {
    group: 'Standards', track: 'bim',
    pro: ['Eurocode 2', 'DIN 1045', 'BS 8666', 'IS 456 / IS 2502'],
    working: ['ISO / ANSI drafting standards'],
    learning: [],
  },
  {
    group: 'Leadership & delivery', track: 'bim',
    pro: ['Team leadership (8 drafters)', 'Training drafters', 'Client pilot delivery', 'Remote collaboration with European teams'],
    working: ['ICT project management'],
    learning: [],
  },
];

export const tracks = {
  ai: {
    num: '01',
    label: 'Artificial Intelligence & Human Data',
    headline: ['Making AI', 'more reliable.'],
    pitch:
      'I check AI work the way I checked drawings: line by line, against a standard, before anything ships. Today that means writing expert tasks for model training at micro1 and building tools that catch bad evaluation data.',
    targets: ['Human Data Manager', 'AI Data Project Manager', 'AI Operations Manager', 'LLM Evaluator', 'AI Trainer', 'AI Quality Assurance Specialist', 'STEM / Engineering AI Expert', 'Multimodal AI Evaluator', 'AI Workflow Specialist'],
  },
  bim: {
    num: '02',
    label: 'BIM & Structural Engineering',
    headline: ['Engineering', 'what gets built.'],
    pitch:
      'Ten years of reinforced concrete detailing, BIM and drawing QA for projects in eight countries, from rebar schedules to semiconductor-fab BIM, plus leading and training detailing teams.',
    targets: ['BIM Coordinator', 'BIM Specialist', 'Structural CAD Designer', 'Senior Structural Drafter', 'Rebar Detailer', 'Engineering Project Coordinator', 'Structural BIM Modeler', 'Digital Construction Specialist', 'Engineering Team Lead'],
  },
};

export const philosophy = [
  { n: '01', t: 'Check against a standard', d: 'A drawing is right when it meets the code, not when it looks right. AI output is the same: define the rubric first, then judge.' },
  { n: '02', t: 'Make errors visible early', d: 'A wrong bar caught on paper costs minutes. On site it costs days. I build checks that flag problems before they move downstream.' },
  { n: '03', t: 'Send the hard cases to a human', d: 'Good tools know when not to decide. My projects route uncertain cases to a review queue instead of guessing.' },
  { n: '04', t: 'Teach the team', d: 'I have trained drafters in two offices. Quality scales when the people doing the work understand the standard.' },
];
