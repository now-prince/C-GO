import type { ITTopic } from '../../types/syllabus';

export const IT_SECTION_A_TOPICS: ITTopic[] = [
  {
    id: 'intro-evolution-generations',
    sectionId: 'section-a',
    order: 1,
    orderInSection: 1,
    title: 'Introduction, Evolution and Generations of Computers',
    contentStatus: 'populated',
    definition:
      'A computer is an electronic data-processing machine that accepts raw data and instructions as input, processes them according to stored programs, produces meaningful information as output, and stores results for future use.',
    explanation:
      'Modern computers evolved over centuries from simple mechanical counting aids into high-speed programmable electronic systems. As electronic switching hardware improved—from bulky vacuum tubes to transistors, integrated circuits (ICs), and microprocessors—computers became dramatically smaller, faster, cheaper, and more reliable across five distinct generations.',
    internalSubtopics: [
      {
        title: 'Evolution of Computing Devices',
        explanation:
          'Early manual and mechanical calculators laid the foundation for automated computation and the stored-program concept.',
        points: [
          'Abacus (~3000 BC): Earliest manual bead-based counting frame.',
          'Pascaline (1642): Blaise Pascal’s mechanical gear-driven adding machine.',
          'Analytical Engine (1837): Designed by Charles Babbage ("Father of Computers") with input, mill (ALU), store (memory), and output.',
          'ENIAC (1946): First general-purpose electronic digital computer using ~18,000 vacuum tubes.',
          'EDVAC & Stored-Program Concept (John von Neumann): Stored both data and program instructions in the same memory.',
          'UNIVAC I (1951): First commercially produced electronic computer.',
        ],
      },
      {
        title: 'Five Generations of Computers',
        explanation:
          'Each computer generation is defined by a major breakthrough in core hardware technology.',
        points: [
          '1st Generation (1940–1956): Vacuum tubes; magnetic drums; machine language; huge size and heat (ENIAC, UNIVAC).',
          '2nd Generation (1956–1963): Transistors; magnetic core memory; assembly & early high-level languages like FORTRAN/COBOL (IBM 1401).',
          '3rd Generation (1964–1971): Integrated Circuits (ICs) on silicon chips; keyboards & monitors; operating systems (IBM 360).',
          '4th Generation (1971–Present): Microprocessors using VLSI (Very Large Scale Integration); personal computers, GUI, networking (Intel 4004, PCs).',
          '5th Generation (Present & Beyond): ULSI, parallel processing, Artificial Intelligence (AI), natural language processing, and quantum research.',
        ],
      },
    ],
    characteristicsOrFunctions: [
      'Speed: Executes millions to billions of instructions per second.',
      'Accuracy: Produces error-free results when given correct input and instructions (GIGO — Garbage In, Garbage Out).',
      'Diligence: Works continuously without fatigue or loss of concentration.',
      'Versatility: Performs diverse tasks from accounting to scientific simulation.',
      'Storage: Retains vast amounts of data and programs permanently.',
    ],
    tables: [
      {
        caption: 'Comparison of Five Computer Generations',
        headers: ['Generation', 'Core Technology', 'Language', 'Key Examples'],
        rows: [
          ['First (1940–56)', 'Vacuum Tubes', 'Machine Language', 'ENIAC, EDVAC, UNIVAC'],
          ['Second (1956–63)', 'Transistors', 'Assembly, FORTRAN, COBOL', 'IBM 1401, CDC 1604'],
          ['Third (1964–71)', 'Integrated Circuits (IC)', 'High-Level (BASIC, C)', 'IBM System/360, PDP-8'],
          ['Fourth (1971–Present)', 'Microprocessor (VLSI)', 'C++, Java, Python, SQL', 'IBM PC, Apple Mac'],
          ['Fifth (Present+)', 'ULSI & AI', 'Natural Language, AI Tools', 'AI Servers, Quantum Systems'],
        ],
      },
    ],
    analogy:
      'Computer generations are like lighting at home—evolving from smoky oil lamps to bulbs, tube lights, and tiny bright LEDs that use far less space and power.',
    examQuestions: [
      {
        question: 'Explain the five generations of computers with their core technologies and examples.',
        answer:
          'First generation (1940–56) used vacuum tubes and machine language (ENIAC); Second (1956–63) used transistors and assembly/FORTRAN (IBM 1401); Third (1964–71) introduced ICs and operating systems (IBM 360); Fourth (1971–present) introduced VLSI microprocessors and PCs; Fifth (present+) focuses on ULSI, parallel processing, and AI.',
      },
      {
        question: 'What is the Stored-Program Concept?',
        answer:
          'Proposed by John von Neumann, it stores both program instructions and data in the same primary memory so the CPU can fetch and execute instructions automatically without rewiring.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 1 (1.1 Introduction, 1.2 Evolution, 1.3 Generations of Computers, book pp. 1–10 / PDF pp. 20–29)',
        'Peter Norton Ch. 1 (Lesson 1A: Exploring Computers and Their Uses, book pp. 2–23)',
      ],
      internalSubtopics: [
        'Definition & Characteristics of a Computer (Speed, Accuracy, Diligence, Versatility, Storage)',
        'Evolution of Computing Devices (Abacus, Pascaline, Analytical Engine, ENIAC, EDVAC, UNIVAC)',
        'Five Generations of Computers (1st Vacuum Tubes to 5th ULSI & AI)',
        'Comparison of Generations (Technology, Memory, Speed, Language, Examples)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Generation comparison table and evolution timeline in Balagurusamy Ch. 1.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'classification-applications',
    sectionId: 'section-a',
    order: 2,
    orderInSection: 2,
    title: 'Classification and Applications of Computers',
    contentStatus: 'populated',
    definition:
      'Computers are classified based on their operating principle (signal type), purpose, and physical size/processing power—ranging from pocket-sized smartphones to room-sized supercomputers.',
    explanation:
      'Choosing the right computer depends on the workload: personal productivity uses microcomputers, enterprise banking relies on mainframes, and weather forecasting requires supercomputers.',
    internalSubtopics: [
      {
        title: 'Classification by Operating Principle (Data Handling)',
        explanation: 'Based on whether the machine processes continuous physical signals or discrete binary digits:',
        points: [
          'Analog Computers: Process continuous physical quantities such as voltage, temperature, or speed (e.g., speedometer, analog ECG).',
          'Digital Computers: Process discrete binary digits (0 and 1) with high accuracy and programmability (e.g., PCs, servers).',
          'Hybrid Computers: Combine analog speed with digital accuracy (e.g., ICU patient-monitoring systems, flight simulators).',
        ],
      },
      {
        title: 'Classification by Size & Processing Power',
        explanation: 'Computers scale from single-user devices to multi-thousand-user organizational systems:',
        points: [
          'Microcomputers (Personal Computers): Built around a single microprocessor for individual users—Desktops, Laptops, Tablets, and Smartphones.',
          'Workstations: High-performance single-user PCs for CAD, 3D rendering, and engineering.',
          'Minicomputers (Midrange Servers): Multi-user systems serving dozens of users in small organizations.',
          'Mainframe Computers: Powerful multi-user machines handling millions of transactions daily in banks, airlines, and insurance.',
          'Supercomputers: Fastest computers on Earth (measured in FLOPS) using thousands of parallel processors for weather forecasting, nuclear simulation, and AI research (e.g., PARAM, Frontier).',
        ],
      },
    ],
    applications: [
      'Education: E-learning platforms, smart classrooms, online exams, and digital libraries.',
      'Business & Banking: Payroll, ERP, ATM networks, UPI/online payments, and e-commerce.',
      'Healthcare: Patient records (EHR), MRI/CT imaging, robotic surgery, and telemedicine.',
      'Science & Engineering: CAD/CAM design, space research, genomics, and climate modeling.',
      'Government: e-Governance portals, Aadhaar/taxation systems, traffic control, and defense.',
    ],
    analogy:
      'Classifying computers is like classifying vehicles—from bicycles and cars for one person (microcomputers) to buses (mainframes) and rocket boosters (supercomputers).',
    examQuestions: [
      {
        question: 'Differentiate between Mainframe Computers and Supercomputers.',
        answer:
          'Mainframes are designed for high-volume transaction processing supporting thousands of simultaneous users (banks, airlines), whereas Supercomputers are optimized for maximum raw mathematical speed (FLOPS) on complex scientific simulations like weather forecasting.',
      },
      {
        question: 'What is a Hybrid Computer? Give one real-world example.',
        answer:
          'A Hybrid Computer combines analog measurement with digital processing and display, such as a hospital ICU monitor that reads continuous heart signals and displays digital values.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 1 (1.4 Classification of Computers, 1.7 Applications of Computers, book pp. 11–20 / PDF pp. 30–39)',
        'Peter Norton Ch. 1 (Lesson 1A: Computers for Individual Users, Computers for Organizations, Computers in Society)',
      ],
      internalSubtopics: [
        'Classification by Purpose & Signal Type (Analog, Digital, Hybrid)',
        'Classification by Size & Processing Power (Microcomputers, Minicomputers, Mainframes, Supercomputers)',
        'Individual Computing Devices (Desktop, Workstation, Notebook, Tablet, Handheld, Smartphone)',
        'Applications in Education, Business, Healthcare, Science, Government & Entertainment',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Classification hierarchy diagram and comparison table.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'os-functions-types',
    sectionId: 'section-a',
    order: 3,
    orderInSection: 3,
    title: 'Operating System: Functions and Types',
    contentStatus: 'populated',
    definition:
      'An Operating System (OS) is system software that acts as an intermediary between computer hardware and the user, managing all hardware resources and providing a platform for application programs.',
    explanation:
      'Without an OS, users would have to write low-level hardware code to read a keyboard or save a file. The OS hides hardware complexity, allocates CPU time and RAM fairly among programs, protects system files, and presents a usable interface (GUI or CLI).',
    characteristicsOrFunctions: [
      'Process Management: Creates, schedules (FCFS, Round Robin), and terminates processes while allocating CPU time.',
      'Memory Management: Tracks free/used RAM, allocates memory to running programs, and handles virtual memory.',
      'File Management: Organizes data into files and folders (directories), controlling permissions and disk space.',
      'Device Management: Communicates with printers, disks, and USB devices via device drivers and spooling.',
      'Security & Protection: Enforces user authentication (passwords/biometrics) and prevents unauthorized access.',
      'User Interface: Provides Graphical User Interface (GUI) or Command-Line Interface (CLI).',
    ],
    classificationsOrTypes: [
      {
        name: 'Batch Operating System',
        description:
          'Groups similar jobs into batches and executes them sequentially without user interaction (e.g., payroll processing).',
      },
      {
        name: 'Multiprogramming OS',
        description:
          'Keeps multiple programs in RAM at once; when one waits for I/O, the CPU switches to another to maximize CPU utilization.',
      },
      {
        name: 'Time-Sharing / Multitasking OS',
        description:
          'Gives each active user or task a tiny time slice (quantum) rapidly so multiple programs appear to run simultaneously (Windows, Linux, macOS).',
      },
      {
        name: 'Multiprocessing OS',
        description:
          'Uses two or more CPUs/cores working in parallel to execute multiple instructions simultaneously.',
      },
      {
        name: 'Real-Time OS (RTOS)',
        description:
          'Processes inputs within strict guaranteed deadlines; used in airbags, medical devices, and flight control.',
      },
      {
        name: 'Distributed & Network OS',
        description:
          'Manages resources across multiple interconnected computers so they share files, printers, or appear as a single system.',
      },
    ],
    analogy:
      'An Operating System is like a restaurant manager who assigns tables (memory), schedules chefs (CPU), tracks orders (files), and greets customers (user interface).',
    examQuestions: [
      {
        question: 'List and briefly explain any five core functions of an Operating System.',
        answer:
          '1. Process Management (CPU scheduling), 2. Memory Management (RAM allocation), 3. File Management (organizing directories and permissions), 4. Device Management (controlling I/O via drivers), and 5. Security Management (authentication and access control).',
      },
      {
        question: 'How does a Real-Time OS (RTOS) differ from a Time-Sharing OS?',
        answer:
          'A Time-Sharing OS focuses on fair, responsive sharing among users/apps, whereas an RTOS guarantees strict deadline-bound execution where late results can cause system failure.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 11 (Operating Systems: 11.1–11.9, book pp. 237–256 / PDF pp. 256–275)',
        'Peter Norton Ch. 6 (Lesson 6A: Operating System Basics)',
      ],
      internalSubtopics: [
        'Definition & Role of an Operating System',
        'Core Functions (Process, Memory, File, Device, Security Management & User Interface)',
        'Types of OS (Batch, Multiprogramming, Time-Sharing / Multitasking, Multiprocessing, Real-Time, Distributed, Network)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'OS layered architecture diagram and OS types comparison table in Balagurusamy Ch. 11.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'booting-process-types',
    sectionId: 'section-a',
    order: 4,
    orderInSection: 4,
    title: 'Booting Process and Types of Booting',
    contentStatus: 'populated',
    definition:
      'Booting (short for bootstrapping) is the startup process that initializes computer hardware and loads the Operating System kernel from secondary storage (SSD/HDD) into primary memory (RAM) when a computer is powered on or restarted.',
    workingPrinciple:
      '1. Power On: Pressing the power button sends power to the motherboard and CPU.\n2. BIOS / UEFI Activation: The CPU executes startup firmware stored in ROM/flash (BIOS or UEFI).\n3. POST (Power-On Self-Test): Firmware tests RAM, keyboard, CPU, and storage drives for hardware errors.\n4. Bootloader Search: Firmware locates the bootable drive and reads the MBR (Master Boot Record) or EFI partition.\n5. OS Kernel Loading: The bootloader (e.g., Windows Boot Manager, GRUB) loads the OS kernel into RAM and hands over control, followed by login screen.',
    classificationsOrTypes: [
      {
        name: 'Cold Booting (Hard Boot)',
        description:
          'Starting the computer from a completely powered-off state by pressing the physical power button. It performs a full hardware reset and complete POST check.',
      },
      {
        name: 'Warm Booting (Soft Boot)',
        description:
          'Restarting an already running computer via OS Restart or Ctrl+Alt+Del without cutting electrical power. It reloads the OS cleanly and skips full power-on hardware initialization.',
      },
    ],
    tables: [
      {
        caption: 'Cold Booting vs Warm Booting',
        headers: ['Basis', 'Cold Booting', 'Warm Booting'],
        rows: [
          ['Initial state', 'Computer is completely powered OFF', 'Computer is already powered ON'],
          ['How triggered', 'Pressing physical power button', 'Selecting Restart in OS or Ctrl+Alt+Del'],
          ['POST check', 'Full hardware Power-On Self-Test runs', 'Full power-on check is skipped or minimal'],
          ['Time taken', 'Slightly slower', 'Faster restart'],
        ],
      },
    ],
    diagramIds: ['booting-sequence'],
    analogy:
      'Booting is like waking up in the morning—first you open your eyes and check everything works (POST), then you get dressed and start your daily routine (loading the OS).',
    examQuestions: [
      {
        question: 'What is POST in the booting process?',
        answer:
          'POST (Power-On Self-Test) is a diagnostic test run by BIOS/UEFI right after power-on to verify that essential hardware like RAM, CPU, keyboard, and storage are working properly before loading the OS.',
      },
      {
        question: 'Differentiate between Cold Booting and Warm Booting.',
        answer:
          'Cold booting starts a completely powered-off computer using the power button and runs a full POST check, whereas warm booting restarts an already powered-on computer via the OS Restart option without turning off power.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Peter Norton Ch. 6 (Lesson 6A: OS startup overview)',
        'Balagurusamy Ch. 11–12 (brief boot context; detailed step-by-step booting missing)',
      ],
      internalSubtopics: [
        'Meaning of Booting & Bootstrap Loader',
        'Step-by-Step Booting Sequence (Power On → BIOS/UEFI → POST → MBR/GPT → Bootloader → OS Kernel)',
        'Cold Booting (Hard Boot) vs Warm Booting (Soft Boot)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Boot sequence flowchart and Cold vs Warm boot comparison table.',
      needsExternalResearch: true,
      externalResearchScope: 'Detailed BIOS/UEFI, POST, MBR/Bootloader sequence and Cold vs Warm booting definitions.',
    },
  },
  {
    id: 'windows-non-windows-os',
    sectionId: 'section-a',
    order: 5,
    orderInSection: 5,
    title: 'Windows and Non-Windows OS: Fundamentals and Basic Commands',
    contentStatus: 'populated',
    definition:
      'Operating systems are broadly grouped into Microsoft Windows (the dominant desktop GUI family) and Non-Windows systems (such as MS-DOS, Linux, UNIX, macOS, Android, and iOS), supporting either a Graphical User Interface (GUI) or Command-Line Interface (CLI).',
    internalSubtopics: [
      {
        title: 'Windows OS Fundamentals',
        explanation:
          'Developed by Microsoft, Windows provides a multitasking, plug-and-play GUI environment built around Desktop icons, Taskbar, Start Menu, File Explorer (hierarchical folders and drive letters C:, D:), Settings/Control Panel, and Task Manager.',
      },
      {
        title: 'Non-Windows Operating Systems',
        explanation:
          'Popular non-Windows operating systems serve desktops, servers, and mobile devices:',
        points: [
          'MS-DOS: Single-user, single-tasking CLI operating system using typed text commands.',
          'UNIX & Linux: Multi-user, multitasking, open-source/POSIX systems prized for server stability, security, and terminal power.',
          'macOS: Apple’s UNIX-based GUI operating system known for multimedia and hardware integration.',
          'Android & iOS: Mobile operating systems optimized for touchscreens, battery efficiency, and app stores.',
        ],
      },
    ],
    tables: [
      {
        caption: 'Basic Windows/DOS (CMD) vs Linux Shell Commands',
        headers: ['Task', 'Windows / DOS (CMD)', 'Linux Shell (Bash)'],
        rows: [
          ['List files in folder', 'dir', 'ls'],
          ['Change directory', 'cd foldername', 'cd foldername'],
          ['Create new directory', 'md foldername (or mkdir)', 'mkdir foldername'],
          ['Remove empty directory', 'rd foldername (or rmdir)', 'rmdir foldername'],
          ['Copy a file', 'copy source dest', 'cp source dest'],
          ['Delete a file', 'del filename', 'rm filename'],
          ['Clear terminal screen', 'cls', 'clear'],
          ['Show current directory', 'cd', 'pwd'],
        ],
      },
    ],
    analogy:
      'Using a GUI OS like Windows is like ordering food from picture menus on a screen, while using a CLI like DOS or Linux terminal is like typing your exact order directly to the chef.',
    examQuestions: [
      {
        question: 'Write the Windows CMD and Linux equivalents for listing files, creating a folder, and deleting a file.',
        answer:
          'List files: dir (CMD) / ls (Linux); Create folder: md or mkdir (CMD) / mkdir (Linux); Delete file: del (CMD) / rm (Linux).',
      },
      {
        question: 'Compare GUI and CLI user interfaces.',
        answer:
          'GUI uses windows, icons, menus, and a mouse pointer (easy for beginners, uses more RAM), whereas CLI accepts typed text commands (faster for automation/admin tasks, uses minimal system resources).',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 11 (11.10 User Interface, 11.11 Popular OS, book pp. 256–262) & Ch. 12 (12.2 MS-DOS, book pp. 268–278)',
        'Peter Norton Ch. 6 (Lesson 6B: Survey of PC and Network Operating Systems)',
      ],
      internalSubtopics: [
        'GUI vs CLI User Interfaces',
        'Windows OS Fundamentals (Desktop, File Explorer, Control Panel, Task Manager)',
        'Non-Windows OS Overview (DOS, UNIX, Linux, macOS)',
        'Basic DOS/Windows Commands (dir, cd, md, rd, copy, del, cls) & Linux Commands (ls, cd, mkdir, rm, cp, pwd)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Windows vs Linux/DOS command reference table.',
      needsExternalResearch: true,
      externalResearchScope: 'Standard basic Windows CMD and Linux shell commands.',
    },
  },
];
