import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_C_LESSONS: Record<string, TopicLessonContent> = {
  'eng-c1-reading-skills-purposes': {
    whatItMeans:
      'Reading is not just pronouncing words on a page—it is actively understanding the writer’s message, purpose, and ideas (tested directly in both the 2018 and 2024 PYQs).',
    importantPoints: [
      'Tactics to enhance reading skills: Previewing (title/headings), Skimming (fast reading for main idea), Scanning (searching for specific dates/names/facts), Active questioning, Guessing meaning from context, and Summarising.',
      'Reading for meaning: Connecting words to ideas, spotting main vs supporting details, and understanding implied meaning rather than translating word-by-word.',
      'Four main purposes of reading: (1) For information/study, (2) For pleasure/entertainment, (3) For critical analysis/evaluation, and (4) For specific instructions/tasks.'
    ],
    examReadyAnswer:
      'Reading skills can be enhanced through active strategies such as previewing the text, skimming for the main idea, scanning for specific facts, identifying continuing ideas and cause-effect markers, guessing unfamiliar vocabulary from context, and summarising paragraphs in one’s own words. Reading for meaning means grasping the author’s central message and relationships between ideas rather than mechanically decoding individual words.',
    questions: [
      {
        id: 'eng-c1-q1',
        category: 'Descriptive',
        question: 'What are the tactics and strategies to enhance reading skills? (2024 PYQ)',
        answer:
          '1. Previewing titles and headings before reading. 2. Skimming quickly for the overall main idea. 3. Scanning for specific facts or keywords. 4. Using context clues for unknown words instead of stopping at every word. 5. Tracking transitions (this/these, however, because). 6. Summarising each paragraph briefly.\n\nRemember with an analogy: Exploring a new city—first look at the map (preview), drive the main highway to see the layout (skim), check street signs for one shop (scan), and note landmarks so you don’t get lost.'
      },
      {
        id: 'eng-c1-q2',
        category: 'Descriptive',
        question: 'What is involved in reading for meaning? State the different purposes of reading. (2024 PYQ)',
        answer:
          'Reading for meaning involves understanding the central idea, separating key points from examples, and inferring what the author implies. The main purposes of reading are: (1) Information/academic study, (2) Pleasure/recreation, (3) Critical evaluation, and (4) Practical instruction (e.g., manuals/recipes).\n\nRemember with an analogy: Reading words without meaning is like hearing musical notes without recognising the song; reading for meaning is hearing the actual melody.'
      },
      {
        id: 'eng-c1-q3',
        category: 'Short Answer',
        question: 'Distinguish between skimming and scanning.',
        answer:
          'Skimming is reading quickly to get the general main idea or gist of a passage. Scanning is looking rapidly for a specific piece of information (such as a date, name, or statistic).\n\nRemember with an analogy: Skimming is flipping through a magazine to see what articles are inside; scanning is running your finger down a train timetable to find the 8:15 AM departure.'
      }
    ],
    revision: {
      summaryPoints: [
        'Tactics: Preview -> Skim (gist) -> Scan (specific fact) -> Context clues -> Transitions -> Summarise.',
        'Reading for meaning = grasping ideas, not word-by-word translation.',
        'Purposes: Information, Pleasure, Critical evaluation, Practical instructions.'
      ]
    }
  },

  'eng-c2-continuing-ideas': {
    whatItMeans:
      'In Making Connections (Section 1, Skills & Strategies 1), "Continuing Ideas" are words like this, these, that, such + a general noun that refer back to an idea already introduced in the previous sentence.',
    importantPoints: [
      'Spot the markers: this, these, that, those, such + a noun (e.g., "This progress", "These demands", "Such an increase").',
      'Common continuing-idea nouns: progress, change, discovery, link, risk, requirement, prediction, lack, assistance, increase, failure, views, tendency, attitude, achievement.',
      'Exam strategy: Whenever you see "This [noun]..." or "What does \'this phrase\' refer to?", look back at the immediately preceding sentence and ask: "What just happened?"'
    ],
    examples: [
      {
        title: 'Continuing Idea Examples (from Section 1 Skill Practice)',
        content: `1. "The condition of the patient has improved in 24 hours. This progress..."
   -> "This progress" refers to the patient's improved condition.

2. "Workers are asking for a 20% wage increase and longer vacations. These demands..."
   -> "These demands" refers to the wage increase and longer vacations.

3. "In poorer countries, there are not enough doctors. This lack..."
   -> "lack" continues the idea of "not enough".`
      }
    ],
    questions: [
      {
        id: 'eng-c2-q1',
        category: 'Short Answer',
        question: 'What is a continuing idea marker, and how do you find what it refers to?',
        answer:
          'A continuing idea marker is a reference word like this, these, that, or such (often paired with a summary noun like "this change" or "these attempts"). To find its referent, read the previous sentence and identify the event or fact it summarises.\n\nRemember with an analogy: A pronoun like "this problem" is a relay baton—you look at the runner right behind you to see who passed it.'
      },
      {
        id: 'eng-c2-q2',
        category: 'Vocabulary',
        question: 'Fill the continuing-idea noun: "The cost of health care rose by 14 percent last year. This _____ (lack / increase) worried families."',
        answer:
          'increase — because "rose by 14 percent" means going up.\n\nRemember with an analogy: If a thermometer climbs from 30°C to 38°C, the single summary word for that rise is an "increase".'
      },
      {
        id: 'eng-c2-q3',
        category: 'Reading MCQ',
        question: '"The first three tests of the new plane failed. These _____ will delay delivery." Choose: (a) views (b) failures (c) predictions.',
        answer:
          '(b) failures — "failed" in sentence 1 is directly continued by the noun "failures" in sentence 2.\n\nRemember with an analogy: Three burnt cakes in the oven are summarised in the next sentence as "these failures".'
      }
    ],
    revision: {
      summaryPoints: [
        'Markers: this, these, that, such + summary noun.',
        'Always check the sentence BEFORE the marker to find what it refers to.',
        'Common nouns: progress, change, discovery, link, risk, lack, increase, failure, views.'
      ]
    }
  },

  'eng-c3-cause-and-effect': {
    whatItMeans:
      'Cause and Effect (Making Connections, Section 1, Skills & Strategies 2) explains WHY something happened (the cause) and WHAT happened as a result (the effect).',
    importantPoints: [
      'Common Cause -> Effect markers: because of, due to, on account of, thanks to, caused by, led to, resulted in, brought about, contributed to, responsible for.',
      'Order can reverse: "Because of rain [Cause], the match was cancelled [Effect]" OR "Pollution [Effect] is caused by factories [Cause]".',
      'Watch for cause-effect chains (A -> B -> C): e.g., High oil prices -> 55 mph speed limit -> Fewer highway deaths.'
    ],
    examples: [
      {
        title: 'Identifying Cause, Effect & Markers',
        content: `1. "Pollution is caused by coal power plants."
   Marker: caused by | Cause: coal power plants | Effect: pollution

2. "A factory closed down. This resulted in 1,500 people losing jobs."
   Marker: resulted in | Cause: factory closed | Effect: 1,500 job losses

3. "Thanks to medical advances, childhood diseases are no longer fatal."
   Marker: Thanks to | Cause: medical advances | Effect: diseases no longer fatal`
      }
    ],
    questions: [
      {
        id: 'eng-c3-q1',
        category: 'Short Answer',
        question: 'List six common cause-and-effect markers in academic reading.',
        answer:
          'because of, due to, caused by, resulted in, led to, and contributed to (also: brought about, thanks to, responsible for).\n\nRemember with an analogy: Cause-and-effect markers are traffic arrows between two dominoes—they show which domino fell first and which one it knocked over.'
      },
      {
        id: 'eng-c3-q2',
        category: 'Short Answer',
        question: 'Identify the Cause and Effect: "The flight was delayed three hours due to a severe storm."',
        answer:
          'Marker: "due to". Cause: severe storm. Effect: flight delayed three hours.\n\nRemember with an analogy: Wet pavement (effect) after heavy rain (cause)—the rain happened first and made the road wet.'
      },
      {
        id: 'eng-c3-q3',
        category: 'Vocabulary',
        question: 'Fill the marker: "Improvements in diagnosis have _____ (blamed / contributed to) falling death rates."',
        answer:
          'contributed to — meaning played a positive part in causing the result.\n\nRemember with an analogy: Good sleep, healthy food, and exercise all "contribute to" winning a race—each one adds a piece to the result.'
      }
    ],
    revision: {
      summaryPoints: [
        'Cause = WHY; Effect = WHAT happened.',
        'Phrases: because of, due to, thanks to, on account of.',
        'Verbs: caused by, led to, resulted in, brought about, contributed to.'
      ]
    }
  },

  'eng-c4-passive-voice-comprehension': {
    whatItMeans:
      'In academic reading (Making Connections, Section 1, Skills & Strategies 3), writers frequently use Passive Voice (be + past participle) to focus on the result or action rather than who performed it.',
    importantPoints: [
      'Passive formula: Form of "to be" (is, are, was, were, be, been, being) + Past Participle (+ optional "by + agent").',
      'Example: Active = "Doctors treat patients." Passive = "Patients are treated (by doctors)."',
      'Why academic texts use passive: Emphasises discoveries, diseases, or results when the researcher is unknown or less important.'
    ],
    readingPassages: [
      {
        title: 'Original Practice Passage (Exam-Style Reading Comprehension)',
        label: 'Original Practice Material — Section 1 Pattern',
        passage: [
          'Urban green spaces—such as public parks, tree-lined streets, and community gardens—have been shown to improve both physical and mental health in crowded cities. When residents have safe parks within walking distance, daily walking increases and stress levels drop noticeably.',
          'However, in many rapidly growing towns, green spaces are often replaced by concrete parking lots and shopping complexes. As a result, summer temperatures rise because concrete absorbs and traps heat. Urban planners now warn that unless cities protect existing parks, public health costs will continue to climb.'
        ],
        mcqs: [
          {
            question: 'What is the main idea of the passage?',
            options: [
              '(a) Shopping complexes create more jobs than public parks.',
              '(b) Urban green spaces improve health, but rapid concrete development threatens them.',
              '(c) People only walk when temperatures are cool.',
              '(d) Concrete parking lots are cheaper to build than gardens.'
            ],
            correctIndex: 1,
            explanation:
              'Paragraph 1 explains the health benefits of green spaces, and Paragraph 2 explains how concrete development threatens them and raises temperatures.'
          },
          {
            question: 'The phrase "As a result" in Paragraph 2 introduces:',
            options: [
              '(a) A continuing definition',
              '(b) An opposite opinion',
              '(c) An effect caused by replacing parks with concrete',
              '(d) A historical example'
            ],
            correctIndex: 2,
            explanation:
              '"As a result" is a cause-effect marker linking concrete development (cause) to rising summer temperatures (effect).'
          },
          {
            question: 'Which verb phrase in Paragraph 1 is in the passive voice?',
            options: [
              '(a) improve',
              '(b) have been shown',
              '(c) increases',
              '(d) drop'
            ],
            correctIndex: 1,
            explanation:
              '"have been shown" follows the passive formula: have + been + past participle (shown).'
          }
        ],
        shortQuestions: [
          {
            question: 'Why do summer temperatures rise when parks are replaced by concrete?',
            answer: 'Because concrete absorbs and traps heat.'
          },
          {
            question: 'What do urban planners warn will happen if cities fail to protect parks?',
            answer: 'Public health costs will continue to climb.'
          }
        ]
      }
    ],
    questions: [
      {
        id: 'eng-c4-q1',
        category: 'Definition',
        question: 'How do you recognise a passive sentence in an academic passage?',
        answer:
          'Look for a form of "to be" (is, are, was, were, been, be) followed by a past participle verb (e.g., "has been developed", "can be prevented").\n\nRemember with an analogy: In an active sentence, the subject throws the ball ("The boy kicked the ball"); in passive, the ball is on the receiving end ("The ball was kicked").'
      },
      {
        id: 'eng-c4-q2',
        category: 'Short Answer',
        question: 'Why do scientific and medical articles frequently use the passive voice?',
        answer:
          'To keep focus on the finding, treatment, or patient rather than the person performing the action, creating an objective tone.\n\nRemember with an analogy: In a magic show, the spotlight shines on the floating card ("The card was lifted"), not on the stagehand pulling the string.'
      },
      {
        id: 'eng-c4-q3',
        category: 'Usage',
        question: 'Rewrite in passive voice: "Researchers identified four main causes."',
        answer:
          '"Four main causes were identified (by researchers)."\n\nRemember with an analogy: Flipping a photograph so the background object moves to the front of the frame.'
      }
    ],
    revision: {
      summaryPoints: [
        'Passive formula: form of "to be" + past participle (+ optional "by ...").',
        'Focuses on the receiver/result rather than the doer.',
        'In comprehension MCQs, check main idea, context clues, cause-effect markers, and passive verbs.'
      ]
    }
  }
};
