// Single source of truth for site copy. Every fact here maps to a row in
// PROJECT_ASCEND/01_FOUNDER_PROFILE/PROFESSIONAL_EVIDENCE_REGISTER.xlsx (EV-xxx).
export const site = {
  name: 'Datshin Abinanth Raj',
  url: 'https://www.datshinabinanth.com',
  role: 'Engineering Intelligence & Technical AI Evaluation',
  location: 'Helsinki, Finland',
  email: 'abinanth28@gmail.com',
  phone: '+358 46 575 2287',
  phoneHref: 'tel:+358465752287',
  linkedin: 'https://www.linkedin.com/in/datshin-abinanth-raj-n-h-a09144176/',
  github: 'https://github.com/DatshinAbinanthRaj',
  revision: '2026-12-09',
  resumePdf: '/resume/Datshin_Abinanth_Raj_Resume.pdf',
  resumeTxt: '/resume/Datshin_Abinanth_Raj_Resume.txt',
  targeted: [
    { label: 'Technical AI evaluation and human data operations', pdf: '/resume/Datshin_Abinanth_Raj_Resume_AI_Evaluation.pdf' },
    { label: 'Engineering intelligence, BIM and AEC technology', pdf: '/resume/Datshin_Abinanth_Raj_Resume_Engineering_Intelligence_BIM.pdf' },
    { label: 'Technical operations and technology programme management', pdf: '/resume/Datshin_Abinanth_Raj_Resume_Technical_Operations.pdf' },
  ],
};

export const nav = [
  { href: '/platforms/', label: 'Platforms' },
  { href: '/work/', label: 'Work' },
  { href: '/experience/', label: 'Experience' },
  { href: '/about/', label: 'About' },
  { href: '/education/', label: 'Education' },
  { href: '/resume/', label: 'Resume' },
];

// EV-040, EV-020, EV-042, EV-003
export const facts = [
  { k: 'Engineering', v: '10+ years', d: 'Structural CAD, rebar detailing and BIM, 2015 to 2026' },
  { k: 'AI evaluation', v: 'Since March 2026', d: 'Engineering and STEM evaluation at micro1, independent contractor' },
  { k: 'Leadership', v: 'Team of 8–10', d: 'CAD team lead for German structural projects' },
];

export type Role = { org: string; title: string; type?: string; place: string; when: string; points: string[] };

export const roles: Role[] = [
  { org: 'micro1', title: 'AI Trainer', type: 'Independent contractor', place: 'Remote', when: 'Mar 2026 – present', points: [
    'Author complex engineering and STEM tasks, with reference files and expected solutions, that expose reasoning weaknesses in frontier language models.',
    'Engineer scoring rubrics with objective criteria for technical accuracy, completeness and instruction compliance.',
    'Evaluate multimodal, multi-document reasoning across structural, architectural, MEP and geotechnical drawings, reports and calculations, checking every interpretation against ground truth.',
    'Verify numerical answers for units, rounding, tolerances and calculation logic, keeping objective checks separate from quality judgement.',
    'Identify hallucinations, unsupported assumptions and inconsistencies, and diagnose automated quality-validation failures before submission.',
  ]},
  { org: 'HappyVerse Summit Finland', title: 'AI Tech Team Lead', type: 'Internship', place: 'Helsinki, remote', when: 'Apr – Jun 2026', points: [
    'Built the event website for an international summit held in Kirkkonummi, Finland, in August 2026.',
  ]},
  { org: 'Tata Projects', title: 'Assistant Manager, Civil & Structural (BIM)', place: 'Gujarat, India', when: 'Mar 2025 – Jan 2026', points: [
    'Coordinated civil and structural BIM deliverables for a large semiconductor fab project in Dholera, Gujarat.',
    'Reviewed structural drawings and models before issue, and resolved clashes between design and site teams.',
    'Planned and tracked drawing packages across cross-functional teams.',
  ]},
  { org: 'Assystem India', title: 'Senior CAD Designer, BIM, Ports & Onshore', place: 'Chennai, India', when: 'May 2024 – Mar 2025', points: [
    'Produced 2D and 3D structural CAD/BIM drawings for port and onshore infrastructure in India, the Maldives and France.',
    'Checked drawing packages against project standards and coordinated structural models in Revit and AutoCAD.',
  ]},
  { org: 'Hadrian Solutions', title: 'CAD Team Lead, Structural Detailing', place: 'Chennai, India', when: 'Sep 2023 – Apr 2024', points: [
    'Led 8–10 CAD technicians on rebar and shop drawings for German structural projects: task allocation, deadlines and the final check before issue.',
    'Won a new Swiss client by producing the pilot drawings in SOFiCAD and training the team on it.',
    'Trained 6–7 drafters in a second office on SOFiCAD and detailing standards.',
  ]},
  { org: 'ESTATIKA GmbH', title: 'Rebar & Formwork Detailer', place: 'Remote, Germany', when: 'Mar 2021 – Sep 2023', points: [
    'Reinforcement and formwork drawings for German residential and industrial projects to DIN 1045 / Eurocode 2, with bar bending schedules.',
    'Worked in a five-person remote team, cross-checking each other’s drawings and revisions before issue.',
  ]},
  { org: 'Enoia Babcock Borsig', title: 'Senior CAD Draftsman / Checker', place: '', when: 'Oct 2020 – Feb 2021', points: [
    'Checked rebar and structural drawings for UK and Dubai projects; built Excel rebar calculation sheets to BS 8666.',
  ]},
  { org: 'Tata Projects', title: 'Senior Engineer, Rebar Detailing', place: '', when: 'Aug 2019 – Jul 2020', points: [
    'Rebar drawings and schedules to IS 456 / IS 2502 for EPC infrastructure and industrial projects.',
  ]},
  { org: 'cadeploy', title: 'Associate Rebar Detailer', place: '', when: 'Apr 2018 – Jul 2019', points: [
    'Reinforcement detailing and schedules for US and Canadian buildings to ACI and CRSI standards.',
  ]},
  { org: 'C-Tech RC Design India', title: 'CAD Technician / Rebar Detailer', place: '', when: 'Jun 2015 – Mar 2018', points: [
    'Structural and reinforcement drawings for building projects in Dubai and the UK.',
  ]},
];

