import type { ModelDocument, SolvedPYQ } from '../types/syllabus';

export const REPORT_FORMAT_TEMPLATE = `[HEADLINE / TITLE]
By [Reporter's Name]

[Place], [Date]: [Opening Paragraph — State what happened, where, when, and who organised/attended.]

[Body Paragraph(s) — Give factual details in sequence: why and how it happened, key highlights, or findings.]

[Closing Paragraph — State the outcome, valedictory note, or recommendations.]`;

export const REPORT_FORMAT_NOTES = [
  'Write in the third person (avoid I, me, you) and past tense.',
  'Keep the tone objective, factual, and concise—do not invent facts.',
  'Cover the 5Ws and 1H: What, Where, When, Who, Why, and How.',
];

export const MODEL_REPORTS: ModelDocument[] = [
  {
    title: 'Model Report 1: College Event Report (Informative)',
    prompt:
      'Write a report for your college magazine on a one-day Technical Seminar organised by your department.',
    content: `ONE-DAY TECHNICAL SEMINAR HELD AT MCA DEPARTMENT
By Rohan Verma

Amritsar, 28 November 2026: A one-day seminar on "Modern Web Development and Problem Solving" was organised by the Department of Computer Applications for Semester-I MCA students in the main auditorium.

Over 120 students attended the event, which was inaugurated by Dr. Meera Nair, Head of Department. Resource person Prof. R. K. Gupta demonstrated practical techniques for building responsive web applications and answered student queries. In the afternoon, participants completed a hands-on lab session.

The seminar concluded with a vote of thanks and certificate distribution. Students found the session highly useful for their semester projects.`,
  },
  {
    title: 'Model Report 2: News / Press Report (Informative)',
    prompt:
      'Write a brief newspaper report on a regional inter-college sports meet held in your city.',
    content: `REGIONAL INTER-COLLEGE SPORTS MEET CONCLUDES
By Sandhya Sharma

Amritsar, 24 November 2026: The three-day Regional Inter-College Sports Meet concluded yesterday at the University Sports Complex, with eight colleges participating across athletics, badminton, and basketball.

All events were well organised, and a medical team remained on standby throughout the tournament. The chief guest, Mr. J. A. Chopra, distributed medals and trophies to the winning teams on the final day, praising the discipline and sportsmanship shown by the athletes.

Participants and coaches thanked the organisers for the smooth arrangements and expressed hope for more such tournaments next year.`,
  },
  {
    title: 'Model Report 3: Analytical Report with Recommendations',
    prompt:
      'Write a short report on low evening attendance in the college library with practical recommendations.',
    content: `REPORT ON EVENING USAGE OF COLLEGE LIBRARY
By Student Library Committee

Amritsar, 1 December 2026: A survey of 100 postgraduate students was conducted last week to examine why evening attendance in the central library remains below 20 percent.

The findings revealed three main issues: limited copies of prescribed Semester-I textbooks, dim lighting in the reading hall, and no drinking water facility on the second floor. Nearly 75 percent of surveyed students stated they would study in the library until 7:00 PM if these issues were resolved.

It is recommended that the college procure 15 additional copies of core textbooks, upgrade the reading-hall lighting, and install a water cooler on the second floor.`,
  },
];

export const REPORT_PYQS: SolvedPYQ[] = [];

