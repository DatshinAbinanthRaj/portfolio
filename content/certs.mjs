// Credentials shown on /certifications. Only items with evidence on file are listed.
// file: sanitised copy in public/certs (signatures and private QR blurred). verify: link printed on the certificate itself.
export const filters = ["ALL", "AI & MACHINE LEARNING", "TECHNOLOGY", "ENGINEERING", "BUSINESS", "ACADEMIC", "BADGES"];

export const certs = [
  { id: "elements-of-ai", title: "Elements of AI (Introduction to AI)", issuer: "University of Helsinki and MinnaLearn", date: "23 Dec 2026", type: "Certificate of Completion",
    tags: ["AI & MACHINE LEARNING", "ACADEMIC"], credits: "2 ECTS, registered with the University of Helsinki Open University",
    skills: ["AI fundamentals", "Machine learning", "Neural networks", "AI ethics"], file: "elements-of-ai", verify: "https://certificates.mooc.fi/validate/ctlrq090x7e" },
  { id: "mercor-agents", title: "Introduction to Agents", issuer: "Mercor", date: "21 Oct 2026", type: "Certificate of Recognition",
    tags: ["AI & MACHINE LEARNING"], credits: "Certification number MRC-2026-TEXEXNJ8",
    skills: ["AI agent evaluation", "Calibration", "Rigour in review"], file: "mercor-agents", verify: "https://work.mercor.com/learn/verify/MRC-2026-TEXEXNJ8" },
  { id: "li-building-ai", title: "Building AI Products: Understanding the Workflow", issuer: "LinkedIn Learning", date: "15 Nov 2026", type: "Professional Certificate (learning path)",
    tags: ["AI & MACHINE LEARNING"], credits: "7 h 46 min",
    skills: ["AI software development", "Responsible AI", "ROI strategies"], file: "li-building-ai" },
  { id: "codex", title: "Build with Codex", issuer: "OpenAI × GeeksforGeeks", date: "Dec 2026", type: "Certificate of Completion",
    tags: ["AI & MACHINE LEARNING"], skills: ["AI-assisted development", "Codex"], missing: "Certificate image not yet added" },
  { id: "kamk-agents", title: "AI Agent Fundamentals", issuer: "Kajaani University of Applied Sciences (KAMK), with Microsoft", date: "Nov 2026", type: "Digital badge",
    tags: ["AI & MACHINE LEARNING", "BADGES"], skills: ["AI agents"], missing: "Badge image and public badge link not yet added" },
  { id: "uipath-automation", title: "Introduction to Automation", issuer: "UiPath Academy", date: "22 Aug 2026", type: "Diploma of Completion",
    tags: ["TECHNOLOGY"], skills: ["Automation", "RPA basics"], file: "uipath-automation" },
  { id: "li-sql", title: "SQL Essential Training: Query, Analyze, and Explore Relational Data", issuer: "LinkedIn Learning", date: "15 Nov 2026", type: "Course certificate",
    tags: ["TECHNOLOGY"], credits: "11.6 NASBA CPE credits", skills: ["SQL", "Relational databases"], file: "li-sql" },
  { id: "li-ms-data", title: "Career Essentials in Data Analysis", issuer: "Microsoft and LinkedIn", date: "15 Nov 2026", type: "Professional Certificate (learning path)",
    tags: ["TECHNOLOGY"], credits: "12 h 18 min", skills: ["Data analysis", "Data visualisation", "Data analytics"], file: "li-ms-data" },
  { id: "li-aha-pm", title: "Aha! Product Management", issuer: "Aha! via LinkedIn Learning", date: "15 Nov 2026", type: "Professional Certificate (learning path)",
    tags: ["BUSINESS"], credits: "5 h 37 min", skills: ["Product management", "Product roadmapping", "Product strategy"], file: "li-aha-pm" },
  { id: "li-atlassian-agile", title: "Atlassian Agile Project Management", issuer: "Atlassian via LinkedIn Learning", date: "15 Nov 2026", type: "Professional Certificate (learning path)",
    tags: ["BUSINESS"], credits: "7 h 51 min", skills: ["Jira", "Agile methodologies", "Agile project management"], file: "li-atlassian-agile" },
  { id: "li-ms-pm", title: "Career Essentials in Project Management", issuer: "Microsoft and LinkedIn", date: "15 Nov 2026", type: "Professional Certificate (learning path)",
    tags: ["BUSINESS"], credits: "14 h 38 min", skills: ["Project management", "Budget development", "Project communications"], file: "li-ms-pm" },
  { id: "ggu", title: "Undergraduate Certificate of Completion in Computer Science", issuer: "Golden Gate University", date: "23 Aug 2025", type: "Academic certificate",
    tags: ["ACADEMIC", "TECHNOLOGY"], credits: "30 US academic credits", skills: ["Computer science", "Programming", "Data analytics", "Management"], missing: "Certificate copy available on request" },
  { id: "haaga-helia", title: "BBA, Business Information Technology (Digital Services)", issuer: "Haaga-Helia University of Applied Sciences", date: "In progress", type: "Bachelor's degree",
    tags: ["ACADEMIC", "BUSINESS"], skills: ["Digital services", "AI in business", "Thesis: AI adoption in BIM workflows"], status: "In progress" },
  { id: "diploma-civil", title: "Diploma in Civil Engineering", issuer: "Murugappa Polytechnic College, India", date: "2015", type: "Diploma",
    tags: ["ENGINEERING", "ACADEMIC"], skills: ["Structural engineering", "Construction drawings", "Surveying"], missing: "Certificate copy available on request" },
];

export const stack = [
  { group: "Engineering & BIM", items: ["AutoCAD", "Revit", "Tekla Structures", "Navisworks", "Allplan", "SOFiCAD", "CADS RC", "RebarCAD", "Solibri", "ACC / BIM 360"],
    note: "Standards: Eurocode 2, DIN 1045, BS 8666, IS 456 / IS 2502" },
  { group: "AI & Data Quality", items: ["Python", "pandas", "pytest", "Streamlit", "Plotly", "SQLite", "NumPy", "SciPy", "OpenCV", "Rubric design", "Annotation QA"] },
  { group: "AI & Dev Platforms", items: ["ChatGPT", "Claude", "GitHub", "GitHub Actions", "Vercel", "Supabase", "Lovable", "Dialogflow ES"] },
  { group: "Tarkento (venture)", items: ["Python static site build", "HTML · CSS · JavaScript", "Cloudflare Pages", "Cloudflare Turnstile", "Resend"] },
  { group: "Tyrvel AgentProof (venture)", items: ["Python", "Pydantic", "Jinja2", "httpx", "pytest", "GitHub Actions"] },
];
