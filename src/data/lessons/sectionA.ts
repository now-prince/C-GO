import type { TopicLessonContent } from '../../types/syllabus';

export const SECTION_A_LESSONS: Record<string, TopicLessonContent> = {
  'eng-a1-word-list': {
    whatItMeans:
      'Section A tests your command of high-frequency English words from the "Vocabulary" chapter of The Written Word (Vandana R. Singh)—specifically their exact meanings, parts of speech, and correct use in sentences.',
    importantPoints: [
      'Always learn a word with its part of speech (noun, verb, adjective) so you place it correctly in a sentence.',
      'In the exam, vocabulary is tested through meanings + own sentences (like PYQs), synonyms/antonyms, and fill-in-the-blanks.',
      'Write short, natural sentences that clearly show the word’s meaning—avoid vague sentences like "He is candid."'
    ],
    vocabularyItems: [
      {
        word: 'aberration',
        partOfSpeech: 'noun',
        meaning: 'A departure from what is normal, right, or expected.',
        usage: 'Used for an unusual one-time event or lapse.',
        example: 'Her low score in the test was a temporary aberration.',
        commonMistake: 'Do not use it for a regular habit—it means a rare deviation.'
      },
      {
        word: 'abeyance',
        partOfSpeech: 'noun',
        meaning: 'Temporary suspension or postponement.',
        usage: 'Almost always used in the phrase "in abeyance".',
        example: 'The building project is held in abeyance until funds arrive.'
      },
      {
        word: 'abstruse',
        partOfSpeech: 'adj.',
        meaning: 'Difficult to understand; obscure.',
        usage: 'Describes complex theories, writing, or ideas.',
        example: 'The professor explained the abstruse philosophy in simple words.'
      },
      {
        word: 'accolade',
        partOfSpeech: 'noun',
        meaning: 'Praise, honour, or an award for achievement.',
        usage: 'Used for recognition or appreciation.',
        example: 'The young scientist won accolades for her solar-power model.'
      },
      {
        word: 'admonish',
        partOfSpeech: 'verb',
        meaning: 'To warn or scold gently but firmly.',
        usage: 'Followed by a person (admonish someone for something).',
        example: 'The teacher admonished the students for arriving late.'
      },
      {
        word: 'alacrity',
        partOfSpeech: 'noun',
        meaning: 'Cheerful eagerness and speed.',
        usage: 'Often used as "with alacrity".',
        example: 'She accepted the internship offer with alacrity.'
      },
      {
        word: 'altruistic',
        partOfSpeech: 'adj.',
        meaning: 'Unselfishly concerned for the welfare of others.',
        usage: 'Describes generous people or charitable acts.',
        example: 'Donating blood anonymously is a truly altruistic act.'
      },
      {
        word: 'ameliorate',
        partOfSpeech: 'verb',
        meaning: 'To make a bad situation better; improve.',
        usage: 'Used with problems, conditions, or suffering.',
        example: 'Clean drinking water helped ameliorate health in the village.',
        commonMistake: 'Do not use it for already-good things; you ameliorate a problem.'
      },
      {
        word: 'apathy',
        partOfSpeech: 'noun',
        meaning: 'Lack of interest, concern, or emotion.',
        usage: 'Often refers to public or student indifference.',
        example: 'Voter apathy led to a very low turnout in the election.'
      },
      {
        word: 'arable',
        partOfSpeech: 'adj.',
        meaning: 'Land suitable for ploughing and growing crops.',
        usage: 'Commonly paired with "land" or "soil".',
        example: 'The farmer cultivated arable land to grow wheat and rice.'
      },
      {
        word: 'bliss',
        partOfSpeech: 'noun',
        meaning: 'Perfect happiness or great joy.',
        usage: 'Uncountable noun.',
        example: 'Listening to classical music in peace is pure bliss.'
      },
      {
        word: 'candid',
        partOfSpeech: 'adj.',
        meaning: 'Frank, honest, and open.',
        usage: 'Describes honest opinions, remarks, or people.',
        example: 'The doctor gave a candid opinion about the patient’s recovery.'
      },
      {
        word: 'dearth',
        partOfSpeech: 'noun',
        meaning: 'Scarcity or shortage of something.',
        usage: 'Used as "a dearth of ...".',
        example: 'There is a dearth of qualified doctors in remote rural areas.'
      },
      {
        word: 'diligent',
        partOfSpeech: 'adj.',
        meaning: 'Hard-working, careful, and persistent.',
        usage: 'Describes a steady worker or student.',
        example: 'A diligent student revises notes every evening.'
      },
      {
        word: 'ephemeral',
        partOfSpeech: 'adj.',
        meaning: 'Lasting for a very short time; temporary.',
        usage: 'Describes fleeting trends, fame, or beauty.',
        example: 'Social media fame is often ephemeral.'
      },
      {
        word: 'expedite',
        partOfSpeech: 'verb',
        meaning: 'To speed up a process or make it happen sooner.',
        usage: 'Used with tasks, applications, or deliveries.',
        example: 'The manager worked to expedite the delivery of library books.'
      },
      {
        word: 'fastidious',
        partOfSpeech: 'adj.',
        meaning: 'Very attentive to detail; hard to please.',
        usage: 'Describes neat, perfectionist habits.',
        example: 'He is fastidious about keeping his desk spotless.'
      },
      {
        word: 'impromptu',
        partOfSpeech: 'adj.',
        meaning: 'Done without advance preparation; spontaneous.',
        usage: 'Commonly used with "speech", "meeting", or "plan".',
        example: 'She delivered an impressive impromptu speech on stage.'
      },
      {
        word: 'laconic',
        partOfSpeech: 'adj.',
        meaning: 'Using very few words; brief and to the point.',
        usage: 'Opposite of verbose.',
        example: 'His laconic reply of "Approved" ended the long debate.'
      },
      {
        word: 'resilient',
        partOfSpeech: 'adj.',
        meaning: 'Able to recover quickly from difficulties or setbacks.',
        usage: 'Describes people, economies, or materials.',
        example: 'Small businesses proved resilient after the flood.'
      },
      {
        word: 'taciturn',
        partOfSpeech: 'adj.',
        meaning: 'Quiet, reserved, and saying very little.',
        usage: 'Describes a person’s habitual nature.',
        example: 'Though taciturn at parties, he writes brilliant essays.'
      },
      {
        word: 'verbose',
        partOfSpeech: 'adj.',
        meaning: 'Using more words than necessary; wordy.',
        usage: 'Opposite of laconic or concise.',
        example: 'Cut the verbose introduction so the report stays crisp.'
      }
    ],
    questions: [
      {
        id: 'eng-a1-q1',
        category: 'Vocabulary',
        question: 'Give the meaning and use in a sentence: (a) Dearth, (b) Expedite, (c) Candid.',
        answer:
          '(a) Dearth (noun): Shortage or lack. Sentence: There is a dearth of clean water in summer.\n(b) Expedite (verb): To speed up. Sentence: Online forms expedite passport processing.\n(c) Candid (adj.): Frank and honest. Sentence: She gave candid feedback on my draft.\n\nRemember with an analogy: Think of a dry desert well (dearth of water), an express highway lane (expedite travel), and a clear glass window showing things as they really are (candid).'
      },
      {
        id: 'eng-a1-q2',
        category: 'Vocabulary',
        question: 'Distinguish between "laconic" and "verbose" with examples.',
        answer:
          'Laconic means brief and using very few words (e.g., "Her laconic answer was a simple yes."). Verbose means overly wordy (e.g., "His verbose email took three pages to say no.").\n\nRemember with an analogy: Laconic is sending a crisp two-word text message; verbose is recording a 10-minute voice note just to ask what time dinner starts.'
      },
      {
        id: 'eng-a1-q3',
        category: 'Vocabulary',
        question: 'Choose the correct word: "The new hospital rules will _____ (ameliorate / deteriorate) patient waiting times."',
        answer:
          'ameliorate — because the rules are improving a problem.\n\nRemember with an analogy: Adding extra checkout counters at a crowded supermarket ameliorates the long queue.'
      },
      {
        id: 'eng-a1-q4',
        category: 'Vocabulary',
        question: 'What does "in abeyance" mean? Use it in a sentence.',
        answer:
          'In abeyance means temporarily paused or postponed. Sentence: "The sports meet was kept in abeyance due to heavy rain."\n\nRemember with an analogy: Pressing the pause button on a movie—the film isn’t cancelled, just waiting to resume.'
      }
    ],
    revision: {
      summaryPoints: [
        'Learn word + part of speech + simple meaning + one clear sentence.',
        'Key pairs: laconic (brief) vs verbose (wordy); dearth (shortage) vs surfeit (excess); ephemeral (short-lived) vs immutable (unchanging).',
        'High-yield words from textbook & PYQs: arable, bliss, candid, dearth, expedite, abeyance, ameliorate, apathy.'
      ]
    }
  },

  'eng-a2-correct-usage': {
    whatItMeans:
      'Many everyday English phrases used in India sound natural locally but are grammatically incorrect or unnecessarily wordy. This topic (from The Written Word, pp. 37–38) trains you to replace common errors with clean standard English.',
    importantPoints: [
      'Remove redundant words (tautology): say "blue", NOT "blue in colour"; "return", NOT "return back"; "consensus", NOT "consensus of opinion"; "unique", NOT "most unique".',
      'Use exact prepositions: "accede to", "according to", "approve of", "ashamed of", "bored with", "capable of", "comply with", "depend on", "inferior to", "prior to", "responsible for", "similar to".',
      'Never introduce yourself as "Myself Rahul"—always say "My name is Rahul" or "I am Rahul".',
      '"Comprises" already means "consists of"—never write "comprises of".'
    ],
    usagePairs: [
      { useThis: 'accede to', avoidThis: 'accede on' },
      { useThis: 'according to', avoidThis: 'according' },
      { useThis: 'approve of', avoidThis: 'approve for' },
      { useThis: 'blue', avoidThis: 'blue in colour' },
      { useThis: 'bored with', avoidThis: 'bored of' },
      { useThis: 'capable of', avoidThis: 'capable to' },
      { useThis: 'comprises', avoidThis: 'comprises of' },
      { useThis: 'consensus', avoidThis: 'consensus of opinion' },
      { useThis: 'depend on', avoidThis: 'depend in / depend to' },
      { useThis: 'essential', avoidThis: 'important essential' },
      { useThis: 'experience', avoidThis: 'past experience' },
      { useThis: 'facts', avoidThis: 'true facts' },
      { useThis: 'inferior to', avoidThis: 'inferior with / than' },
      { useThis: 'innovations', avoidThis: 'new innovations' },
      { useThis: 'My name is Sunil / I am Sunil', avoidThis: 'Myself Sunil' },
      { useThis: 'prior to', avoidThis: 'prior' },
      { useThis: 'refer', avoidThis: 'refer back' },
      { useThis: 'return', avoidThis: 'return back' },
      { useThis: 'similar to', avoidThis: 'similar as' },
      { useThis: 'surrounded', avoidThis: 'surrounded on all sides' },
      { useThis: 'unique', avoidThis: 'most unique' },
      { useThis: 'whether', avoidThis: 'whether or not' }
    ],
    examples: [
      {
        title: 'Error Identification & Correction (Exam Pattern)',
        prompt: 'Correct the errors in the following sentences:',
        content: `1. Incorrect: The committee comprises of five members.
   Correct:   The committee comprises five members.

2. Incorrect: Myself Priya, and I am having two books.
   Correct:   My name is Priya, and I have two books.

3. Incorrect: Please return back the library book prior Friday.
   Correct:   Please return the library book prior to Friday.

4. Incorrect: This phone is inferior than that model.
   Correct:   This phone is inferior to that model.`,
        note: 'Watch for wrong prepositions (to/of/with) and repeated words (return back, past experience).'
      }
    ],
    questions: [
      {
        id: 'eng-a2-q1',
        category: 'Usage',
        question: 'Correct the sentence: "The syllabus comprises of four sections and new innovations."',
        answer:
          '"The syllabus comprises four sections and innovations." ("Comprises" never takes "of", and innovations are already new.)\n\nRemember with an analogy: Saying "comprises of" or "new innovations" is like saying "free gift" or "ATM machine"—you’re repeating a word already built inside.'
      },
      {
        id: 'eng-a2-q2',
        category: 'Usage',
        question: 'Correct: "Myself Arjun, and I am bored of this movie."',
        answer:
          '"My name is Arjun (or I am Arjun), and I am bored with this movie."\n\nRemember with an analogy: You never introduce a friend by pointing and saying "Himself Ravi"—you say "This is Ravi." Same rule for yourself.'
      },
      {
        id: 'eng-a2-q3',
        category: 'Usage',
        question: 'Choose the right preposition: (a) "She is capable _____ (to / of) leading the team." (b) "Results depend _____ (on / in) hard work."',
        answer:
          '(a) capable of; (b) depend on.\n\nRemember with an analogy: Prepositions are like matching plugs and sockets—each verb or adjective only fits its exact partner socket.'
      },
      {
        id: 'eng-a2-q4',
        category: 'Usage',
        question: 'Why is "most unique" incorrect?',
        answer:
          '"Unique" means one of a kind—it is already absolute and cannot be compared with "more" or "most".\n\nRemember with an analogy: A glass cannot be "most full" or "more empty"—either it is one-of-a-kind or it isn’t.'
      }
    ],
    revision: {
      summaryPoints: [
        'Drop extra words: blue (not blue in colour), return (not return back), consensus (not consensus of opinion), facts (not true facts).',
        'Preposition checklist: accede to, approve of, bored with, capable of, depend on, inferior to, prior to, responsible for, similar to.',
        'Use "My name is X" / "I am X" instead of "Myself X"; use "comprises" without "of".'
      ]
    }
  }
};
