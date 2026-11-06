import type { ModelDocument, SolvedPYQ } from '../types/syllabus';

export const FORMAL_LETTER_TEMPLATE = `[Sender's Name]
[Sender's Address]

[Recipient's Designation]
[Company / Organisation Name]
[Address]

[Date]

Subject: [Brief one-line purpose]

Respected Sir/Madam,

[Opening Paragraph: Introduce yourself and state the purpose of the letter concisely.]

[Main Body: Provide essential details, reasons, or itemised lists.]

[Closing Paragraph: State the requested action and thank the recipient.]

Yours sincerely,
[Your Full Name]`;

export const LETTER_FORMAT_NOTES = [
  'Formal letters (to officials, editors, suppliers) use the full block format above with Subject and "Respected Sir/Madam" (or "Dear Sir/Madam").',
  'Informal letters (to parents, friends) use only Sender’s Address, Date, Salutation (e.g., "Dear Mother,"), Body, and "Yours affectionately, [Name]".',
  'Keep language polite, direct, and free of slang.',
];

export const MODEL_LETTERS: ModelDocument[] = [
  {
    title: 'Model Letter 1: Letter to the Editor (Public / Civic Issue)',
    prompt:
      'Write a letter to the Editor of a newspaper highlighting the poor condition of roads in your locality.',
    content: `Aarav Sharma
14 Model Town
Jalandhar

3 December 2026

The Editor
The Tribune
Chandigarh

Subject: Poor condition of roads in Model Town

Respected Sir/Madam,

Through the columns of your esteemed newspaper, I wish to draw the attention of the municipal authorities to the damaged roads in Model Town.

Heavy rains have left deep potholes along the main streets, causing daily traffic congestion and frequent accidents for two-wheeler riders and schoolchildren. Despite repeated complaints to the local office, repair work has not yet started.

I request the concerned authorities to repair the roads on an urgent basis.

Yours sincerely,
Aarav Sharma`,
  },
  {
    title: 'Model Letter 2: Complaint Regarding Damaged Delivery',
    prompt:
      'Write a formal complaint letter to an equipment supplier regarding damaged goods delivered to your department.',
    content: `Lab Coordinator
Department of Computer Applications
ABC College, Amritsar

3 December 2026

The Customer Support Manager
TechEquip Solutions
New Delhi

Subject: Complaint regarding damaged delivery (Order #4082)

Respected Sir/Madam,

I am writing to report that five digital multimeters delivered under Order #4082 on 1 December 2026 arrived with cracked screens due to poor packaging.

Since our semester practicals begin next week, please arrange for an immediate replacement of the damaged units. Copies of the invoice and delivery receipt are enclosed for your reference.

Thank you for resolving this matter promptly.

Yours sincerely,
[Your Name]`,
  },
  {
    title: 'Model Letter 3: Enquiry / Request Letter (Internship Permission)',
    prompt:
      'Write a letter to the Training Manager of an IT firm enquiring about summer internship opportunities.',
    content: `Priya Verma
MCA (Semester-I)
ABC University, Amritsar

3 December 2026

The Training Manager
InfoTech Systems Pvt. Ltd.
Chandigarh

Subject: Enquiry regarding summer internship opportunity

Respected Sir/Madam,

I am a Semester-I student of the MCA (Five Year Integrated Programme) at ABC University. I am writing to enquire whether your organisation offers a six-week summer internship for first-year computing students.

I have completed foundational coursework in C programming and web development and am eager to gain practical industry experience under your team’s guidance.

Kindly let me know the application procedure and required documents.

Yours sincerely,
Priya Verma`,
  },
];

export const LETTER_PYQS: SolvedPYQ[] = [
  {
    year: '2024 PYQ (Question 6)',
    question:
      'Write a letter to Unique Books Private Ltd., New Delhi, to supply the books you need for your college library.',
    answer: `Librarian
Department of Computer Applications
ABC College, Amritsar

3 December 2026

The Sales Manager
Unique Books Private Ltd.
New Delhi

Subject: Order for supply of books for the college library

Respected Sir/Madam,

I am writing on behalf of the Department of Computer Applications to place an order for the following books required for our college library:

1. The Written Word by Vandana R. Singh — 15 copies
2. Making Connections (2nd Edition) by Kenneth J. Pakenham — 15 copies
3. Let Us C by Yashavant Kanetkar — 10 copies

Please ensure that all books are the latest editions and in undamaged condition. Kindly offer your institutional discount and deliver the consignment within 15 days. Payment will be released promptly upon receipt and verification of the bill.

Thank you for your prompt attention.

Yours sincerely,
[Your Name]
Librarian`,
  },
  {
    year: '2018 PYQ (Question 5)',
    question:
      'Write a letter to your mother for the permission to take part in World Tour organized by the Youth Club.',
    answer: `Hostel Room 12
ABC University
Amritsar

3 December 2026

Dear Mother,

I hope this letter finds you and everyone at home in good health. My Semester-I classes and internal assessments are going smoothly.

I am writing to ask for your permission to join an educational World Tour organised by our university’s Youth Club during the upcoming winter break. The ten-day tour will visit Singapore and Malaysia under the supervision of two senior faculty members, and all travel, lodging, and safety arrangements are handled by the university.

Participation will give me valuable cultural exposure and help me grow more independent. The total fee is ₹35,000, and the last date to register is 15 December 2026. Please let me know if I may go.

Give my regards to Father and love to everyone at home.

Yours affectionately,
[Your Name]`,
  },
];