export const skills = [
  { area: 'AI evaluation', items: ['Technical task authoring', 'Rubric engineering', 'Multimodal, multi-document evaluation', 'Numerical and evidence verification', 'Hallucination and reasoning-error detection', 'Human-in-the-loop QA'] },
  { area: 'Engineering & BIM', items: ['Reinforced-concrete detailing', 'Bar bending schedules', 'BIM coordination and clash resolution', 'Eurocode 2 / DIN 1045, BS 8666, IS 456, ACI', 'Revit, Tekla Structures, Navisworks, AutoCAD', 'SOFiCAD, Allplan, RebarCAD'] },
  { area: 'Delivery', items: ['Team leadership', 'Task allocation and progress tracking', 'Quality checks before issue', 'Training', 'Client pilots'] },
  { area: 'Technical', items: ['Review of computational outputs', 'Python for evaluation tooling (developing)', 'pandas, scikit-learn, Fairlearn, pytest', 'Git and GitHub', 'Learning: SQL, cloud fundamentals'] },
];

export const education = [
  { school: 'Haaga-Helia University of Applied Sciences, Helsinki', award: 'Bachelor of Business Administration, Business Information Technology (Digital Services)', when: 'Expected spring 2027', points: [
    '214 ECTS completed against a 210 ECTS requirement. Thesis in progress.',
    'Coursework includes Basics of AI, AI Augmented Business, ICT Project Management and Robotic Process Automation.',
    'Erasmus+ exchange week, Erasmus University College Brussels (EhB), October 2026.',
  ]},
  { school: 'Golden Gate University, San Francisco, USA', award: 'Undergraduate Certificate of Completion in Computer Science', when: 'Awarded 23 August 2025', points: [
    '30 US academic credits, delivered with upGrad: Computer Science I and II, Python machine learning, business intelligence and data mining, statistics and calculus.',
    'Credits recognised towards the Haaga-Helia degree.',
  ]},
  { school: 'Murugappa Polytechnic College, Chennai, India', award: 'Diploma in Civil Engineering', when: '2015', points: [] },
];

export const thesis = {
  title: 'Artificial intelligence adoption in Building Information Modeling',
  method: 'Qualitative study using the Technology–Organization–Environment (TOE) framework, with interviews of industry professionals and thematic analysis.',
  status: 'In progress, expected spring 2027.',
};

export const certifications = [
  { name: 'AI Agent Fundamentals', issuer: 'KAMK and Microsoft', year: '2026' },
  { name: 'Career Essentials in Project Management', issuer: 'Microsoft and LinkedIn', year: '2026' },
  { name: 'Career Essentials in Data Analysis', issuer: 'Microsoft and LinkedIn', year: '2026' },
  { name: 'Agile Project Management Professional Certificate', issuer: 'Atlassian', year: '2026' },
  { name: 'SQL Essential Training', issuer: 'LinkedIn Learning', year: '2026' },
];

export const languages = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Professional working proficiency' },
  { name: 'Finnish', level: 'Currently learning' },
  { name: 'German', level: 'Currently learning' },
];
