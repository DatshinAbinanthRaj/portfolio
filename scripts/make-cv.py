# Builds public/Datshin_Abinanth_Raj_CV.pdf (public version: no phone number, no confidential client detail).
# Run: python3 scripts/make-cv.py   (needs reportlab and DejaVu fonts)
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, HRFlowable
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping

pdfmetrics.registerFont(TTFont("S", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("SB", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))
addMapping("S", 0, 0, "S"); addMapping("S", 1, 0, "SB"); addMapping("S", 0, 1, "S"); addMapping("S", 1, 1, "SB")

red = colors.HexColor("#F44849"); grey = colors.HexColor("#555555")
H = ParagraphStyle("h", fontName="SB", fontSize=19, leading=23)
sub = ParagraphStyle("s", fontName="S", fontSize=9.5, leading=13, textColor=grey)
sec = ParagraphStyle("sec", fontName="SB", fontSize=9.5, leading=12, textColor=red, spaceBefore=9, spaceAfter=4)
b = ParagraphStyle("b", fontName="S", fontSize=9.2, leading=12.6)
role = ParagraphStyle("r", fontName="SB", fontSize=9.4, leading=12.6)
bul = ParagraphStyle("bul", parent=b, leftIndent=10, bulletIndent=0)
L = lambda t, u: f'<link href="{u}" color="#000000"><u>{t}</u></link>'

story = [
    Paragraph("Datshin Abinanth Raj", H),
    Paragraph("AI Evaluation · Engineering Technology · BIM &amp; Digital Transformation", sub),
    Paragraph("Helsinki, Finland (open to roles across Finland) · " + L("abinanth28@gmail.com", "mailto:abinanth28@gmail.com") + " · "
              + L("LinkedIn", "https://www.linkedin.com/in/datshin-abinanth-raj-n-h-a09144176/") + " · "
              + L("GitHub", "https://github.com/DatshinAbinanthRaj") + " · " + L("datshinabinanth.com", "https://www.datshinabinanth.com"), sub),
    HRFlowable(width="100%", thickness=0.6, color=colors.black, spaceBefore=8, spaceAfter=2),
]
S = lambda t: story.append(Paragraph(t.upper(), sec))
P = lambda t: story.append(Paragraph(t, b))
def B(items):
    for i in items: story.append(Paragraph(i, bul, bulletText="•"))
def R(left, right):
    t = Table([[Paragraph(left, role), Paragraph(right, ParagraphStyle("rr", parent=b, alignment=2, textColor=grey))]], colWidths=[130 * mm, 44 * mm])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    story.append(t)

S("Profile")
P("Engineering and AI professional in Helsinki. More than ten years of structural CAD, reinforcement detailing, BIM and engineering quality assurance, including leading a detailing team of eight. AI trainer at micro1 since March 2026, authoring and reviewing engineering reasoning tasks and rubrics for AI training. Studying Business Information Technology at Haaga-Helia; graduation expected spring 2027. Looking for a full-time role in Finland in AI evaluation, human data operations or engineering technology.")
S("Skills")
B(["<b>AI evaluation and human data:</b> LLM response evaluation, rubric design, reference-answer verification, pairwise preference ranking, task authoring, annotation QA, inter-annotator agreement, human-in-the-loop review",
   "<b>Engineering:</b> AutoCAD, Revit, Navisworks, RebarCAD, CADS RC, SOFiCAD, Tekla and Allplan (basic), IFC/openBIM; Eurocode 2, DIN 1045, BS 8666, IS 456",
   "<b>Technical:</b> Python, pandas, Streamlit, SQLite, pytest, Git/GitHub, JSON/CSV, Excel, Google Workspace",
   "<b>Delivery:</b> QA/QC, team leadership and training, workflow documentation, stakeholder communication"])
S("Experience")
R("micro1 · AI Trainer, Engineering Workflows (remote contractor)", "Mar 2026 – present")
P("Authors and reviews engineering reasoning tasks, rubrics and reference answers for AI training pipelines, and analyses model failures. Client work is confidential.")
R("AI contract work · AfterQuery, SME Careers, Chiron Data Labs, Alignerr, Labelbox", "2026")
P("AI task authoring, PDF layout annotation, engineering benchmark tasks and IFC model contributions.")
R("HappyVerse Summit Finland · AI Tech Team Lead (internship)", "Apr – Jun 2026")
P("Built the event website happyversesummit.com.")
R("Tata Projects · Assistant Manager, Civil &amp; Structural", "2025 – 2026")
R("Assystem India · Senior CAD Designer, BIM (ports and onshore)", "2024 – 2025")
R("Hadrian Solutions · Team Leader, Structural Detailing", "2023 – 2024")
P("Led a team of eight detailers, owned QA/QC and delivery schedules, trained colleagues on SOFiCAD and rebar standards, and won follow-on work from a Swiss client through pilot drawings.")
R("Estatika GmbH · Structural CAD Draftsman (German projects)", "2021 – 2023")
R("Enoia Babcock Borsig · Senior Draftsperson (UK and Dubai projects)", "2020 – 2021")
R("Tata Projects · Senior Engineer, Rebar Detailing", "2019 – 2020")
R("CAD-Eploy Engineering · Associate CAD Technician", "2018 – 2019")
R("C-Tech RC Design · Junior Structural Draftsman", "2015 – 2018")
S("Selected projects")
B(["<b>StructReview AI</b> (prototype in testing, private): reconciles rebar callouts on RC drawing PDFs with bar bending schedules using deterministic rules and evidence for human review.",
   "<b>RebarQA</b> (public): rule-based bar bending schedule validation with a human review queue and decision history.",
   "<b>AI Evaluation Toolkit</b> (public): twelve tested Python tools for evidence, numeric, agreement and regression checks.",
   "<b>Human Data Intelligence</b> (public): annotation quality dashboard, operations KPIs and agreement analysis on simulated data.",
   "<b>Fairness Audit</b> (Haaga-Helia team project): per-group fairness audit and mitigations mapped to the EU AI Act."])
S("Education")
R("Haaga-Helia University of Applied Sciences, Helsinki · BBA, Business Information Technology", "2026 – present")
P("In progress; graduation expected spring 2027. Thesis: AI adoption in BIM workflows in Finland.")
R("Golden Gate University, USA · Undergraduate Certificate of Completion in Computer Science (30 US academic credits)", "2024 – 2025")
R("Murugappa Polytechnic College, India · Diploma in Civil Engineering (first class with distinction)", "2015")
S("Certificates and languages")
P("Elements of AI (2 ECTS, University of Helsinki) · Introduction to Agents (Mercor) · AI Agent Fundamentals (KAMK) · Build with Codex (OpenAI × GeeksforGeeks) · LinkedIn Learning, Microsoft, Atlassian and Aha! certificates.")
P("English (professional) · Tamil (native) · German (A1) · Finnish (learning)")

SimpleDocTemplate("public/Datshin_Abinanth_Raj_CV.pdf", pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm,
                  bottomMargin=14 * mm, title="Datshin Abinanth Raj · CV", author="Datshin Abinanth Raj").build(story)
print("cv built")
