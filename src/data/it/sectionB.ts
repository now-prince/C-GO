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
      'Computer Organization describes how physical hardware units (CPU, memory, I/O interfaces, and buses) are interconnected and operate, whereas Computer Architecture defines the logical structure, instruction set, and data types visible to a programmer.',
    internalSubtopics: [
      {
        title: '1. Von Neumann Stored-Program Architecture',
        explanation:
          'Proposed by John von Neumann in 1945, this architecture stores both program instructions and data in a single shared memory unit and processes them sequentially through five functional units.',
      },
      {
        title: '2. Input Unit & Output Unit',
        explanation:
          'The Input Unit accepts raw data and instructions from the user and converts them into binary 0s and 1s (keyboard, mouse, scanner). The Output Unit converts processed binary results back into human-readable text, visuals, or sound (monitor, printer, speakers).',
      },
      {
        title: '3. Memory Unit',
        explanation:
          'Holds incoming raw data, active program instructions, intermediate results during calculation, and final output before it is sent to output devices or secondary storage.',
      },
      {
        title: '4. Arithmetic Logic Unit (ALU) & Control Unit (CU)',
        explanation:
          'The ALU performs all mathematical calculations (+, -, ×, ÷) and logical comparisons (<, >, =, AND, OR). The Control Unit acts as the coordinator—fetching instructions from memory, decoding them, and sending timing/control signals to every other unit. Together, ALU and CU form the CPU.',
      },
      {
        title: '5. System Bus Architecture',
        explanation:
          'A bus is a shared parallel communication pathway connecting CPU, memory, and I/O devices:',
        points: [
          'Data Bus (Bidirectional): Carries actual binary data between CPU, RAM, and peripherals (width e.g. 32-bit or 64-bit).',
          'Address Bus (Unidirectional): Carries memory/I/O addresses from the CPU to select a specific storage location.',
          'Control Bus (Bidirectional): Carries Read, Write, Clock, Reset, and Interrupt control signals.',
        ],
      },
    ],
    diagramIds: ['von-neumann-architecture'],
    analogy:
      'Computer organization is like a kitchen: groceries enter (Input), sit on the counter (Memory), get cooked by the chef (ALU) under a recipe manager (Control Unit), and are served on plates (Output).',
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
        'Von Neumann Architecture',
        'Five Functional Units',
        'System Bus Architecture',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Von Neumann computer block diagram.',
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
      'Input devices translate human actions, text, images, and physical signals into binary data for the computer, while Output devices convert processed binary data into human-readable soft-copy or hard-copy results.',
    internalSubtopics: [
      {
        title: '1. Keyboards & Pointing Devices',
        explanation:
          'The Keyboard is the primary text-entry device with alphanumeric, numeric keypad, function (F1–F12), navigation, and modifier keys. Pointing devices control the on-screen cursor and include Mouse (optical/laser), Trackpad (laptops), Trackball, Joystick (gaming/CAD), and Light Pen.',
      },
      {
        title: '2. Scanners & Optical Recognition (OMR, OCR, MICR, Barcode)',
        explanation: 'Automated data-capture devices eliminate manual typing errors:',
        points: [
          'Flatbed Scanner: Digitizes paper photos and documents into image files.',
          'Barcode Reader: Uses a laser/LED to read vertical black-and-white product bars at retail checkouts.',
          'OMR (Optical Mark Recognition): Detects pencil/pen marks on multiple-choice exam sheets.',
          'OCR (Optical Character Recognition): Converts scanned printed text into editable characters.',
          'MICR (Magnetic Ink Character Recognition): Reads special magnetic-ink bank cheque numbers rapidly and securely.',
        ],
      },
      {
        title: '3. Display Monitors (Soft Copy)',
        explanation:
          'Monitors display temporary soft-copy visuals composed of pixels: CRT (older bulky vacuum tube), LCD (thin liquid-crystal flat panel), and LED/OLED (bright, thin, energy-efficient displays with sharp contrast).',
      },
      {
        title: '4. Printers & Plotters (Hard Copy)',
        explanation:
          'Printers produce permanent hard copy on paper. Impact Printers (Dot-Matrix, Daisy-Wheel) strike an inked ribbon mechanically—noisy, but print multi-part carbon copies. Non-Impact Printers (Inkjet spraying liquid ink; Laser fusing dry toner with heat) are quiet, fast, and high-DPI. Plotters draw large architectural and engineering blueprints.',
      },
    ],
    analogy:
      'Input devices are like your eyes and ears taking information into your brain, while output devices are like your voice and handwriting sharing answers back out.',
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
        'Keyboards & Pointing Devices',
        'Scanners, OMR, OCR, MICR & Barcode',
        'Monitors (Soft Copy) & Printers/Plotters (Hard Copy)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'I/O device classification.',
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
      'The Central Processing Unit (CPU), known as the "brain of the computer," is the primary processor chip that fetches instructions from memory, decodes them, and executes arithmetic, logical, and control operations.',
    internalSubtopics: [
      {
        title: '1. Arithmetic Logic Unit (ALU)',
        explanation:
          'The ALU is the computational engine of the CPU. It performs arithmetic operations (addition, subtraction, multiplication, division) and logical operations (AND, OR, NOT, comparisons such as <, >, =), setting status flags (Zero, Carry, Overflow) based on results.',
      },
      {
        title: '2. Control Unit (CU)',
        explanation:
          'The Control Unit acts as the nervous system of the computer. It does not perform arithmetic itself; instead, it fetches instructions from RAM, decodes their opcodes, and generates synchronized electrical control signals that tell the ALU, memory, and I/O devices what to do.',
      },
      {
        title: '3. CPU Registers',
        explanation:
          'Registers are tiny, ultra-fast memory cells built directly inside the CPU to hold data currently being processed:',
        points: [
          'Program Counter (PC): Holds the memory address of the next instruction to fetch.',
          'Instruction Register (IR): Holds the current instruction being decoded and executed.',
          'Memory Address Register (MAR): Holds the RAM address to be read from or written to.',
          'Memory Data / Buffer Register (MDR/MBR): Holds the data word transferred to or from RAM.',
          'Accumulator (AC): Stores intermediate and final ALU calculation results.',
        ],
      },
      {
        title: '4. Instruction (Machine) Cycle',
        explanation:
          'The CPU executes every instruction through a four-step cycle synchronized by the system clock (measured in GHz): (1) Fetch: CU reads the instruction at the PC address from RAM into IR and increments PC; (2) Decode: CU interprets the opcode; (3) Execute: ALU or data-transfer unit performs the action; (4) Store: Result is saved back to a register or memory.',
      },
      {
        title: '5. Clock Speed, Cores & Instruction Sets (RISC vs CISC)',
        explanation:
          'Clock speed (GHz) sets how many cycles occur per second, while multi-core CPUs place multiple independent cores on one chip for parallel execution. CISC (Complex Instruction Set Computer, e.g., x86) uses many specialized multi-step instructions, whereas RISC (Reduced Instruction Set Computer, e.g., ARM) uses simple fixed-length instructions for high efficiency.',
      },
    ],
    diagramIds: ['cpu-machine-cycle'],
    analogy:
      'The CPU is like a head chef reading a recipe step by step (Fetch), understanding what it means (Decode), chopping or cooking (Execute), and placing the dish on the counter (Store).',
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
        'ALU & Control Unit',
        'CPU Registers',
        'Instruction / Machine Cycle',
        'Clock Speed, Cores & RISC vs CISC',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'CPU Machine Cycle diagram.',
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
      'Memory organization arranges computer storage in a tiered hierarchy balancing access speed, cost per bit, and storage capacity—from ultra-fast CPU registers down to high-capacity non-volatile secondary drives.',
    internalSubtopics: [
      {
        title: '1. Memory Hierarchy',
        explanation:
          'Moving down the hierarchy from Registers → Cache → Primary Memory (RAM/ROM) → Secondary Storage (SSD/HDD/Optical), access speed decreases and cost per gigabyte drops while total storage capacity increases dramatically.',
      },
      {
        title: '2. Primary Memory: RAM (SRAM vs DRAM)',
        explanation:
          'Random Access Memory (RAM) is volatile read/write workspace holding active OS and application data; its contents vanish when power turns off. SRAM (Static RAM) uses 6-transistor flip-flops—very fast and needs no refresh, used for CPU cache. DRAM (Dynamic RAM) stores bits on tiny capacitors—dense and affordable for main memory, but needs periodic electrical refreshing.',
      },
      {
        title: '3. Primary Memory: ROM & Its Types',
        explanation:
          'Read-Only Memory (ROM) is non-volatile memory that retains startup firmware permanently: Masked ROM (factory programmed), PROM (one-time programmable via fuses), EPROM (erased using UV light through a quartz window), and EEPROM / Flash (erased and rewritten electrically in-circuit).',
      },
      {
        title: '4. Cache Memory',
        explanation:
          'Cache is a small, ultra-fast SRAM buffer (L1, L2, L3) placed between the CPU and main DRAM. It stores frequently used instructions and data so the CPU avoids waiting on slower main memory ("cache hit" vs "cache miss").',
      },
      {
        title: '5. Secondary Storage Devices',
        explanation:
          'Permanent non-volatile storage includes Magnetic Hard Disks (HDDs with spinning platters, tracks, and sectors), Optical Discs (CD 700 MB, DVD 4.7 GB, Blu-ray 25+ GB read by laser), and Solid-State Storage (SSDs, USB drives, SD cards using fast NAND Flash with no moving parts).',
      },
      {
        title: '6. Storage Units & Conversions',
        explanation:
          'Digital storage is measured in powers of 2: 1 Bit (0 or 1), 4 Bits = 1 Nibble, 8 Bits = 1 Byte, 1,024 Bytes = 1 KB, 1,024 KB = 1 MB, 1,024 MB = 1 GB, 1,024 GB = 1 TB, 1,024 TB = 1 PB.',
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
        'Memory Hierarchy',
        'RAM (SRAM vs DRAM) & ROM Types',
        'Cache Memory & Secondary Storage',
        'Storage Units & Conversions',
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
      'Data consists of raw, unorganized facts, numbers, or symbols, whereas Information is data that has been processed, organized, and given context so it becomes meaningful for decision-making.',
    internalSubtopics: [
      {
        title: '1. Data Processing Cycle',
        explanation:
          'Transforming raw data into usable information follows four continuous stages: (1) Input (collecting and entering raw data); (2) Processing (sorting, calculating, filtering, and summarizing inside the CPU); (3) Output (delivering reports, charts, or receipts); and (4) Storage (saving records in files or databases for future retrieval).',
      },
      {
        title: '2. Number Systems in Data Representation',
        explanation:
          'Computers store every number, letter, and pixel in Binary (base 2: 0, 1). Programmers also use Octal (base 8: 0–7) and Hexadecimal (base 16: 0–9, A–F) as compact shorthand for long binary strings, while humans read Decimal (base 10: 0–9).',
      },
      {
        title: '3. Character Encoding Standards (BCD, ASCII, EBCDIC, Unicode)',
        explanation: 'Text characters are mapped to binary codes using standardized tables:',
        points: [
          'BCD (Binary Coded Decimal): Represents each decimal digit (0–9) with 4 bits.',
          'ASCII (7-bit): Encodes 128 English letters, digits, and control characters universally.',
          'EBCDIC (8-bit): Encodes 256 characters, used primarily on IBM mainframe systems.',
          'Unicode (UTF-8 / UTF-16): Modern global standard covering over a million characters across all world scripts, mathematical symbols, and emojis.',
        ],
      },
      {
        title: '4. File & Record Organization',
        explanation:
          'Stored records on disk are arranged using Sequential Access (read one after another in order, e.g., magnetic tape), Direct/Random Access (jump straight to a record via address/hash), or Indexed Sequential / ISAM (combines an index table with sequential storage).',
      },
    ],
    diagramIds: ['info-processing-cycle'],
    analogy:
      'Data is like raw vegetables and spices on a counter, processing is cooking, and information is the finished meal ready to serve.',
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
        'Data vs Information & Processing Cycle',
        'Number Systems & Character Codes',
        'File & Record Organization',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Information processing cycle diagram.',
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
      'Information Technology (IT) is the integrated use of computer hardware, software, databases, telecommunications networks, and human expertise to capture, process, store, protect, and exchange digital information.',
    internalSubtopics: [
      {
        title: '1. Five Core Components of IT',
        explanation: 'Every organizational IT infrastructure relies on five pillars working together:',
        points: [
          'Hardware: Physical computing devices—servers, desktops, laptops, routers, scanners, and IoT sensors.',
          'Software: System software (OS, utilities) and application software (ERP, DBMS, browsers) that instruct hardware.',
          'Data & Databases: Structured facts and records organized in relational or NoSQL databases.',
          'Networks & Communication: Wired/wireless infrastructure (LAN, WAN, Internet) linking systems and users.',
          'People & Procedures: IT engineers, administrators, end users, and documented security/backup policies.',
        ],
      },
      {
        title: '2. Role of IT in Modern Sectors',
        explanation:
          'IT boosts productivity, reduces human error, enables 24×7 access, and connects global teams across Business & Banking (ERP, UPI, e-commerce), Education (LMS, virtual labs, MOOCs), Healthcare (EHR, diagnostic imaging, telemedicine), and Governance (e-Governance citizen portals, digital ID, online tax systems).',
      },
    ],
    analogy:
      'An IT system is like a modern hospital: buildings and machines are Hardware, medical protocols are Software, patient charts are Data, phone lines are Networks, and doctors and staff are People.',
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
        'Five Core Components of IT',
        'Role of IT in Business, Education, Healthcare & Governance',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Five components of IT.',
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
      'Connecting IT systems to the Internet transforms isolated local computers into globally networked nodes capable of real-time communication, client–server computing, cloud storage, and worldwide information exchange.',
    internalSubtopics: [
      {
        title: '1. Client–Server Computing Model',
        explanation:
          'On the Internet, user devices (browsers, mobile apps) act as Clients that send service requests over the network to powerful remote Servers (web servers, database servers, mail servers), which authenticate, process, and return requested data.',
      },
      {
        title: '2. Internet Access Technologies',
        explanation: 'Individuals and organizations connect via Internet Service Providers (ISPs) using:',
        points: [
          'Dial-Up & DSL: Telephone-line connections (DSL allows simultaneous voice and broadband data).',
          'Cable & Fiber Optic (FTTH): High-speed broadband; optical fiber transmits light pulses for gigabit speeds and low latency.',
          'Wireless (Wi-Fi, 4G/5G Cellular, Satellite): Provides mobile and remote-area connectivity.',
        ],
      },
      {
        title: '3. How the Internet Reshapes IT',
        explanation:
          'Internet connectivity enables remote work, cloud-hosted enterprise apps, instant global collaboration, centralized security patches, and real-time e-commerce.',
      },
    ],
    analogy:
      'Standalone IT without the Internet is like a library locked in one room, whereas IT connected to the Internet is like linking every library in the world through one instant delivery network.',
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
        'Client–Server Computing Model',
        'Internet Access Technologies',
        'Impact on Modern IT',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Client–Server Internet architecture.',
      needsExternalResearch: false,
    },
  },
];
