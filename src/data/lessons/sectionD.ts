import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_D_LESSONS: Record<string, TopicLessonContent> = {
  'eng-d1-main-ideas-ehft': {
    whatItMeans:
      'Section 2 of Making Connections (Skills & Strategies 4: Main Ideas) teaches how to find the main idea of complex academic paragraphs using the EHFT Strategy (Early Hypothesis Formation and Testing).',
    importantPoints: [
      'The Main Idea is the single most important point a paragraph makes; all other sentences are supporting details or examples.',
      'EHFT 5-Step Strategy: (1) Read sentence 1 and form Hypothesis 1 (H1). (2) Read sentence 2—does it support H1? (3) Watch for pivot/contrast words like "however", "although", "in spite of", "as a result"—if the direction shifts, REVISE your hypothesis! (4) Test remaining sentences. (5) Confirm using the continuing idea in the first sentence of the NEXT paragraph.',
      'Common exam trap: Distractor options often copy just one example, one statistic, or only the first sentence before a "however" pivot.'
    ],
    examples: [
      {
        title: 'EHFT Trace Example (from Section 2 Skill Practice)',
        content: `Paragraph opening:
"Heart surgery, in spite of its enormous progress since the 1970s, still has a number of weaknesses as an answer to heart disease. First, it attracts money away from prevention..."

- Sentence 1 -> H1: Despite progress, heart surgery STILL HAS WEAKNESSES.
- Pivot phrase: "in spite of ... still has" signals the real main idea is the weaknesses, NOT the progress.
- Trap option to reject: "Heart surgery has made great progress since the 1970s" (only half of sentence 1!).
- Correct main idea: "Heart surgery is not a perfect solution to heart disease."`
      }
    ],
    questions: [
      {
        id: 'eng-d1-q1',
        category: 'Descriptive',
        question: 'Explain the EHFT strategy for finding the main idea of a paragraph.',
        answer:
          'EHFT stands for Early Hypothesis Formation and Testing: (1) Read the first sentence and form a guess (H1). (2) Check each following sentence—keep H1 if supported, or revise it if a pivot word like "however" or "although" changes direction. (3) Confirm your final main idea with the continuing idea in the next paragraph.\n\nRemember with an analogy: A detective arriving at a scene forms an initial theory from the first clue, updates it if a new witness contradicts it, and confirms it when the next chapter opens.'
      },
      {
        id: 'eng-d1-q2',
        category: 'Short Answer',
        question: 'Why are pivot words like "however" and "although" critical in Section 2 readings?',
        answer:
          'They signal that the author is shifting direction—the real main idea usually comes AFTER the pivot word, while the opening sentence was just setup.\n\nRemember with an analogy: A road sign saying "Detour Ahead"—if you ignore it and keep driving straight, you miss where the road actually goes.'
      },
      {
        id: 'eng-d1-q3',
        category: 'Short Answer',
        question: 'How do you distinguish a main idea from a supporting detail in an MCQ?',
        answer:
          'A supporting detail gives one specific example, date, or statistic; the main idea covers the whole paragraph’s message.\n\nRemember with an analogy: The main idea is the umbrella; specific statistics and examples are the people standing underneath it.'
      }
    ],
    revision: {
      summaryPoints: [
        'EHFT: Form H1 at sentence 1 -> Test each sentence -> Revise on "however/although" -> Confirm with next paragraph.',
        'Reject MCQ options that only mention one example, statistic, or pre-pivot setup.'
      ]
    }
  },

  'eng-d2-inferences-tone-purpose': {
    whatItMeans:
      'Advanced academic reading goes beyond surface facts to infer what the author implies, identify the author’s tone/purpose, and predict what came before or after a passage (directly tested in 2024 PYQ Q3).',
    importantPoints: [
      'Inference / Implied Meaning: Drawing a logical conclusion from clues in the text even when it is not stated word-for-word.',
      'Author’s Purpose & Tone: Is the writer informing objectively, arguing for a solution, warning about risks, or presenting a balanced "good news / bad news" view?',
      'Preceding Paragraph Prediction: Look closely at the VERY FIRST sentence of the passage—words like "The railroad was NOT the FIRST institution..." imply the previous paragraph discussed an earlier institution or background!',
      'Following Paragraph Prediction: Look at the LAST sentence—if it introduces a new question or "two reasons", the next paragraph will explain those reasons.'
    ],
    examples: [
      {
        title: '2024 PYQ Pattern: Predicting Preceding Paragraph & Implied Meaning',
        content: `Opening sentence (from 2024 PYQ):
"The railroad was not the first institution to impose regularity on society, or to draw attention to the importance of precise time keeping."

- Preceding paragraph clue: "not the first institution" + "railroad" -> implies the preceding paragraph discussed the regulatory effect of the railroad on society before stepping back to earlier times.
- Author's tone: Balanced and analytical—explains why shared timekeeping holds modern society together.`
      }
    ],
    questions: [
      {
        id: 'eng-d2-q1',
        category: 'Definition',
        question: 'What is an inference in reading comprehension?',
        answer:
          'An inference is a logical conclusion drawn from evidence and clues in the passage rather than from a directly stated sentence.\n\nRemember with an analogy: Seeing wet umbrellas and puddles outside a café—nobody told you it rained, but you infer it from the clues.'
      },
      {
        id: 'eng-d2-q2',
        category: 'Short Answer',
        question: 'How do you answer a question asking "What did the paragraph preceding the passage most probably discuss?"',
        answer:
          'Read the first sentence of the passage carefully for backward-looking clues (e.g., "Another factor...", "Not the first...", "This shift...") that point directly to what was just discussed.\n\nRemember with an analogy: Walking into a room and hearing someone say "That second reason is why we left"—you immediately know the sentence right before was about the first reason.'
      },
      {
        id: 'eng-d2-q3',
        category: 'Short Answer',
        question: 'How do you identify an author’s tone in an academic passage?',
        answer:
          'Check word choices: neutral facts indicate an informative tone; "urgent/danger/must" indicates a cautionary/persuasive tone; showing both progress and problems indicates a balanced tone.\n\nRemember with an analogy: Listening to someone’s voice on the phone—even without seeing their face, their choice of words tells you whether they are calm, worried, or excited.'
      }
    ],
    revision: {
      summaryPoints: [
        'Inference = logical conclusion from text clues (not wild guessing).',
        'Preceding paragraph = check Sentence 1 for backward clues.',
        'Tone = informative, balanced, critical, or cautionary.'
      ]
    }
  },

  'eng-d3-complex-passage-practice': {
    whatItMeans:
      'Practice applying Section 2 skills—paragraph-level main idea matching, vocabulary in context, inference, and author’s purpose—on multi-paragraph academic passages.',
    importantPoints: [
      'Read multi-paragraph passages paragraph by paragraph: note each paragraph’s one-line main idea in the margin.',
      'Check how Paragraph 2 connects to Paragraph 1 (contrast, cause-effect, or next step).',
      'Always verify your MCQ choice against the exact paragraph evidence.'
    ],
    readingPassages: [
      {
        title: 'Original Practice Passage: Remote Work and Urban Change',
        label: 'Original Practice Material — Section 2 Pattern',
        passage: [
          'For over a century, daily work followed a predictable rhythm: millions of employees commuted from quiet suburbs into crowded city centres every morning and returned home at dusk. Although this pattern shaped modern transport networks and office districts, advances in high-speed internet have steadily challenged the idea that desk work requires physical presence.',
          'During the early 2020s, widespread adoption of remote work demonstrated that many software, design, and administrative tasks could be completed effectively from home. Companies saved substantially on office rent, while workers gained hours previously lost to traffic. However, managers soon noticed a hidden cost: spontaneous collaboration declined, and younger employees struggled to learn informal skills without mentors nearby.',
          'Consequently, most organisations are now adopting hybrid schedules that combine two or three days in the office with remote days at home. This balanced model aims to preserve deep, distraction-free focus while still protecting teamwork and mentorship.'
        ],
        mcqs: [
          {
            question: 'Using the EHFT strategy, what is the main idea of Paragraph 2?',
            options: [
              '(a) Remote work completely failed and was abandoned by all companies.',
              '(b) Remote work brought clear benefits like cost and time savings, but also reduced spontaneous collaboration and mentoring.',
              '(c) High-speed internet is too expensive for suburban households.',
              '(d) Younger employees prefer working from home every day.'
            ],
            correctIndex: 1,
            explanation:
              'Paragraph 2 starts with benefits (rent/time saved) and pivots at "However" to drawbacks (less collaboration and mentoring), giving a balanced main idea.'
          },
          {
            question: 'In Paragraph 1, the word "predictable" most nearly means:',
            options: [
              '(a) Dangerous',
              '(b) Regular and expected',
              '(c) Confusing',
              '(d) Temporary'
            ],
            correctIndex: 1,
            explanation:
              'The sentence describes a century-long daily routine of morning commutes and evening returns—a regular, expected pattern.'
          },
          {
            question: 'What does Paragraph 3 imply about why companies chose hybrid schedules?',
            options: [
              '(a) Neither 100% remote nor 100% office work alone solved every need.',
              '(b) Internet speeds became slower in city centres.',
              '(c) Office rent became free in 2026.',
              '(d) Traffic jams disappeared completely.'
            ],
            correctIndex: 0,
            explanation:
              'Combining remote days (for focus) and office days (for teamwork/mentorship) implies each mode has strengths the other lacks.'
          }
        ],
        shortQuestions: [
          {
            question: 'Name two benefits of remote work mentioned in Paragraph 2.',
            answer: 'Companies saved on office rent, and workers saved hours previously lost to traffic.'
          },
          {
            question: 'What is the author’s tone in the passage?',
            answer: 'Objective and balanced—presenting both the advantages and limitations of remote work before explaining the hybrid compromise.'
          }
        ]
      }
    ],
    questions: [
      {
        id: 'eng-d3-q1',
        category: 'Reading MCQ',
        question: 'When matching main ideas to paragraphs in a multi-paragraph article, what is the fastest reliable method?',
        answer:
          'Summarise each paragraph in one short phrase (e.g., Para 1 = old commute pattern; Para 2 = remote pros & cons; Para 3 = hybrid solution) and match each phrase to the option that covers the whole paragraph.\n\nRemember with an analogy: Writing a one-line label on each moving box before loading a truck—you immediately know which box holds what without unpacking it.'
      },
      {
        id: 'eng-d3-q2',
        category: 'Vocabulary',
        question: 'How do you determine the meaning of an unfamiliar word in context?',
        answer:
          'Read the whole sentence and neighbouring sentences for synonyms, contrast words ("although/unlike"), or examples that reveal the word’s role.\n\nRemember with an analogy: Solving a missing puzzle piece by looking at the colours and shapes of the pieces surrounding the empty gap.'
      }
    ],
    revision: {
      summaryPoints: [
        'Multi-paragraph strategy: Note a 5-word label for each paragraph as you read.',
        'Watch Paragraph 2+ openings for transitions ("However", "Consequently", "This shift").',
        'Context clues = check surrounding synonyms, contrasts, and examples.'
      ]
    }
  }
};
