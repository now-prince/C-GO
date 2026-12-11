export const IT_EXAM_META = {
  id: 'fundamentals-of-it' as const,
  title: 'Fundamentals of IT',
  courseCode: 'CSL1014',
  programme: 'MCA (Five Year Integrated Programme) · Semester-I',
  totalTopics: 30,
  totalSections: 4,
};

export const IT_SECTIONS = [
  {
    id: 'section-a' as const,
    label: 'Section A',
    title: 'Computer Basics & Operating Systems',
    description:
      'Introduction, evolution and generations of computers, classification and applications, OS functions and types, booting process, and Windows & non-Windows OS fundamentals.',
  },
  {
    id: 'section-b' as const,
    label: 'Section B',
    title: 'Computer Organization & IT Basics',
    description:
      'Basic computer organization and architecture, I/O devices, CPU, memory organization and storage units, information processing, and role of IT & the Internet.',
  },
  {
    id: 'section-c' as const,
    label: 'Section C',
    title: 'Internet & Emerging IT',
    description:
      'Internet evolution and terminology, data transmission modes and networks, protocols, applications and computer ethics, E-Commerce & EDI, smart cards, mobile communication, and IPTV.',
  },
  {
    id: 'section-d' as const,
    label: 'Section D',
    title: 'Technology & Software Trends',
    description:
      'Blockchain, IoT, AI & ML, conversational interfaces, AR & VR, cloud computing, Linux & open-source software, enterprise software, Java, Web Services & SOA, and software outsourcing.',
  },
];
