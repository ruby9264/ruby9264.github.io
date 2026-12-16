"""Generate the public CV from Ruby's supplied December 2026 content.

Requires reportlab. Run from the repository root: python scripts/generate-cv.py
"""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'R-Ruby-CV-2026.pdf'
NAVY = colors.HexColor('#234151')
GREEN = colors.HexColor('#2f6b5e')
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='NameCV', fontName='Helvetica-Bold', fontSize=27, leading=31, textColor=NAVY, spaceAfter=8))
styles.add(ParagraphStyle(name='TitleCV', fontName='Helvetica-Bold', fontSize=10, leading=15, textColor=GREEN, spaceAfter=10))
styles.add(ParagraphStyle(name='SectionCV', fontName='Helvetica-Bold', fontSize=10, leading=14, textColor=GREEN, spaceBefore=15, spaceAfter=7))
styles.add(ParagraphStyle(name='BodyCV', fontName='Helvetica', fontSize=9.5, leading=14, textColor=NAVY, spaceAfter=5, alignment=TA_LEFT))
styles.add(ParagraphStyle(name='SmallCV', parent=styles['BodyCV'], fontSize=8.5, leading=12, textColor=colors.HexColor('#53686e')))
styles.add(ParagraphStyle(name='BulletCV', parent=styles['BodyCV'], leftIndent=10, firstLineIndent=-8, spaceAfter=3))
story = []

def p(text, style='BodyCV'):
    story.append(Paragraph(text, styles[style]))

def section(title):
    p(title.upper(), 'SectionCV')

def item(title, detail, bullets=()):
    block = [Paragraph(f'<b>{escape(title)}</b>', styles['BodyCV']), Paragraph(escape(detail), styles['SmallCV'])]
    block.extend(Paragraph('- ' + escape(text), styles['BulletCV']) for text in bullets)
    block.append(Spacer(1, 5))
    story.append(KeepTogether(block))

p('MS. RUBY', 'NameCV')
p('Business Computing | Strategy &amp; Project Management | Technology', 'TitleCV')
p('Botahtaung, Yangon, Myanmar | <link href="mailto:rubytitanx@gmail.com" color="#2f6b5e">rubytitanx@gmail.com</link>', 'SmallCV')
p('<link href="https://www.linkedin.com/in/ruby-474067229" color="#2f6b5e">LinkedIn: ruby-474067229</link> | <link href="https://ruby9264.github.io/" color="#2f6b5e">Portfolio: ruby9264.github.io</link>', 'SmallCV')

section('Professional summary')
p('Final-year Business Computing &amp; Information Systems student with multidisciplinary experience across business analysis, project development, UX research and digital solutions. Skilled in requirements gathering, stakeholder analysis, process documentation, research and structured problem-solving. Interested in strategy, project management, data analytics and digital product development, with a strong willingness to learn and contribute in both business and technical environments.')

section('Technical & core skills')
p('<b>Business &amp; Project</b> - Business analysis, requirements gathering, stakeholder analysis, SWOT analysis, competitive analysis, project planning, process documentation.')
p('<b>Research &amp; Design</b> - UX research, user flows, information architecture, wireframing, prototyping, usability testing, Figma, Canva.')
p('<b>Technology &amp; Analytics</b> - System analysis, MySQL, HTML/CSS, native PHP, JavaScript/Python fundamentals, Power BI fundamentals.')
p('<b>Tools</b> - Microsoft Office, Google Workspace, AI-assisted development.')

section('Projects & academic case studies')
item('ExpressTics - Bus Booking Platform', 'Final-year ISP | 2026', [
    'Developed ExpressTics as a final-year ISP, bringing business computing and digital platform development into a practical web application.',
])
p('<link href="https://expresstics.wasmer.app/" color="#2f6b5e">Live application: expresstics.wasmer.app</link>', 'SmallCV')
item('EcoFootPrint - Digital Eco-Tourism Platform', 'DEEP Ideation Hackathon | 2026', [
    'Researched tourism challenges through competitive analysis, surveys, interviews and stakeholder research.',
    'Developed requirements, user flows, prototypes and usability testing for a digital platform solution.',
])
item('InfinityGames - Project Management Dashboard', 'Information System Analysis Module | 2024-2025', [
    'Analysed stakeholders, requirements and processes using system analysis and SSM.',
    'Produced business documentation, user flows and dashboard interface designs.',
])
item('Web & Database Projects', 'Web Development, Database Modules and ISP | 2023-2026', [
    'Developed web and database systems using HTML, CSS, JavaScript, native PHP and MySQL.',
    'Produced requirements, use-case diagrams, DFDs, EERDs and system documentation.',
])

story.append(PageBreak())
p('RUBY / EXPERIENCE & EDUCATION', 'TitleCV')
section('Relevant experience')
item('Virtual Assistant & Academic Guide - Private tutoring clients', 'Online & In-Person | January 2024-2026', [
    'Supported 10+ clients with research, academic workflows and digital tools.',
    'Developed reusable research frameworks and templates to streamline workflows.',
])
item('Content Writer & Researcher Volunteer - Standfirst Institute', 'Remote | 2024', [
    'Produced 10+ research reports and business materials using structured multi-source research.',
    'Communicated research findings through clear, audience-focused content.',
])
item('Digital Media Management Volunteer - Art of Living Myanmar', 'Hybrid | 2023', [
    'Supported campaign planning, digital content and multilingual audience communication.',
])

section('Education')
item('BSc (Hons) Business Computing & Information Systems', 'University of Lancashire (Strategy First College) | 2026', ['Final year; expected early 2027.'])
item('NCC Level 5 Advanced Diploma - Computing with Business Management', 'NMA College, Faculty of Information Technology | 2023-2025', ['Completed 2025.'])
item('BA English', 'East Yangon University | 2022-2025', ['Completed 2025.'])

section('Selected training')
for training in [
    'AI-Powered Youth Entrepreneurship - Strategy First International College (2026)',
    'Essential Skills for Business Careers - Strategy First International College (2026)',
    'Power BI for Business Intelligence - WaiLin (2026)',
    'International Trade Basic Course - Trade Training Institute (2026)',
    'AI & Machine Learning / Embedded Systems & IoT - VIT Chennai, India (2024)',
    'Youth Leadership & Wellbeing Program - Art of Living Myanmar (2023)',
]:
    p('- ' + escape(training), 'BulletCV')

section('Languages')
p('Burmese (Native) | English (B2/C1) | Mandarin Chinese (HSK 3) | Japanese (N4) | Hindi (Intermediate)')

def footer(canvas, doc):
    canvas.setStrokeColor(GREEN)
    canvas.setLineWidth(0.7)
    canvas.line(42, 35, A4[0]-42, 35)
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(NAVY)
    canvas.drawString(42, 23, 'RUBY | Business Computing | ruby9264.github.io')
    canvas.drawRightString(A4[0]-42, 23, str(doc.page))

SimpleDocTemplate(str(OUT), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=38, bottomMargin=49,
                  title='Ruby - Business Computing CV', author='Ruby').build(story, onFirstPage=footer, onLaterPages=footer)
print(f'Generated {OUT}')
