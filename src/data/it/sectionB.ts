import type { ITTopic } from '../../types/syllabus';

export const IT_SECTION_B_TOPICS: ITTopic[] = [
  {
    id: 'basic-computer-organization',
    sectionId: 'section-b',
    order: 6,
    orderInSection: 1,
    title: 'Basic Computer Organization and Architecture',
    contentStatus: 'populated',
    definition:
      'Computer Organization describes how hardware components (CPU, memory, I/O units, and buses) are physically connected and work together, while Computer Architecture defines the logical design and instruction set visible to a programmer.',
    explanation:
      'Almost all modern computers follow the Von Neumann Architecture, which organizes a computer into five functional units connected by system buses so both data and instructions reside in a shared memory.',
    internalSubtopics: [
      {
        title: 'Five Functional Units of a Computer',
        explanation: 'Every computer performs input, storage, processing, control, and output through five units:',
        points: [
          'Input Unit: Converts human-readable data and commands into binary signals (keyboard, mouse, scanner).',
          'Memory Unit: Stores active programs, input data, intermediate results, and final output.',
          'Arithmetic Logic Unit (ALU): Performs arithmetic (+, -, ×, ÷) and logical (<, >, =, AND, OR) operations.',
          'Control Unit (CU): Directs and coordinates all hardware units by sending timing and control signals.',
          'Output Unit: Converts processed binary results back into human-readable form (monitor, printer).',
        ],
      },
      {
        title: 'System Bus Architecture',
        explanation: 'A bus is a set of parallel electrical wires that carry signals between the CPU, memory, and I/O devices:',
        points: [
          'Data Bus (Bidirectional): Transfers actual data between CPU, RAM, and I/O.',
          'Address Bus (Unidirectional): Carries memory/I/O addresses from the CPU to locate data.',
          'Control Bus (Bidirectional): Carries control signals such as Read, Write, Clock, and Interrupts.',
        ],
      },
    ],
    diagramIds: ['von-neumann-architecture'],
    analogy:
      'Computer organization is like a kitchen: groceries enter (Input), sit on the counter (Memory), get cooked by the chef (ALU) under a recipe manager (Control Unit), and are served on plates (Output).',
    examQuestions: [
      {
        question: 'Draw and explain the five functional units of a basic computer.',
        answer:
          'The five units are Input Unit (reads data), Memory Unit (stores data and instructions), ALU (performs math/logic), Control Unit (coordinates all operations), and Output Unit (presents results). Together, ALU and CU form the CPU.',
      },
      {
        question: 'What are the three types of system buses?',
        answer:
          'Data Bus (carries data both ways), Address Bus (carries memory addresses from CPU one way), and Control Bus (carries Read/Write/Clock signals).',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 1 (1.6 The Computer System, book pp. 18–20) & Ch. 2 (2.1–2.6, book pp. 26–38 / PDF pp. 45–57)',
        'Peter Norton Ch. 1 (Lesson 1B: Looking Inside the Computer System, book pp. 24–47)',
      ],
      internalSubtopics: [
        'Von Neumann Block Diagram (Input Unit, Memory Unit, ALU, Control Unit, Output Unit)',
        'System Bus Architecture (Data Bus, Address Bus, Control Bus)',
        'Computer Organization vs Computer Architecture',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Von Neumann computer block diagram and System Bus diagram in Balagurusamy Ch. 2.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'input-output-devices',
    sectionId: 'section-b',
    order: 7,
    orderInSection: 2,
    title: 'Input and Output Devices',
    contentStatus: 'populated',
    definition:
      'Input devices feed raw data and user commands into a computer in binary form, whereas output devices convert processed binary results into human-understandable soft-copy (screen/audio) or hard-copy (paper) formats.',
    internalSubtopics: [
      {
        title: 'Common Input Devices',
        explanation: 'Input devices capture text, pointer movements, images, codes, and audio:',
        points: [
          'Keyboard: Standard text/command entry using alphanumeric, function (F1–F12), and control keys.',
          'Pointing Devices: Mouse, Trackball, Touchpad, Light Pen, and Joystick.',
          'Optical Recognition & Scanners: Flatbed Scanner, Barcode Reader, OMR (exam answer sheets), OCR (printed text), and MICR (bank cheque magnetic ink).',
          'Audio/Video Input: Microphone (voice recognition) and Webcam / Digital Camera.',
        ],
      },
      {
        title: 'Common Output Devices',
        explanation: 'Output devices present results visually, audibly, or on paper:',
        points: [
          'Monitors (Soft Copy): CRT (bulky glass tube), LCD (liquid crystal), LED/OLED (bright, thin, energy-efficient).',
          'Impact Printers (Hard Copy): Dot-Matrix and Daisy-Wheel strike an inked ribbon; noisy, but print carbon copies.',
          'Non-Impact Printers (Hard Copy): Inkjet (sprays ink droplets) and Laser (fuses toner with heat); fast, quiet, high DPI.',
          'Plotters, Speakers & Projectors: Plotters draw large architectural blueprints; speakers output audio; projectors display on large screens.',
        ],
      },
    ],
    analogy:
      'Input devices are like your eyes and ears taking information into your brain, while output devices are like your voice and handwriting sharing answers back out.',
    examQuestions: [
      {
        question: 'Differentiate between OMR, OCR, and MICR.',
        answer:
          'OMR (Optical Mark Recognition) reads pencil/pen marks on exam bubbles; OCR (Optical Character Recognition) converts scanned printed text into editable text; MICR (Magnetic Ink Character Recognition) reads special magnetic-ink numbers on bank cheques.',
      },
      {
        question: 'Distinguish between Soft Copy and Hard Copy output.',
        answer:
          'Soft copy is temporary electronic output displayed on a monitor or played on speakers, whereas hard copy is permanent physical output printed on paper by a printer or plotter.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 4 (Input Devices, book pp. 63–76) & Ch. 5 (Output Devices, book pp. 81–90)',
        'Peter Norton Ch. 2 (Lessons 2A–2B) & Ch. 3 (Lessons 3A–3B)',
      ],
      internalSubtopics: [
        'Input Devices (Keyboard, Mouse, Trackball, Touchpad, Joystick, Scanner, OCR/OMR/MICR, Barcode Reader, Webcam, Mic)',
        'Output Devices (Monitors: CRT/LCD/LED, Printers: Impact vs Non-Impact, Plotters, Speakers, Projectors)',
        'Soft-Copy vs Hard-Copy Output',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'I/O device classification table and Impact vs Non-Impact comparison.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'cpu',
    sectionId: 'section-b',
    order: 8,
    orderInSection: 3,
    title: 'CPU (Central Processing Unit)',
    contentStatus: 'populated',
    definition:
      'The Central Processing Unit (CPU), often called the "brain of the computer," is the integrated processor chip that fetches program instructions from memory, decodes them, and executes calculations and control operations.',
    internalSubtopics: [
      {
        title: 'Internal Components of the CPU',
        explanation: 'A CPU consists of three tightly integrated internal subsystems:',
        points: [
          'Arithmetic Logic Unit (ALU): Performs all arithmetic (+, -, ×, ÷) and logical comparisons (AND, OR, NOT, =, <, >).',
          'Control Unit (CU): Fetches instructions, decodes opcodes, and sends timing/control signals to ALU, RAM, and I/O.',
          'Registers: Ultra-fast temporary storage inside the CPU—Program Counter (PC: next instruction address), Instruction Register (IR: current instruction), MAR (Memory Address Register), MDR/MBR (Memory Data Register), and Accumulator (holds ALU results).',
        ],
      },
      {
        title: 'Machine (Instruction) Cycle',
        explanation: 'Every single instruction runs through four repeating steps controlled by the system clock (measured in GHz):',
        points: [
          '1. Fetch: CU reads the next instruction from RAM using the address in the Program Counter.',
          '2. Decode: CU translates the binary opcode into control signals for the ALU.',
          '3. Execute: ALU performs the requested calculation or data movement.',
          '4. Store (Write-back): The result is written back to a register or memory.',
        ],
      },
    ],
    diagramIds: ['cpu-machine-cycle'],
    analogy:
      'The CPU is like a head chef reading a recipe step by step (Fetch), understanding what it means (Decode), chopping or cooking (Execute), and placing the dish on the counter (Store).',
    examQuestions: [
      {
        question: 'Explain the roles of Program Counter (PC), Instruction Register (IR), and Accumulator.',
        answer:
          'PC holds the memory address of the next instruction to fetch; IR holds the instruction currently being decoded/executed; Accumulator stores intermediate and final ALU results.',
      },
      {
        question: 'What are the four steps of the CPU machine cycle?',
        answer: 'Fetch, Decode, Execute, and Store.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 2 (2.2 CPU, 2.3 Internal Communications, 2.4 Machine Cycle, 2.6 Instruction Set, book pp. 27–38)',
        'Peter Norton Ch. 4 (Lesson 4A: The CPU, ALU, Machine Cycles)',
      ],
      internalSubtopics: [
        'Components of CPU (ALU, Control Unit, Registers)',
        'Important CPU Registers (PC, IR, MAR, MBR/MDR, Accumulator)',
        'Instruction / Machine Cycle (Fetch, Decode, Execute, Store)',
        'Clock Speed, Cores & Instruction Set (RISC vs CISC)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'CPU internal block diagram and Fetch–Decode–Execute cycle diagram in Balagurusamy Ch. 2.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'memory-organization-storage',
    sectionId: 'section-b',
    order: 9,
    orderInSection: 4,
    title: 'Memory Organization and Storage Units',
    contentStatus: 'populated',
    definition:
      'Memory organization arranges computer storage in a speed-versus-capacity hierarchy—from ultra-fast, tiny CPU registers and cache down to large, permanent secondary storage drives.',
    internalSubtopics: [
      {
        title: 'Primary Memory (RAM & ROM) & Cache',
        explanation: 'Directly accessed by the CPU during program execution:',
        points: [
          'Cache Memory (L1/L2/L3): High-speed SRAM sitting between CPU and RAM to store frequently used instructions.',
          'RAM (Random Access Memory): Volatile read/write workspace—SRAM (fast, flip-flops, cache) and DRAM (dense, capacitors, main memory needing refresh).',
          'ROM (Read-Only Memory): Non-volatile memory storing permanent boot firmware (Masked ROM, PROM, EPROM, EEPROM/Flash).',
        ],
      },
      {
        title: 'Secondary Storage Devices',
        explanation: 'Non-volatile, high-capacity storage for files and software:',
        points: [
          'Magnetic Storage: Hard Disk Drives (HDD) store bits on spinning magnetic platters divided into tracks and sectors.',
          'Optical Storage: CD (700 MB), DVD (4.7 GB), Blu-ray (25+ GB) read pits and lands with a laser.',
          'Solid-State Storage: SSDs, USB pen drives, and SD cards use Flash memory with no moving parts—much faster and shock-resistant.',
        ],
      },
    ],
    diagramIds: ['memory-hierarchy'],
    tables: [
      {
        caption: 'Memory Storage Units',
        headers: ['Unit', 'Equivalent Value'],
        rows: [
          ['1 Bit', 'Single binary digit (0 or 1)'],
          ['1 Nibble', '4 Bits'],
          ['1 Byte (B)', '8 Bits (stores 1 ASCII character)'],
          ['1 Kilobyte (KB)', '1,024 Bytes (2¹⁰ Bytes)'],
          ['1 Megabyte (MB)', '1,024 KB (2²⁰ Bytes)'],
          ['1 Gigabyte (GB)', '1,024 MB (2³⁰ Bytes)'],
          ['1 Terabyte (TB)', '1,024 GB (2⁴⁰ Bytes)'],
        ],
      },
    ],
    analogy:
      'Memory hierarchy is like your study space: your hand holds the pen (Registers), your desk holds today’s open book (RAM), and your bookshelf holds all your other books (Secondary Storage).',
    examQuestions: [
      {
        question: 'Why is Cache Memory used between the CPU and RAM?',
        answer:
          'Main RAM (DRAM) is much slower than the CPU. Cache memory (fast SRAM) stores frequently used data and instructions close to the CPU, reducing wait time and speeding up execution.',
      },
      {
        question: 'How many bytes are in 1 Kilobyte and 1 Megabyte?',
        answer: '1 KB = 1,024 bytes (2¹⁰); 1 MB = 1,024 KB = 1,048,576 bytes (2²⁰).',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 3 (Memory and Storage Systems, book pp. 43–58 / PDF pp. 62–77)',
        'Peter Norton Ch. 4 (Memory) & Ch. 5 (Lesson 5A: Types of Storage Devices, book pp. 164–185)',
      ],
      internalSubtopics: [
        'Memory Hierarchy (Registers, Cache, Primary RAM/ROM, Secondary HDD/SSD/Optical)',
        'Primary Memory: RAM (SRAM, DRAM) & ROM (PROM, EPROM, EEPROM)',
        'Secondary Storage: Magnetic (HDD), Optical (CD/DVD/Blu-ray), Solid-State (SSD, Flash)',
        'Storage Units (Bit, Nibble, Byte, KB, MB, GB, TB, PB)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Memory hierarchy pyramid and storage units conversion table.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'information-storage-processing',
    sectionId: 'section-b',
    order: 10,
    orderInSection: 5,
    title: 'Information Storage and Processing',
    contentStatus: 'populated',
    definition:
      'Data consists of raw, unorganized facts and figures, whereas Information is processed, structured data that carries meaning for decision-making. Computers store and process all data internally as binary codes.',
    internalSubtopics: [
      {
        title: 'Data Processing Cycle',
        explanation: 'Converting raw data into useful information follows four stages:',
        points: [
          'Input: Collecting and entering raw data.',
          'Processing: Sorting, calculating, filtering, and comparing data in the CPU.',
          'Output: Presenting structured reports, charts, or results.',
          'Storage: Saving processed records in databases or files for reuse.',
        ],
      },
      {
        title: 'Data Representation & Character Encoding',
        explanation: 'Computers encode numbers and text into binary patterns:',
        points: [
          'Number Systems: Binary (base 2), Octal (base 8), Decimal (base 10), and Hexadecimal (base 16).',
          'BCD (Binary Coded Decimal): Uses 4 bits per decimal digit (0–9).',
          'ASCII (7-bit, 128 characters): Standard text code for English letters, digits, and punctuation.',
          'EBCDIC (8-bit, 256 characters): IBM mainframe character code.',
          'Unicode (UTF-8 / UTF-16): Universal standard encoding virtually all world languages and emojis.',
        ],
      },
      {
        title: 'File Organization Methods',
        explanation: 'Stored records are organized on disk using three common methods:',
        points: [
          'Sequential Access: Records are stored and read one after another in order.',
          'Direct / Random Access: Any record is jumped to directly using its key or address.',
          'Indexed Sequential (ISAM): Uses an index table for fast lookup plus sequential scanning.',
        ],
      },
    ],
    analogy:
      'Data is like raw vegetables and spices on a counter, processing is cooking, and information is the finished meal ready to serve.',
    examQuestions: [
      {
        question: 'Distinguish between Data and Information with an example.',
        answer:
          'Data is raw unorganized facts (e.g., individual exam marks 78, 84, 91), whereas Information is processed meaningful output (e.g., class average = 84.33, Pass).',
      },
      {
        question: 'Why did Unicode replace ASCII for global applications?',
        answer:
          'ASCII only uses 7 bits (128 characters, mostly English), whereas Unicode supports over a million code points covering all world scripts, symbols, and emojis.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 6 (Computer Codes: Binary, Octal, Hex, BCD, ASCII, EBCDIC, Unicode, book pp. 94–119) & Ch. 10 (10.7–10.9)',
        'Peter Norton Ch. 4 (Lesson 4A: Transforming Data into Information, Bits and Bytes, Text Codes)',
      ],
      internalSubtopics: [
        'Data vs Information & Data Processing Cycle (Input → Process → Output → Storage)',
        'Data Representation (Binary, Octal, Decimal, Hexadecimal)',
        'Character Encoding Standards (BCD, ASCII, EBCDIC, Unicode)',
        'File & Record Organization Concepts (Sequential, Direct/Random, Indexed)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Data processing cycle diagram and ASCII/Unicode/EBCDIC comparison table.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'components-role-of-it',
    sectionId: 'section-b',
    order: 11,
    orderInSection: 6,
    title: 'Components and Role of Information Technology',
    contentStatus: 'populated',
    definition:
      'Information Technology (IT) is the use of computers, storage, networking, software, and electronic systems to create, process, store, secure, and exchange all forms of digital data.',
    internalSubtopics: [
      {
        title: 'Five Core Components of IT',
        explanation: 'Every complete IT system relies on five interconnected pillars:',
        points: [
          'Hardware: Physical computing equipment (servers, PCs, routers, sensors).',
          'Software: System software (OS) and application software (ERP, browsers, databases).',
          'Data & Databases: Organized information stored in structured tables and files.',
          'Networks & Communication: Wired/wireless links (LAN, Internet) connecting systems.',
          'People & Procedures: IT professionals, end users, and security/operational rules.',
        ],
      },
      {
        title: 'Role of IT in Modern Society',
        explanation: 'IT improves speed, accuracy, transparency, and reach across every sector:',
        points: [
          'Business & Commerce: Automates inventory, accounting, e-commerce, and global supply chains.',
          'Education: Powers LMS portals, virtual labs, MOOCs, and digital research libraries.',
          'Healthcare: Enables electronic medical records, diagnostic imaging, and remote consultations.',
          'Governance (e-Governance): Delivers online citizen services, digital identity, and transparent tax portals.',
        ],
      },
    ],
    analogy:
      'An IT system is like a modern hospital: buildings and machines are Hardware, medical protocols are Software, patient charts are Data, phone lines are Networks, and doctors and staff are People.',
    examQuestions: [
      {
        question: 'Name the five main components of an Information Technology system.',
        answer: 'Hardware, Software, Data/Databases, Networks/Communication, and People/Procedures.',
      },
      {
        question: 'How does IT improve governance (e-Governance)?',
        answer:
          'IT digitizes government records, enables 24/7 online citizen portals for certificates/taxes, reduces paperwork delays, and increases transparency.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Peter Norton Ch. 1 (Lesson 1A: Computers in Society — Home, Education, Business, Industry, Government, Healthcare)',
        'Balagurusamy Ch. 1 & Ch. 10 (Hardware, Software, Data, People, Networks)',
      ],
      internalSubtopics: [
        'Definition of Information Technology (IT)',
        'Five Core Components of IT (Hardware, Software, Data/Databases, Networks/Communication, People & Procedures)',
        'Role of IT in Business, Education, Healthcare, Governance (e-Governance), Banking & Daily Life',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Five components of IT block diagram.',
      needsExternalResearch: true,
      externalResearchScope: 'Structured synthesis of IT components and modern societal roles.',
    },
  },
  {
    id: 'it-and-the-internet',
    sectionId: 'section-b',
    order: 12,
    orderInSection: 7,
    title: 'Information Technology and the Internet',
    contentStatus: 'populated',
    definition:
      'The Internet connects standalone IT systems into a global client–server network, enabling instant communication, remote computing, cloud storage, and worldwide information sharing.',
    internalSubtopics: [
      {
        title: 'Client–Server Computing Over the Internet',
        explanation:
          'Your browser or mobile app acts as a Client sending requests over the Internet to remote Servers (web servers, database servers, mail servers) that process requests and return responses.',
      },
      {
        title: 'Internet Access Technologies',
        explanation: 'Users and organizations connect to ISPs (Internet Service Providers) through wired or wireless links:',
        points: [
          'Dial-Up & DSL: Older telephone-line connections (DSL offers simultaneous voice and data).',
          'Cable & Fiber Optic (FTTH): High-speed broadband; fiber uses light pulses for gigabit speeds.',
          'Wireless (Wi-Fi, 4G/5G Cellular, Satellite): Provides mobile and remote-area connectivity.',
        ],
      },
    ],
    characteristicsOrFunctions: [
      'Breaks geographical barriers for remote work, e-learning, and global commerce.',
      'Enables real-time collaboration via video conferencing, shared documents, and cloud apps.',
      'Provides centralized software updates and on-demand access to global databases.',
    ],
    analogy:
      'Standalone IT without the Internet is like a library locked in one room, whereas IT connected to the Internet is like linking every library in the world through one instant delivery network.',
    examQuestions: [
      {
        question: 'Explain the Client–Server model on the Internet.',
        answer:
          'A Client (such as a web browser or app) sends a request over the Internet to a Server (a powerful remote computer hosting websites, files, or databases), which processes the request and sends back the requested data.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 15 (The Internet and World Wide Web, book pp. 375–392 / PDF pp. 394–411)',
        'Peter Norton Ch. 8 (Presenting the Internet) & Ch. 9 (Working in the Online World)',
      ],
      internalSubtopics: [
        'How the Internet Transforms IT Systems (Global Connectivity, Client–Server Computing)',
        'Internet Access Technologies (Dial-up, DSL, Cable, Fiber, Wi-Fi, Cellular)',
        'Impact on Communication, Collaboration, Cloud Services & Information Sharing',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Client–Server Internet architecture diagram.',
      needsExternalResearch: false,
    },
  },
];
