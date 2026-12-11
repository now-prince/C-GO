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
      'A computer is an electronic data-processing system that accepts raw data and instructions as input, stores them in memory, processes them under program control, and produces meaningful information as output.',
    explanation:
      'Understanding how computers evolved from mechanical calculators into modern microprocessor machines explains why hardware grew faster, smaller, cooler, and far more affordable across five generations.',
    internalSubtopics: [
      {
        title: '1. Characteristics of a Computer',
        explanation:
          'Computers outperform manual calculation due to five core capabilities: Speed (executing billions of instructions per second in nanoseconds/picoseconds), Accuracy (consistent error-free results when input and programs are valid—following GIGO, Garbage In Garbage Out), Diligence (working continuously without fatigue or boredom), Versatility (performing accounting, graphics, science, and communication), and Storage (retaining vast volumes of data in primary and secondary memory).',
      },
      {
        title: '2. Evolution of Computing Devices',
        explanation:
          'Before electronic chips, inventors built mechanical and electromechanical machines that introduced key computing ideas:',
        points: [
          'Abacus (~3000 BC): Earliest manual bead frame for addition and subtraction.',
          'Pascaline (1642): Blaise Pascal’s gear-driven mechanical adding machine.',
          'Analytical Engine (1837): Designed by Charles Babbage ("Father of Computers") with Mill (ALU), Store (Memory), Input, and Output.',
          'ENIAC (1946): First general-purpose electronic digital computer using ~18,000 vacuum tubes.',
          'EDVAC & Stored-Program Concept (John von Neumann): Stored both program instructions and data in the same memory.',
          'UNIVAC I (1951): First commercially delivered electronic computer for business and census data.',
        ],
      },
      {
        title: '3. First Generation Computers (1940–1956)',
        explanation:
          'First-generation computers used thousands of fragile glass vacuum tubes as switching elements and magnetic drums for memory. They were programmed directly in binary machine language (0s and 1s) using punched cards and paper tape. Because vacuum tubes consumed massive electricity and generated intense heat, these machines filled entire rooms and required heavy air-conditioning. Examples: ENIAC, EDVAC, UNIVAC I.',
      },
      {
        title: '4. Second Generation Computers (1956–1963)',
        explanation:
          'Second-generation machines replaced vacuum tubes with solid-state transistors, which were smaller, faster, cheaper, and far more reliable. Magnetic core memory replaced drums, and magnetic tapes/disks enabled secondary storage. Programmers moved from raw binary to Assembly language and early high-level languages like FORTRAN and COBOL. Examples: IBM 1401, CDC 1604.',
      },
      {
        title: '5. Third Generation Computers (1964–1971)',
        explanation:
          'Third-generation computers introduced Integrated Circuits (ICs), packing hundreds of transistors onto a single tiny silicon chip. Keyboards and monitors replaced punched cards for user interaction, and early Operating Systems allowed multiprogramming (running multiple jobs in memory). Examples: IBM System/360, PDP-8.',
      },
      {
        title: '6. Fourth Generation Computers (1971–Present)',
        explanation:
          'Fourth-generation systems use Microprocessors built with VLSI (Very Large Scale Integration), placing millions to billions of transistors—an entire CPU—on one silicon chip. This breakthrough created Personal Computers (PCs), laptops, Graphical User Interfaces (GUIs), mice, high-speed semiconductor RAM, LAN/Internet networking, and modern languages (C, C++, Java, Python). Examples: Intel 4004, IBM PC, Apple Mac.',
      },
      {
        title: '7. Fifth Generation Computers (Present & Beyond)',
        explanation:
          'Fifth-generation computing focuses on ULSI (Ultra Large Scale Integration), massive parallel processing, Artificial Intelligence (AI), Machine Learning, natural language interfaces, voice/image recognition, and emerging quantum computing research so systems can reason and learn from experience.',
      },
    ],
    tables: [
      {
        caption: 'Comparison of the Five Generations of Computers',
        headers: ['Generation', 'Core Technology', 'Memory & I/O', 'Language', 'Examples'],
        rows: [
          ['First (1940–56)', 'Vacuum Tubes', 'Magnetic drum, punched cards', 'Machine Language (0/1)', 'ENIAC, EDVAC, UNIVAC'],
          ['Second (1956–63)', 'Transistors', 'Magnetic core, mag. tape', 'Assembly, FORTRAN, COBOL', 'IBM 1401, CDC 1604'],
          ['Third (1964–71)', 'Integrated Circuits (IC)', 'Magnetic disk, keyboard/monitor', 'High-Level (BASIC, C)', 'IBM System/360, PDP-8'],
          ['Fourth (1971–Present)', 'Microprocessor (VLSI)', 'Semiconductor RAM, SSD/HDD, GUI', 'C++, Java, Python, SQL', 'Intel 4004, IBM PC, Mac'],
          ['Fifth (Present+)', 'ULSI, Parallel & AI', 'High-speed NVMe, Cloud, Voice/Touch', 'Natural Language, AI/ML', 'AI Clusters, Quantum'],
        ],
      },
    ],
    analogy:
      'Computer generations are like home lighting—evolving from smoky oil lamps to bulbs, tube lights, and tiny bright LEDs that use far less space and electricity.',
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
        'Characteristics of a Computer',
        'Evolution of Computing Devices',
        'First to Fifth Generation Computers',
        'Comparison of Generations',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Generation comparison table.',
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
      'Computers are classified by their operating principle (how they represent data), their purpose (general vs special), and their physical size and processing power—spanning pocket smartphones to room-sized supercomputers.',
    internalSubtopics: [
      {
        title: '1. Classification by Operating Principle (Signal Type)',
        explanation:
          'Analog Computers measure continuous physical quantities such as voltage, pressure, or temperature (e.g., analog speedometer, ECG). Digital Computers process discrete binary digits (0 and 1) with high precision and programmability (e.g., PCs, servers). Hybrid Computers combine analog measurement speed with digital accuracy (e.g., ICU patient monitors, aircraft flight simulators).',
      },
      {
        title: '2. Microcomputers & Individual Devices',
        explanation:
          'Built around a single microprocessor chip for one user at a time. Common forms include Desktop PCs (stationary office/home units), Workstations (high-CPU/GPU systems for CAD and 3D rendering), Laptops/Notebooks (portable clamshell computers), Tablets, and Smartphones.',
      },
      {
        title: '3. Minicomputers (Midrange Servers)',
        explanation:
          'Mid-sized multi-user computers sitting between microcomputers and mainframes. They support dozens of simultaneous users for departmental databases, university labs, and small-business accounting.',
      },
      {
        title: '4. Mainframe Computers',
        explanation:
          'Large, fault-tolerant enterprise systems engineered for massive input/output throughput. Mainframes process millions of financial or reservation transactions per second for thousands of concurrent users in banks, airlines, and insurance companies.',
      },
      {
        title: '5. Supercomputers',
        explanation:
          'The fastest, most powerful computers on Earth (performance measured in FLOPS — Floating-Point Operations Per Second). Supercomputers link thousands of parallel processors to solve massive scientific models such as weather forecasting, climate simulation, genomics, and nuclear research (e.g., India’s PARAM series, Frontier).',
      },
      {
        title: '6. Applications of Computers in Society',
        explanation: 'Computers have become essential infrastructure across every modern domain:',
        points: [
          'Education: Smart classrooms, LMS portals, virtual laboratories, and online examinations.',
          'Business & Banking: Payroll, inventory, ATM networks, UPI/online banking, and e-commerce.',
          'Healthcare: Electronic Health Records (EHR), MRI/CT scan imaging, robotic surgery, and telemedicine.',
          'Government (e-Governance): Digital identity, online tax filing, passport/citizen portals, and traffic control.',
          'Science & Industry: CAD/CAM manufacturing, robotics, space telemetry, and weather modeling.',
        ],
      },
    ],
    analogy:
      'Classifying computers is like classifying vehicles—from bicycles and cars for one person (microcomputers) to buses (mainframes) and rocket boosters (supercomputers).',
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
        'Analog, Digital & Hybrid Computers',
        'Microcomputers & Workstations',
        'Minicomputers, Mainframes & Supercomputers',
        'Applications in Society',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Classification hierarchy and comparison.',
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
      'An Operating System (OS) is the master system software that acts as an intermediary between computer hardware and users, managing hardware resources fairly and providing a stable platform to run application software.',
    internalSubtopics: [
      {
        title: '1. Process Management',
        explanation:
          'A program in execution is called a process. The OS creates and terminates processes, assigns CPU time using scheduling algorithms (such as FCFS, Shortest Job First, Priority, and Round Robin), handles multitasking context switches, and prevents deadlocks between competing programs.',
      },
      {
        title: '2. Memory Management',
        explanation:
          'The OS tracks which bytes of primary memory (RAM) are free or occupied, allocates memory when programs launch, isolates each program’s memory space for safety, deallocates memory when closed, and implements Virtual Memory (using disk swap space when RAM fills up).',
      },
      {
        title: '3. File Management',
        explanation:
          'The OS organizes secondary storage into named files and hierarchical folders (directories). It maintains file metadata (size, type, creation date), manages free disk blocks, and enforces read/write/execute permissions.',
      },
      {
        title: '4. Device (I/O) Management',
        explanation:
          'The OS communicates with keyboards, printers, disks, and USB devices through specialized Device Drivers. It handles buffering, caching, and spooling (queuing print jobs so the CPU stays free).',
      },
      {
        title: '5. Security & User Interface',
        explanation:
          'The OS protects system integrity through user authentication (passwords, PINs, biometrics) and file access control, while providing either a Graphical User Interface (GUI) or Command-Line Interface (CLI) for human interaction.',
      },
      {
        title: '6. Types of Operating Systems',
        explanation: 'Different OS architectures are designed for different computing environments:',
        points: [
          'Batch OS: Groups similar non-interactive jobs together and runs them sequentially.',
          'Multiprogramming OS: Keeps multiple programs in RAM simultaneously so the CPU never sits idle during I/O waits.',
          'Time-Sharing / Multitasking OS: Rapidly switches small CPU time slices among active users/apps for interactive responsiveness.',
          'Multiprocessing OS: Uses two or more CPUs/cores in parallel to run multiple instructions simultaneously.',
          'Real-Time OS (RTOS): Guarantees strict deadline-bound responses for embedded control (airbags, medical monitors, robotics).',
          'Distributed & Network OS: Connects multiple networked computers to share files, printers, or act as a single cluster.',
        ],
      },
      {
        title: '7. Popular Operating System Examples',
        explanation:
          'Desktop/Server OSes include Microsoft Windows, Linux (Ubuntu, Fedora, Red Hat), macOS, and UNIX. Mobile OSes include Google Android and Apple iOS.',
      },
    ],
    diagramIds: ['os-architecture'],
    analogy:
      'An Operating System is like a restaurant manager who assigns tables (memory), schedules chefs (CPU), tracks orders (files), and greets customers (user interface).',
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
        'Process, Memory, File, Device & Security Management',
        'Types of Operating Systems',
        'Popular OS Examples',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'OS layered structure diagram.',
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
      'Booting (from "bootstrapping") is the automated startup sequence that tests essential hardware and loads the Operating System kernel from secondary storage (SSD/HDD) into primary memory (RAM) so the computer becomes ready for use.',
    internalSubtopics: [
      {
        title: '1. Role of BIOS / UEFI & Bootstrap Loader',
        explanation:
          'Because RAM is volatile and empty when power turns on, the CPU starts executing permanent startup firmware stored in ROM/flash—historically BIOS (Basic Input/Output System) and on modern PCs UEFI (Unified Extensible Firmware Interface). This firmware locates the bootloader program on disk.',
      },
      {
        title: '2. Step-by-Step Booting Sequence',
        explanation: 'Every computer startup follows five orderly stages:',
        points: [
          'Step 1 — Power On: Pressing the power button supplies regulated DC power to the motherboard and resets CPU registers.',
          'Step 2 — BIOS/UEFI Execution: The CPU reads the firmware start address and runs initialization code.',
          'Step 3 — POST (Power-On Self-Test): Firmware checks RAM, CPU, graphics adapter, keyboard, and storage drives; beeps or shows errors if hardware fails.',
          'Step 4 — Boot Device & MBR/GPT Lookup: Firmware checks the configured boot order (SSD, USB, DVD) and loads the Master Boot Record (MBR) or EFI boot partition.',
          'Step 5 — OS Kernel Loading: The bootloader (Windows Boot Manager or Linux GRUB) loads the OS kernel into RAM, starts system services/drivers, and displays the login screen.',
        ],
      },
      {
        title: '3. Cold Booting (Hard Boot)',
        explanation:
          'Cold booting means starting a computer from a completely powered-off state by pressing the physical power button. It resets all hardware components, clears RAM completely, and executes the full POST diagnostic sequence.',
      },
      {
        title: '4. Warm Booting (Soft Boot)',
        explanation:
          'Warm booting means restarting an already powered-on computer using the OS Restart button or Ctrl+Alt+Del without cutting electrical power. It reloads the OS kernel cleanly to clear stuck software or apply updates while skipping full power-on hardware initialization.',
      },
    ],
    tables: [
      {
        caption: 'Cold Booting vs Warm Booting',
        headers: ['Basis', 'Cold Booting (Hard Boot)', 'Warm Booting (Soft Boot)'],
        rows: [
          ['Initial State', 'Computer is completely powered OFF', 'Computer is already powered ON'],
          ['Trigger', 'Pressing physical power button', 'Selecting Restart in OS or Ctrl+Alt+Del'],
          ['POST Check', 'Full hardware Power-On Self-Test executes', 'Full power-on hardware check is skipped'],
          ['Speed & Purpose', 'Slightly slower; used when starting fresh', 'Faster; used after software/driver updates'],
        ],
      },
    ],
    diagramIds: ['booting-sequence'],
    analogy:
      'Booting is like waking up in the morning—first you open your eyes and check everything works (POST), then you get dressed and start your daily routine (loading the OS).',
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
        'BIOS / UEFI & Bootstrap Loader',
        'Step-by-Step Booting Sequence',
        'Cold Booting vs Warm Booting',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Boot sequence flowchart and Cold vs Warm comparison table.',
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
      'Operating systems are broadly grouped into Microsoft Windows (the dominant desktop GUI OS) and Non-Windows OSes (such as MS-DOS, Linux, UNIX, macOS, Android, and iOS), offering either Graphical (GUI) or Command-Line (CLI) control.',
    internalSubtopics: [
      {
        title: '1. GUI vs CLI User Interfaces',
        explanation:
          'A Graphical User Interface (GUI) uses windows, icons, menus, and a mouse pointer (WIMP), making it intuitive for beginners while using more RAM. A Command-Line Interface (CLI) requires typing text commands; it uses minimal memory and excels at scripting, automation, and remote server administration.',
      },
      {
        title: '2. Windows OS Fundamentals',
        explanation:
          'Microsoft Windows is a multitasking, plug-and-play desktop OS organized around the Desktop, Start Menu, Taskbar, File Explorer (hierarchical directories under drive letters like C:\\ and D:\\), Settings/Control Panel, and Task Manager for monitoring running processes and CPU/RAM usage.',
      },
      {
        title: '3. Non-Windows Operating Systems',
        explanation: 'Major non-Windows platforms serve specialized desktop, server, and mobile needs:',
        points: [
          'MS-DOS: Legacy single-user, single-tasking CLI operating system.',
          'UNIX & Linux: Multi-user, multitasking, POSIX-compliant systems dominant on web servers, cloud VMs, and supercomputers.',
          'macOS: Apple’s UNIX-based GUI operating system tailored for Apple hardware.',
          'Android & iOS: Touch-optimized mobile OSes (Android is Linux-kernel based).',
        ],
      },
      {
        title: '4. Essential Windows CMD & Linux Shell Commands',
        explanation:
          'Exam questions frequently ask for basic file and directory commands across Windows/DOS Command Prompt (CMD) and Linux Bash:',
      },
    ],
    tables: [
      {
        caption: 'Basic Windows / DOS (CMD) vs Linux Shell Commands',
        headers: ['Operation', 'Windows / DOS (CMD)', 'Linux Shell (Bash)'],
        rows: [
          ['List files and folders', 'dir', 'ls'],
          ['Change current folder', 'cd foldername', 'cd foldername'],
          ['Print current folder path', 'cd', 'pwd'],
          ['Create a new folder', 'md foldername (or mkdir)', 'mkdir foldername'],
          ['Delete an empty folder', 'rd foldername (or rmdir)', 'rmdir foldername'],
          ['Copy a file', 'copy source dest', 'cp source dest'],
          ['Move or rename a file', 'move / ren', 'mv source dest'],
          ['Delete a file', 'del filename', 'rm filename'],
          ['Clear terminal screen', 'cls', 'clear'],
        ],
      },
    ],
    analogy:
      'Using a GUI OS like Windows is like ordering food from picture menus on a screen, while using a CLI like DOS or Linux terminal is like typing your exact order directly to the chef.',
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
        'Windows OS Fundamentals',
        'Non-Windows OS Overview',
        'Basic DOS/Windows & Linux Commands',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Windows vs Linux/DOS command reference table.',
      needsExternalResearch: true,
      externalResearchScope: 'Standard basic Windows CMD and Linux shell commands.',
    },
  },
];
