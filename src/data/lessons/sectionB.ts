import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_B_LESSONS: Record<string, TopicLessonContent> = {
  'eng-b1-formal-letters': {
    whatItMeans:
      'A formal letter is an official written communication sent to an organisation, authority, supplier, or newspaper editor for purposes such as placing orders, making requests, lodging complaints, or raising public issues.',
    importantPoints: [
      'Always keep your tone polite, respectful, and concise—no slang or casual contractions.',
      'Follow the exact block format (left-aligned) shown in the reference.',
      'State the purpose clearly in the opening paragraph, give details in the body, and request action in the closing paragraph.'
    ],
    formatTemplate: {
      title: 'Standard Formal Letter Format',
      template: `[Sender's Name]
[Sender's Address]

[Recipient's Designation]
[Organisation / Company Name]
[Address]

[Date]

Subject: [Brief one-line purpose]

Respected Sir/Madam,

[Opening Paragraph: Introduce yourself and state the purpose clearly.]

[Main Body: Give essential details, lists, or reasons concisely.]

[Closing Paragraph: Request action, thank the recipient.]

Yours sincerely,
[Your Name]`,
      parts: [
        '1. Sender’s Name & Address: Identifies who is writing.',
        '2. Recipient’s Designation & Address: Identifies the official receiving it.',
        '3. Date: Written clearly (e.g., 3 December 2026).',
        '4. Subject: One short line summarising the purpose.',
        '5. Salutation: Respected Sir/Madam, (or Dear Sir/Madam,).',
        '6. Opening, Body & Closing Paragraphs: Purpose -> Details -> Action/Thanks.',
        '7. Complimentary Close & Signature: Yours sincerely, followed by your name.'
      ]
    },
    examples: [
      {
        title: 'Model Letter 1 (2024 PYQ): Order Books for College Library',
        prompt:
          'Write a letter to Unique Books Private Ltd., New Delhi, to supply the books you need for your college library.',
        content: `Librarian
Department of Computer Applications
ABC College, Amritsar

3 December 2026

The Sales Manager
Unique Books Private Ltd.
New Delhi

Subject: Order for supply of books for the college library

Respected Sir/Madam,

I am writing on behalf of the Department of Computer Applications to place an order for the following textbooks for our college library for the upcoming semester:

1. The Written Word by Vandana R. Singh — 15 copies
2. Making Connections (2nd Edition) by Kenneth J. Pakenham — 15 copies
3. Let Us C by Yashavant Kanetkar — 10 copies

Please ensure all copies are the latest editions and in undamaged condition. Kindly quote your institutional discount and deliver the books within 15 days. Payment will be processed immediately upon verification of the bill.

Thank you for your prompt attention.

Yours sincerely,
[Your Name]
Librarian`
      },
      {
        title: 'Model Letter 2: Letter to the Editor (Civic / Road Problem)',
        prompt:
          'Write a letter to the Editor of a newspaper highlighting the poor condition of roads in your locality.',
        content: `Aarav Sharma
14 Model Town, Jalandhar

3 December 2026

The Editor
The Tribune
Chandigarh

Subject: Poor condition of roads in Model Town

Respected Sir/Madam,

Through the columns of your esteemed newspaper, I wish to draw the attention of the municipal authorities to the damaged roads in Model Town.

Heavy rains have left deep potholes across the main streets, causing daily traffic jams and frequent accidents, especially for two-wheeler riders and schoolchildren. Despite repeated complaints to the local office, repair work has not started.

I request the concerned authorities to repair the roads on an urgent basis before the situation worsens.

Yours sincerely,
Aarav Sharma`
      },
      {
        title: 'Model Letter 3: Complaint Regarding Defective Delivery',
        prompt:
          'Write a formal complaint letter to an electronics supplier regarding damaged lab equipment.',
        content: `Lab Coordinator
MCA Department, ABC College
Amritsar

3 December 2026

The Customer Support Manager
TechEquip Solutions
New Delhi

Subject: Complaint regarding damaged delivery (Order #4082)

Respected Sir/Madam,

I am writing to report that five digital multimeters delivered under Order #4082 on 1 December 2026 arrived with cracked screens due to poor packaging.

Since our semester practicals begin next week, I request you to replace the damaged units at the earliest. Copies of the invoice and delivery receipt are attached for reference.

Thank you for resolving this matter promptly.

Yours sincerely,
[Your Name]`
      }
    ],
    questions: [
      {
        id: 'eng-b1-q1',
        category: 'Letter Writing',
        question: 'List the parts of a formal letter in correct order.',
        answer:
          '1. Sender’s Name & Address, 2. Recipient’s Designation & Address, 3. Date, 4. Subject, 5. Salutation (Respected Sir/Madam), 6. Opening Paragraph, 7. Body Paragraph(s), 8. Closing Paragraph, 9. Complimentary Close (Yours sincerely), and 10. Signature/Name.\n\nRemember with an analogy: Like packing a parcel—first put the Return label and To label (addresses), stamp the date, write what’s inside (Subject), greet the receiver, pack the message, and sign the receipt.'
      },
      {
        id: 'eng-b1-q2',
        category: 'Letter Writing',
        question: 'What is the purpose of the Subject line in a formal letter?',
        answer:
          'It states the core purpose of the letter in one short line so the busy reader knows immediately what the letter is about.\n\nRemember with an analogy: The Subject line is like a newspaper headline—it tells you the whole point in five seconds before you read the article.'
      },
      {
        id: 'eng-b1-q3',
        category: 'Letter Writing',
        question: 'How should you structure the three paragraphs of a formal letter?',
        answer:
          'Paragraph 1: Introduce yourself and state why you are writing. Paragraph 2: Give supporting details, facts, or lists. Paragraph 3: State the action expected and thank the recipient.\n\nRemember with an analogy: Like a doctor’s visit—state your symptom (Opening), describe when it started (Body), and ask for the prescription (Closing).'
      }
    ],
    revision: {
      summaryPoints: [
        'Format: Sender -> Recipient -> Date -> Subject -> Salutation -> 3 Paragraphs -> Yours sincerely, Name.',
        'Keep tone polite, formal, and free of contractions/slang.',
        'Note: In *The Written Word* (p. 37), "Dear Sir" is preferred in British usage, though "Respected Sir/Madam" is shown in the supplied class screenshot—follow your syllabus format cleanly.'
      ]
    }
  },

  'eng-b2-report-writing': {
    whatItMeans:
      'A report is a factual, well-structured account of an event, investigation, or issue written for a newspaper, college magazine, or organisation.',
    importantPoints: [
      'Two main types (The Written Word, Ch. 6): Informative reports (factual event/news) and Analytical reports (study an issue and suggest conclusions/recommendations).',
      'Always write in the third person (avoid I, me, you) and preferably in the past tense and passive voice.',
      'Be objective, accurate, brief, and free of personal bias or invented facts.',
      'Answer the 5Ws and 1H: What, Where, When, Who, Why, and How.'
    ],
    formatTemplate: {
      title: 'Standard Report Format',
      template: `[HEADLINE / TITLE IN CAPS OR TITLE CASE]
By [Name of Reporter]

[Place, Date]: [Opening Paragraph — What happened, where, when, and who organised/attended.]

[Body Paragraph(s) — Detailed facts, sequence of events, chief guest, key highlights, or findings (Why & How).]

[Closing Paragraph — Conclusion, valedictory note, or recommendations for future action.]`,
      parts: [
        '1. Headline: Short, clear title summarising the report.',
        '2. Byline: Name of the reporter (e.g., By Sandhya).',
        '3. Opening Paragraph: Place, Date + What, Where, When, Who.',
        '4. Details: Main facts, figures, or event highlights.',
        '5. Conclusion: Outcome, quotes, or recommendations.'
      ]
    },
    examples: [
      {
        title: 'Model Report 1: College Technical Workshop (Event Report)',
        prompt:
          'Write a report for your college magazine on a one-day Python & C Programming Workshop held in your department.',
        content: `ONE-DAY PROGRAMMING WORKSHOP HELD AT MCA DEPARTMENT
By Rohan Verma

Amritsar, 28 November 2026: A one-day workshop on "Foundations of Problem Solving in C" was organised by the Department of Computer Applications for Semester-I MCA students in the main auditorium.

Over 120 students attended the session, which was inaugurated by Dr. Meera Nair, Head of Department. Resource person Prof. R. K. Gupta demonstrated practical techniques for writing clean algorithms, flowcharts, and bug-free C programs. In the afternoon, students participated in a hands-on lab session solving real examination problems.

The workshop concluded with a vote of thanks and certificate distribution. Participants found the session highly informative and requested more such practical workshops in the future.`
      },
      {
        title: 'Model Report 2: Analytical Report on Campus Library Usage',
        prompt:
          'Write a short analytical report on low evening attendance in the college library with recommendations.',
        content: `REPORT ON EVENING USAGE OF COLLEGE LIBRARY
By Student Library Committee

Amritsar, 1 December 2026: A survey of 100 postgraduate students was conducted last week to examine why evening attendance in the central library remains below 20%.

The findings revealed three main issues: limited availability of core Semester-I reference books, inadequate lighting in the reading hall, and the absence of drinking water on the second floor. Nearly 75% of respondents stated they would use the library until 7:00 PM if these facilities improved.

It is recommended that the administration procure 15 additional copies of prescribed textbooks, upgrade the reading-hall LED lights, and install a water cooler on the second floor.`
      }
    ],
    questions: [
      {
        id: 'eng-b2-q1',
        category: 'Report Writing',
        question: 'What is a report, and what are its two main types?',
        answer:
          'A report is a factual account of an event or investigation. Its two main types are Informative reports (presenting facts of an event) and Analytical reports (examining a problem and offering conclusions/recommendations).\n\nRemember with an analogy: An informative report is a cricket scorecard showing what happened; an analytical report is the coach’s review explaining why the team lost and how to improve.'
      },
      {
        id: 'eng-b2-q2',
        category: 'Report Writing',
        question: 'State four essential rules for writing a good report.',
        answer:
          '1. Mention date and place clearly. 2. Write in third person (no I/you) and objective tone. 3. Include only verified facts—never invent details. 4. Keep sentences brief and answer What, Where, When, Who, Why, and How.\n\nRemember with an analogy: A news reporter is like a camera lens—it records exactly what happened on the spot without inserting its own feelings.'
      },
      {
        id: 'eng-b2-q3',
        category: 'Report Writing',
        question: 'List the five parts of a standard report format.',
        answer:
          '1. Headline, 2. Byline (By [Reporter]), 3. Opening Paragraph (Place, Date + overview), 4. Details (Body), and 5. Conclusive Statement / Recommendations.\n\nRemember with an analogy: Like a short documentary—title card (Headline), director credit (Byline), opening scene (Intro), main story (Details), and closing message (Conclusion).'
      }
    ],
    revision: {
      summaryPoints: [
        'Format: Headline -> Byline -> Place, Date + Opening -> Details (5Ws & 1H) -> Conclusion.',
        'Use third person, past tense, passive voice, and strictly factual tone.',
        'Two types: Informative (events/news) and Analytical (issues + recommendations).'
      ]
    }
  },

  'eng-b3-effective-writing-supplementary': {
    whatItMeans:
      'This lesson covers Guidelines for Effective Writing (asked in the 2024 PYQ) plus two supplementary formats—Resume Preparation and Notice Writing—that appear in past university papers but are not listed in the official ENL1001 syllabus.',
    importantPoints: [
      'Guidelines for Effective Writing (Syllabus-aligned / 2024 PYQ Q5): Know your purpose and audience, plan an outline, use simple and concise words, keep one clear idea per paragraph, use active/passive voice appropriately, and proofread for grammar and spelling.',
      'SUPPLEMENTARY (PYQ-only, NOT in official ENL1001 syllabus): Notice Writing and Resume Preparation are included below strictly as quick backup for past-paper patterns.'
    ],
    examples: [
      {
        title: 'Supplementary Format 1 (PYQ): Notice Writing',
        prompt:
          'As President of the Computer Club, write a notice inviting students to a workshop by a professor in your department (2024 PYQ Q8).',
        content: `ABC COLLEGE, AMRITSAR
NOTICE

3 December 2026

WORKSHOP ON PROBLEM SOLVING & C PROGRAMMING

All Semester-I students are informed that the Computer Club is organising a one-day workshop conducted by Prof. A. K. Sharma, Department of Computer Applications.

Date: 10 December 2026
Time: 10:00 AM to 1:00 PM
Venue: Seminar Hall, Block B

Interested students may register with the undersigned by 7 December 2026.

[Your Name]
President, Computer Club`,
        note: 'Supplementary (PYQ-only). Keep notices inside a clean box/border in exams, under 50–70 words.'
      },
      {
        title: 'Supplementary Format 2 (PYQ): Concise Resume Outline',
        prompt:
          'Prepare a resume for the post of Junior Software Trainee / System Analyst (2018 & 2024 PYQs).',
        content: `RAHUL MEHTA
Amritsar, Punjab | +91-98XXXXXXXX | rahul.mehta@email.com

CAREER OBJECTIVE
To apply my programming and analytical skills in a growth-oriented organisation.

EDUCATION
- MCA (FYIP), ABC University — Pursuing (Semester-I)
- Class XII (CBSE) — 88% (2025)

TECHNICAL SKILLS
- Languages: C, HTML, CSS
- Tools: VS Code, Git

PROJECTS & ACHIEVEMENTS
- Built an offline Exam Prep Web App using React and TypeScript.
- Secured 1st prize in College Coding Quiz (2026).

PERSONAL DETAILS
- Languages Known: English, Hindi, Punjabi
- Declaration: I hereby declare that the above information is true to the best of my knowledge.`,
        note: 'Supplementary (PYQ-only). Keep a resume neat, reverse-chronological, and one page.'
      }
    ],
    questions: [
      {
        id: 'eng-b3-q1',
        category: 'Descriptive',
        question: 'What are the key guidelines for effective writing? (2024 PYQ)',
        answer:
          '1. Clarity of purpose (know why you are writing). 2. Know your audience. 3. Plan/outline points before writing. 4. Use simple, direct language (avoid jargon and wordiness). 5. Maintain unity and coherence (one main idea per paragraph). 6. Proofread for grammar, spelling, and punctuation.\n\nRemember with an analogy: Packing a suitcase for a trip—know where you’re going (purpose), pack only what you need (conciseness), fold neatly into compartments (paragraphs), and zip-check before leaving (proofread).'
      },
      {
        id: 'eng-b3-q2',
        category: 'Short Answer',
        question: '[Supplementary PYQ] What is the role of a well-written resume in getting a job?',
        answer:
          'A resume is your first impression on an employer—it summarises your qualifications, skills, and achievements in seconds and helps you get shortlisted for an interview.\n\nRemember with an analogy: A resume is like a restaurant’s front-window menu—it highlights your best dishes clearly so the customer decides to step inside.'
      }
    ],
    revision: {
      summaryPoints: [
        'Effective writing = Purpose + Audience + Outline + Simplicity + Coherence + Proofreading.',
        'Notice & Resume are supplementary PYQ formats (not in the official ENL1001 syllabus).'
      ]
    }
  }
};
