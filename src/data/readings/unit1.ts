import type { AcademicReading } from '../../types/syllabus';

export const UNIT_1_READINGS: AcademicReading[] = [
  {
    id: 'u1-r1',
    unitId: 'unit-1',
    orderInUnit: 1,
    globalOrder: 1,
    label: 'Unit 1 · Reading 1',
    title: 'Heart Disease and Changing Attitudes',
    isFullOriginalText: false,
    sourceNote:
      'Includes verbatim excerpts from your supplied Unit 1 study guide and a paragraph-by-paragraph study overview (the full copyrighted textbook article is in your local resources/ PDF).',
    paragraphs: [
      'Paragraph 1 (Verbatim Excerpt from Study Guide): "In the last decades of the twentieth century, medical researchers showed that heart disease is associated with certain factors in our daily lives: stress, smoking, poor nutrition, and lack of exercise. For example, the incidence of heart disease has been falling in many developed nations for some years now. Doctors and other health experts began to emphasize the fact that we can reduce the risk of heart disease by paying attention to these factors. This new awareness is changing public attitudes about health."',
      'Paragraph 2 (Verbatim Excerpt from Study Guide): "In the past, people tended to think that it was sufficient to have access to doctors on whose expertise they could rely. Now people understand that merely receiving the best treatment for illness or injury is not enough."',
      'Paragraph 3 (Study Overview): People are actively changing their daily behaviour—quitting smoking, choosing low-fat diets, and doing regular exercise—because they now realise personal habits strongly affect heart health.',
      'Paragraph 4 (Study Overview): Evidence confirms this shift works: "Since the 1950s, the number of deaths from heart disease per 100,000 has fallen." Both awareness and lifestyle changes have produced measurable health benefits.'
    ],
    textbookQuestions: [
      {
        question: 'Main Idea Check: Identify the sentence that best expresses the main idea of the article.',
        options: [
          'a. Improved diagnosis and treatment have reduced the risk of heart disease.',
          'b. In the past, people relied only on doctors for their health.',
          'c. As a result of information about the causes of heart disease, people are changing the way they think about health care and are leading healthier lives.',
          'd. Doctors now emphasize regular exercise and good nutrition.'
        ],
        answer:
          'Option c — It captures the full progression of the article: awareness of causes -> attitude shift -> healthier lifestyle -> falling death rates.'
      },
      {
        question: 'A Closer Look 1: What factor does the writer NOT associate with heart disease?',
        options: ['a. Stress', 'b. Smoking', 'c. Poverty', 'd. Lack of exercise'],
        answer:
          'c. Poverty — Paragraph 1 lists stress, smoking, poor nutrition, and lack of exercise; poverty is never mentioned.'
      },
      {
        question: 'A Closer Look 2: The article suggests that doctors in the past did not always inform patients about exercise and good nutrition. True or False?',
        answer:
          'True — Paragraph 2 explains that in the past people thought relying on doctors for treatment alone was sufficient, before prevention and lifestyle awareness grew.'
      },
      {
        question: 'A Closer Look 3: What happens to your risk of heart disease if you do not smoke, exercise regularly, and reduce fat in your food?',
        options: [
          'a. The risk stays the same',
          'b. The risk decreases',
          'c. The risk increases',
          'd. It depends on age only'
        ],
        answer:
          'b. The risk decreases — Paragraph 1 states that paying attention to these lifestyle factors reduces the risk of heart disease.'
      },
      {
        question: 'A Closer Look 4: What change in attitude does the writer describe?',
        options: [
          'a. People no longer visit doctors.',
          'b. Many people are realizing they should take better care of their health.',
          'c. People believe heart disease cannot be prevented.',
          'd. People rely more on surgery than before.'
        ],
        answer:
          'b. Many people are realizing they should take better care of their health (shifting from passive reliance on doctors to personal responsibility).'
      },
      {
        question: 'A Closer Look 5: It is still too early to see results from the attitude change. True or False?',
        answer:
          'False — Paragraph 4 shows concrete results: deaths from heart disease per 100,000 have fallen since the 1950s.'
      }
    ],
    additionalQuestions: [
      {
        question: 'In Paragraph 1, what does the continuing-idea phrase "This new awareness" refer to?',
        answer:
          'It refers to the realisation that heart disease is linked to lifestyle factors (stress, smoking, poor nutrition, lack of exercise) and that people can reduce their risk.'
      },
      {
        question: 'What does the word "merely" mean in "merely receiving the best treatment... is not enough"?',
        answer: 'It means "only" or "simply".'
      }
    ],
    summary:
      'Medical research showed that everyday habits—stress, smoking, poor diet, and inactivity—drive heart disease. Instead of relying solely on doctors to treat illness, people have shifted toward prevention and healthier lifestyles, causing heart-disease death rates to fall since the 1950s.'
  },
  {
    id: 'u1-r2',
    unitId: 'unit-1',
    orderInUnit: 2,
    globalOrder: 2,
    label: 'Unit 1 · Reading 2',
    title: 'Cardiovascular Disease: A Good News - Bad News Story',
    isFullOriginalText: false,
    sourceNote:
      'Includes verbatim excerpts from your supplied Unit 1 study guide (book p. 38) and a paragraph-by-paragraph study overview.',
    paragraphs: [
      'Paragraph 1 (Good News — Verbatim Excerpt): "Deaths from cardiovascular disease (CVD), which includes heart disease, high blood pressure, and strokes, first began to decrease in the 1960s in many developed nations and have continued to do so since then. In the United States, the death rate from heart disease fell by over 35 percent between 1980 and 1997. This is certainly encouraging news."',
      'Paragraphs 2–3 (Good News — Study Overview): Two main factors explain this decline in wealthier countries: (1) well-informed people are willing to adopt healthier lifestyles, and (2) advances in medical technology enable early diagnosis, effective drugs (for blood pressure/cholesterol), and surgery performed by experienced surgeons.',
      'Paragraph 4 (Bad News 1 — Study Overview): Despite falling death rates, CVD remains the number-one cause of death in most Western countries (responsible for over 30 percent of deaths).',
      'Paragraph 5 (Bad News 2 — Verbatim Excerpt): "Here, rapid social change is introducing the risk factors that we usually associate with CVD - a decrease in physical activity, an increase in smoking, and a change to a less healthy diet. In 2001, the World Health Organization predicted that CVD would be the leading cause of death in the developing world within ten years. Clearly, CVD is a health risk that needs urgent attention worldwide."'
    ],
    textbookQuestions: [
      {
        question: 'Main Idea Check: Identify the sentence that best expresses the main idea of the article.',
        options: [
          'a. CVD is still the number-one killer in Western countries.',
          'b. In spite of progress in fighting it, cardiovascular disease is still a major problem in the developed world and is becoming one in the developing world.',
          'c. Developed countries have reduced CVD through surgery.',
          'd. CVD is no longer a serious health problem.'
        ],
        answer:
          'Option b — It balances the "good news" (falling death rates in developed countries) with the "bad news" (still #1 killer there, and rising rapidly in developing nations).'
      },
      {
        question: 'A Closer Look 1: Cardiovascular disease and heart disease are the same. True or False?',
        answer:
          'False — CVD is the broader umbrella term that includes heart disease, high blood pressure, and strokes.'
      },
      {
        question: 'A Closer Look 2: According to the article, what could explain the fall in the CVD death rate in wealthier countries?',
        options: [
          'a. Better drugs, earlier diagnosis, high-tech equipment, and expert surgeons',
          'b. The public’s readiness to make changes in lifestyle',
          'c. A public that understands more about the causes of CVD',
          'd. All of the above'
        ],
        answer: 'd. All of the above — Paragraph 2 cites both medical advances and public awareness/lifestyle changes.'
      },
      {
        question: 'A Closer Look 3: Where should we place the greatest emphasis in a global strategy to reduce CVD?',
        options: [
          'a. On preventing CVD',
          'b. On building more heart-surgery hospitals',
          'c. On importing expensive drugs',
          'd. All of the above'
        ],
        answer:
          'a. On preventing CVD — Developing countries cannot afford expensive surgery and equipment, so prevention through lifestyle and education is the only realistic worldwide strategy.'
      },
      {
        question: 'A Closer Look 4: Why can heart surgery not be the main response to CVD in developing countries?',
        options: [
          'a. Not enough trained specialists',
          'b. Cannot afford large treatment programs',
          'c. Necessary high-tech equipment is unavailable',
          'd. All of the above'
        ],
        answer: 'd. All of the above — Lack of trained surgeons, funding, and high-tech equipment makes surgery impractical as the primary response.'
      },
      {
        question: 'A Closer Look 5: Fighting CVD through community and government programs will be easy. True or False?',
        answer:
          'False — Rapid social changes (less exercise, more smoking, worse diet) and limited resources make it an urgent, difficult challenge.'
      }
    ],
    additionalQuestions: [
      {
        question: 'What does "This" refer to in Paragraph 1: "This is certainly encouraging news"?',
        answer: 'The over 35 percent drop in the U.S. heart-disease death rate between 1980 and 1997.'
      },
      {
        question: 'Why is the article titled "A Good News - Bad News Story"?',
        answer:
          'Good news: CVD deaths fell in developed nations due to lifestyle and medical advances. Bad news: CVD is still the top killer in the West and is becoming a leading threat in developing nations.'
      }
    ],
    summary:
      'While better medicine and healthier habits have cut cardiovascular disease deaths in wealthier nations, CVD remains their leading killer and is spreading fast in developing countries due to urbanisation, smoking, and poor diet—making prevention the top global priority.'
  },
  {
    id: 'u1-r3',
    unitId: 'unit-1',
    orderInUnit: 3,
    globalOrder: 3,
    label: 'Unit 1 · Reading 3',
    title: 'Medicine and Genetic Research: Promise and Problems',
    isFullOriginalText: false,
    sourceNote:
      'Includes verbatim excerpts from your supplied Unit 1 study guide (book p. 40) and a paragraph-by-paragraph study overview.',
    paragraphs: [
      'Paragraph 1 (Verbatim Excerpt): "In the last decade of the twentieth century, the field of genetic medicine made remarkable progress. Researchers identified genes that cause serious diseases and birth defects. They developed tests to detect these genes and even tried to treat people by inserting healthy genes into their bodies."',
      'Paragraphs 2–3 (Study Overview): Early genetic tests (for conditions like Huntington’s disease) helped people carrying defective genes make informed decisions about having children. Funding grew rapidly, and early gene-therapy trials successfully treated a few babies with a rare immune deficiency.',
      'Paragraphs 4–5 (Study Overview): However, some researchers overstated progress and understated risks. Clinical trials were sometimes started before sufficient evidence or risk assessment was complete; success rates were disappointing, and an 18-year-old volunteer (Jesse Gelsinger) died from a severe immune reaction.',
      'Paragraphs 6–7 (Study Overview): Critics noted that biotech companies, seeking quick profits for investors, pressured researchers—who needed continued funding—to rush into early trials without adequate safety focus. Researchers later accepted the criticism, returned to caution, and warned that widespread gene therapies for cancer, diabetes, or heart disease remain years or decades away.'
    ],
    textbookQuestions: [
      {
        question: 'Main Idea Check: Identify the sentence that best expresses the main idea of the article.',
        options: [
          'a. Genetic researchers made progress toward treating or eliminating a small number of fatal diseases, but they also made some serious mistakes.',
          'b. Doctors can now identify people whose children will have genetic abnormalities.',
          'c. Medicine has benefited greatly from genetic research since the 1980s.',
          'd. Funding for genetic research increased enormously in the 1990s.'
        ],
        answer:
          'Option a — It captures both the real progress (genetic tests, early successes) and the serious mistakes (rushed trials, inadequate safety checks, patient death).'
      },
      {
        question: 'A Closer Look 1: What are the names of some diseases with a genetic component mentioned in the article?',
        answer:
          'Huntington’s disease, cystic fibrosis, cancer, diabetes, heart disease, and a rare immune deficiency.'
      },
      {
        question: 'A Closer Look 2: How did early genetic tests offer the chance to fight some genetic diseases?',
        options: [
          'a. They helped people make informed decisions about having children.',
          'b. They used new technology to cure the diseases.',
          'c. They enabled doctors to perform surgery on affected children.',
          'd. They eliminated incurable genetic diseases.'
        ],
        answer:
          'a. They helped people make informed decisions about having children (Paragraph 2).'
      },
      {
        question: 'A Closer Look 3: During the 1990s, people in gene therapy research always spoke realistically about progress and obstacles. True or False?',
        answer:
          'False — Paragraph 4 notes some researchers overstated progress and understated major remaining problems.'
      },
      {
        question: 'A Closer Look 4: Complete the Paragraph 5 cause-and-effect chain (A: Not many trials succeeded; B: Researchers started trials before adequately assessing risks; C: A participant died).',
        answer: 'B -> A -> C (Poor risk assessment led to disappointing trial results and a participant’s death).'
      },
      {
        question: 'A Closer Look 5: Complete the Paragraph 6 cause-and-effect chain (A: Researchers needed funding; B: Biotech companies wanted quick profits; C: Researchers ignored safety; D: Companies pressured researchers for early trials).',
        answer: 'B -> D -> A -> C (Profit pressure -> Pressure on researchers -> Funding dependency -> Safety neglected).'
      },
      {
        question: 'A Closer Look 6: What does the article suggest about gene therapy at the end of the twentieth century?',
        options: [
          'a. Treatments were already widely available.',
          'b. It was successful enough that we could look forward to some genetic treatments in the future.',
          'c. Researchers lost belief in gene therapy.',
          'd. Funding was insufficient.'
        ],
        answer:
          'b. Researchers still believed in its potential, though practical treatments remained years or decades away.'
      }
    ],
    additionalQuestions: [
      {
        question: 'In Paragraph 4, what does "overstated" mean?',
        answer: 'Described something as greater or more successful than it actually was (exaggerated).'
      },
      {
        question: 'What lesson did genetic researchers learn by the end of the article?',
        answer:
          'That scientific caution and thorough safety assessment must come before commercial pressure for quick clinical trials.'
      }
    ],
    summary:
      'Genetic medicine achieved early breakthroughs in disease testing and rare-condition therapy, but commercial profit pressure led researchers to rush trials without proper safety checks. After tragic setbacks, the field returned to caution while keeping long-term hope.'
  },
  {
    id: 'u1-r4',
    unitId: 'unit-1',
    orderInUnit: 4,
    globalOrder: 4,
    label: 'Unit 1 · Reading 4',
    title: 'AIDS — Not Someone Else’s Problem',
    isFullOriginalText: false,
    sourceNote:
      'Study overview and solved exercises prepared from your supplied Unit 1 study guide and Making Connections textbook (pp. 29–36).',
    paragraphs: [
      'Paragraphs 1–6 (Study Overview): In 1982, researchers named an unknown fatal illness AIDS (appearing in the late 1970s). Early U.S. government and medical response was slow because experts were not expecting a new infectious disease, the CDC faced problems, and politicians were reluctant to discuss AIDS openly. Researchers soon explained HIV transmission (sexual contact, sharing drug needles, mother-to-child before birth—NOT casual household contact). Despite funding and treatment progress, HIV/AIDS spread rapidly into a global crisis.',
      'Paragraphs 7–12 (Study Overview): By 2001, experts saw no quick vaccine or cure because HIV mutates rapidly and attacks the immune system itself. Developing effective prevention programs faces three major obstacles: (1) very high program costs, (2) social/cultural reluctance to speak openly about sexual behaviour, and (3) the false belief among many people that they are not at risk.'
    ],
    textbookQuestions: [
      {
        question: 'Main Idea Check (Paragraphs 1–6): Match the core ideas of Paragraphs 1–6.',
        answer:
          'Para 1: Unknown illness named AIDS in 1982 (B). Para 2: Three reasons for slow U.S. reaction (C). Para 3: Basic info on cause, transmission, and diagnosis (A). Para 4: Rapid spread then slowing in U.S. (E). Para 5: Enormous global problem by end of 20th century (F). Para 6: High funding and some progress in treatment/prevention (D).'
      },
      {
        question: 'Main Idea Check (Paragraphs 7–12): Match the core ideas of Paragraphs 7–12.',
        answer:
          'Para 7: No vaccine/cure expected soon (J). Para 8: Prevention seems easy in theory (L). Para 9: High cost obstacle (H). Para 10: Reluctance to discuss sexual behaviour (G). Para 11: False belief of not being at risk (K). Para 12: Difficulty of changing attitudes and behaviour (I).'
      },
      {
        question: 'A Closer Look 1: Complete the Paragraph 2 cause-and-effect diagram (A: Government reluctant to talk openly; B: Problems at CDC; C: Early U.S. response slow; D: Experts not expecting new infectious disease).',
        answer: 'D + B + A -> C (Unexpected disease, CDC issues, and political reluctance together caused a slow early response).'
      },
      {
        question: 'A Closer Look 2: Politics helped determine the early U.S. response to AIDS. True or False?',
        answer: 'True — Government reluctance to speak openly delayed early action.'
      },
      {
        question: 'A Closer Look 3: Identify how a person could NOT become infected with HIV:',
        options: [
          'a. Sexual contact with an infected person',
          'b. Before birth, from mother',
          'c. Sharing a drug needle',
          'd. Living in the same house as an infected person'
        ],
        answer: 'd. Living in the same house — casual household contact does not transmit HIV.'
      },
      {
        question: 'A Closer Look 4: Heterosexual sex carries no risk of AIDS. True or False?',
        answer: 'False — HIV can be transmitted through both homosexual and heterosexual contact.'
      },
      {
        question: 'A Closer Look 5: Why is an AIDS vaccine so difficult to develop (Paragraph 7)?',
        answer:
          'HIV mutates (changes) very fast -> HIV attacks the immune system itself -> Developing a vaccine is extremely difficult -> Experts do not expect an answer soon.'
      }
    ],
    additionalQuestions: [
      {
        question: 'Why does the title say "Not Someone Else’s Problem"?',
        answer:
          'Because HIV/AIDS is a global threat that affects all groups; believing "I am not at risk" is one of the biggest obstacles to prevention.'
      },
      {
        question: 'List the three barriers to effective AIDS prevention programs.',
        answer:
          'High financial cost, social reluctance to discuss sexual behaviour openly, and public overconfidence (believing they are not at risk).'
      }
    ],
    summary:
      'AIDS emerged in the late 1970s and spread globally after a slow early response. Because HIV mutates rapidly and destroys the immune system, a vaccine remains elusive—making education and prevention essential despite high costs and social taboos.'
  },
  {
    id: 'u1-main',
    unitId: 'unit-1',
    orderInUnit: 5,
    globalOrder: 5,
    label: 'Unit 1 · Main Reading',
    title: 'Better Health for Everyone: Health Care in Two Worlds',
    isFullOriginalText: false,
    sourceNote:
      'Study overview and solved exercises prepared from Making Connections Unit 1 Main Reading (pp. 41–53).',
    paragraphs: [
      'Section I — One Earth, Two Worlds of Health (Paras. 1–2): Wealthier nations demand the highest standard of care regardless of cost, whereas poorer nations lose millions of children annually to treatable infections, diarrhoea, and diseases caused largely (80%) by contaminated water and poor sanitation.',
      'Section II — Health Care Costs and Access in Wealthier Countries (Paras. 3–8): Rising health care costs—driven by longer life expectancy, expensive new technology/drugs, public demand for the best care, and focus on crisis care—have forced public systems (e.g., Britain) and employer insurance (e.g., U.S.) to cut benefits, reducing access for patients.',
      'Section III — Costs and Priorities in Poorer Nations (Paras. 9–17): Developing nations often copy the Western focus on expensive crisis care and hospitals (spending ~80% of health funds on doctors/hospitals), even though primary health care (clean water, sanitation, vaccines) is far cheaper and saves millions of lives (e.g., Cuba and WHO polio campaigns).',
      'Section IV — Solutions & Shared Future (Paras. 18+): Both rich and poor worlds must balance treatment with prevention and primary health care so quality health care becomes sustainable and accessible.'
    ],
    textbookQuestions: [
      {
        question: 'Section I Main Idea Check: What is the central contrast in Paragraphs 1–2?',
        answer:
          'Paragraph 1 contrasts the high-cost demands of wealthy nations with urgent basic-disease needs in poorer nations; Paragraph 2 introduces that the article will examine both similarities and differences between the two worlds.'
      },
      {
        question: 'Section II A Closer Look 3: Why does the writer use the examples of Britain and the United States in Paragraphs 4–5?',
        options: [
          'a. To show the British system is worse than the U.S. system',
          'b. To show medical advances',
          'c. To show that rising costs ultimately cause health care to become less accessible to patients',
          'd. To show public insurance is better than private insurance'
        ],
        answer:
          'c. Both publicly funded (Britain) and employer-insured (U.S.) systems reduce patient access when costs rise too high.'
      },
      {
        question: 'Section II A Closer Look 4: What causes health care costs to keep rising in industrial countries?',
        answer:
          'Longer life expectancy (more older patients), expensive new research/drugs/technology, public demand for the best care, and emphasis on crisis care (treating disease after it becomes serious).'
      },
      {
        question: 'Section III Main Idea Check: Why is crisis care an unrealistic main strategy for developing countries?',
        answer:
          'Crisis care consumes massive funds (hospitals/doctors) while failing to stop preventable illnesses caused by unsafe water, poor sanitation, and lack of basic childhood vaccines. Primary health care is far more effective.'
      }
    ],
    additionalQuestions: [
      {
        question: 'What is the difference between "crisis care" and "primary health care"?',
        answer:
          'Crisis care treats serious diseases after they occur using expensive hospitals and surgery. Primary health care focuses on low-cost prevention, clean water, sanitation, and vaccines.'
      },
      {
        question: 'What common mistake do developing countries share with wealthy nations according to the article?',
        answer:
          'Both spend the majority of their health budgets on treatment/hospitals rather than prevention.'
      }
    ],
    summary:
      'Wealthy nations struggle with rising health-care costs that limit access, while poorer nations struggle with preventable infectious diseases. In both worlds, shifting priority from expensive crisis treatment toward prevention and primary health care is the key to better health for everyone.'
  }
];

