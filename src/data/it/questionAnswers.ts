import type { ITTopicQuestions } from '../../types/syllabus';

export const IT_QUESTION_ANSWERS: ITTopicQuestions[] = [
  // SECTION A — Computer Basics & Operating Systems (Topics 1–5)
  {
    topicId: 'intro-evolution-generations',
    topicOrder: 1,
    topicTitle: 'Introduction, Evolution and Generations of Computers',
    sectionId: 'section-a',
    questions: [
      {
        id: 'qa-1-1',
        question: 'Explain the five generations of computers with their core hardware technologies, languages, and examples.',
        marks: '10–15 Marks',
        answer: [
          '1. First Generation (1940–1956): Built using thousands of vacuum tubes for circuitry and magnetic drums for memory. Programmed in binary machine language (0s and 1s). They were room-sized, consumed huge electricity, generated intense heat, and solved one problem at a time. Examples: ENIAC, EDVAC, UNIVAC I.',
          '2. Second Generation (1956–1963): Vacuum tubes were replaced by transistors, making computers smaller, faster, cheaper, and more reliable. Magnetic core memory and magnetic tapes were introduced, along with Assembly language and early high-level languages like FORTRAN and COBOL. Examples: IBM 1401, CDC 1604.',
          '3. Third Generation (1964–1971): Used Integrated Circuits (ICs) packing many transistors onto a single silicon chip. Users interacted via keyboards and monitors running early Operating Systems that supported multiprogramming. Examples: IBM System/360, PDP-8.',
          '4. Fourth Generation (1971–Present): Introduced the Microprocessor using VLSI (Very Large Scale Integration), placing an entire CPU on one chip. Led to Personal Computers (PCs), GUIs, mice, networking, and modern languages like C, C++, Java, and Python. Examples: Intel 4004, IBM PC, Apple Mac.',
          '5. Fifth Generation (Present & Future): Based on ULSI (Ultra Large Scale Integration), parallel processing, Artificial Intelligence (AI), Machine Learning, natural language processing, and quantum computing research.',
        ],
      },
      {
        id: 'qa-1-2',
        question: 'Describe the main characteristics of a computer and explain the Stored-Program Concept.',
        marks: '5–10 Marks',
        answer: [
          'Key Characteristics: (1) Speed: executes billions of instructions per second; (2) Accuracy: performs error-free calculations given valid input (GIGO — Garbage In, Garbage Out); (3) Diligence: never tires or loses focus during repetitive work; (4) Versatility: handles accounting, graphics, science, and communication; (5) Storage: retains vast data reliably in primary and secondary memory.',
          'Stored-Program Concept: Proposed by John von Neumann, it stores both program instructions and data together in the same primary memory (RAM), allowing the CPU to fetch, decode, and execute instructions automatically without manual rewiring.',
        ],
      },
    ],
  },
  {
    topicId: 'classification-applications',
    topicOrder: 2,
    topicTitle: 'Classification and Applications of Computers',
    sectionId: 'section-a',
    questions: [
      {
        id: 'qa-2-1',
        question: 'Classify computers based on size and processing power, and compare Mainframes with Supercomputers.',
        marks: '10–15 Marks',
        answer: [
          '1. Microcomputers (Personal Computers): Built around a single microprocessor for one user—includes Desktops, Workstations, Laptops, Tablets, and Smartphones.',
          '2. Minicomputers (Midrange Servers): Multi-user systems supporting dozens of simultaneous users in small organizations or departments.',
          '3. Mainframe Computers: Large, fault-tolerant enterprise systems capable of processing millions of transactions daily for thousands of concurrent users (used in banking, railways, and insurance).',
          '4. Supercomputers: The fastest computers on Earth (measured in FLOPS) using thousands of parallel processors for heavy scientific computation such as weather forecasting, climate modeling, and nuclear simulation (e.g., PARAM, Frontier).',
          'Comparison: Mainframes optimize high-volume I/O and concurrent multi-user transactions, whereas Supercomputers optimize raw mathematical speed on a single massive scientific problem.',
        ],
      },
      {
        id: 'qa-2-2',
        question: 'Differentiate between Analog, Digital, and Hybrid computers with examples.',
        marks: '5 Marks',
        answer: [
          'Analog Computers process continuous physical quantities like voltage or temperature (e.g., analog speedometer). Digital Computers process discrete binary digits 0 and 1 with high precision (e.g., laptops, servers). Hybrid Computers combine analog measurement with digital processing (e.g., hospital ICU monitors and flight simulators).',
        ],
      },
    ],
  },
  {
    topicId: 'os-functions-types',
    topicOrder: 3,
    topicTitle: 'Operating System: Functions and Types',
    sectionId: 'section-a',
    questions: [
      {
        id: 'qa-3-1',
        question: 'Define an Operating System and explain its major functions in detail.',
        marks: '10–15 Marks',
        answer: [
          'Definition: An Operating System (OS) is system software that acts as an intermediary between computer hardware and end users, managing hardware resources and providing a stable environment for application programs.',
          '1. Process Management: Creates, schedules (FCFS, Round Robin, Priority), synchronizes, and terminates running programs (processes) while sharing CPU time.',
          '2. Memory Management: Tracks free and allocated RAM, assigns memory to active processes, protects process spaces, and implements Virtual Memory.',
          '3. File Management: Organizes data into files and hierarchical directories, manages disk blocks, and enforces read/write permissions.',
          '4. Device Management: Controls printers, disks, and USB hardware using device drivers, buffers, and spooling.',
          '5. Security & Protection: Authenticates users (passwords/biometrics) and blocks unauthorized access.',
          '6. User Interface: Offers a Graphical User Interface (GUI) or Command-Line Interface (CLI).',
        ],
      },
      {
        id: 'qa-3-2',
        question: 'Explain the different types of Operating Systems.',
        marks: '10 Marks',
        answer: [
          '1. Batch OS: Collects similar non-interactive jobs in batches and runs them sequentially.',
          '2. Multiprogramming OS: Holds multiple programs in RAM; when one waits for I/O, the CPU switches to another.',
          '3. Time-Sharing / Multitasking OS: Rapidly switches CPU time slices among active tasks so multiple users/apps run interactively (Windows, Linux, macOS).',
          '4. Multiprocessing OS: Uses two or more CPUs/cores simultaneously for parallel execution.',
          '5. Real-Time OS (RTOS): Guarantees responses within strict time deadlines (hard RTOS in airbags/avionics; soft RTOS in multimedia).',
          '6. Distributed & Network OS: Coordinates multiple networked machines to share resources or operate as one unified system.',
        ],
      },
    ],
  },
  {
    topicId: 'booting-process-types',
    topicOrder: 4,
    topicTitle: 'Booting Process and Types of Booting',
    sectionId: 'section-a',
    questions: [
      {
        id: 'qa-4-1',
        question: 'What is booting? Explain the step-by-step booting process and differentiate between Cold and Warm booting.',
        marks: '10 Marks',
        answer: [
          'Definition: Booting is the startup sequence that checks hardware and loads the Operating System kernel from secondary storage into RAM when a computer turns on or restarts.',
          'Steps: (1) Power On sends electricity to motherboard/CPU; (2) BIOS or UEFI firmware runs from ROM; (3) POST (Power-On Self-Test) checks RAM, CPU, keyboard, and drives; (4) Firmware reads the MBR/EFI partition on the boot drive; (5) The Bootloader (Windows Boot Manager / GRUB) loads the OS kernel into RAM and starts user login.',
          'Cold Booting starts a completely powered-off machine via the power button and performs a full hardware POST. Warm Booting restarts an already running computer via OS Restart or Ctrl+Alt+Del without cutting power.',
        ],
      },
    ],
  },
  {
    topicId: 'windows-non-windows-os',
    topicOrder: 5,
    topicTitle: 'Windows and Non-Windows OS: Fundamentals and Basic Commands',
    sectionId: 'section-a',
    questions: [
      {
        id: 'qa-5-1',
        question: 'Compare Windows and Non-Windows operating systems, and list five basic CLI commands in DOS/Windows and Linux.',
        marks: '10 Marks',
        answer: [
          'Windows OS provides a user-friendly desktop GUI (Desktop, Taskbar, File Explorer, Control Panel, Task Manager) widely used on personal PCs. Non-Windows OSes include MS-DOS (single-user CLI), UNIX/Linux (multi-user open-source CLI/GUI servers and desktops), macOS (Apple desktop OS), and Android/iOS (mobile OS).',
          'Basic Commands: (1) List files: dir (CMD) / ls (Linux); (2) Change folder: cd (both); (3) Create folder: md or mkdir (CMD) / mkdir (Linux); (4) Copy file: copy (CMD) / cp (Linux); (5) Delete file: del (CMD) / rm (Linux).',
        ],
      },
    ],
  },

  // SECTION B — Computer Organization & IT Basics (Topics 6–12)
  {
    topicId: 'basic-computer-organization',
    topicOrder: 6,
    topicTitle: 'Basic Computer Organization and Architecture',
    sectionId: 'section-b',
    questions: [
      {
        id: 'qa-6-1',
        question: 'Explain the Von Neumann basic computer organization with its five functional units and system buses.',
        marks: '10–15 Marks',
        answer: [
          'A computer following Von Neumann architecture is organized into five functional units: (1) Input Unit: reads raw data and converts it to binary; (2) Memory Unit: stores data and instructions together; (3) ALU: performs arithmetic and logical operations; (4) Control Unit: fetches instructions and coordinates all units; (5) Output Unit: converts processed binary results to human-readable form.',
          'System Buses: (1) Data Bus (bidirectional, carries actual data); (2) Address Bus (unidirectional from CPU, selects memory/I/O locations); (3) Control Bus (carries Read, Write, Clock, and Interrupt signals).',
        ],
      },
    ],
  },
  {
    topicId: 'input-output-devices',
    topicOrder: 7,
    topicTitle: 'Input and Output Devices',
    sectionId: 'section-b',
    questions: [
      {
        id: 'qa-7-1',
        question: 'Classify Input and Output devices with examples, and explain OMR, OCR, and MICR.',
        marks: '10–15 Marks',
        answer: [
          'Input Devices feed data into the computer: Keyboards, Pointing devices (Mouse, Touchpad, Trackball, Joystick), Scanners, Optical readers (Barcode, OMR, OCR, MICR), Microphone, and Webcam.',
          'OMR reads shaded exam bubbles; OCR converts printed/scanned text into editable characters; MICR reads magnetic-ink numbers on bank cheques.',
          'Output Devices present results: Soft-copy devices (CRT/LCD/LED Monitors, Speakers, Projectors) and Hard-copy devices (Impact printers like Dot-Matrix; Non-Impact printers like Inkjet and Laser; Plotters for large engineering drawings).',
        ],
      },
    ],
  },
  {
    topicId: 'cpu',
    topicOrder: 8,
    topicTitle: 'CPU (Central Processing Unit)',
    sectionId: 'section-b',
    questions: [
      {
        id: 'qa-8-1',
        question: 'Explain the internal components of a CPU and the four stages of the Instruction (Machine) Cycle.',
        marks: '10–15 Marks',
        answer: [
          'The CPU ("brain of the computer") comprises: (1) ALU (performs arithmetic +, -, ×, ÷ and logical <, >, =, AND, OR operations); (2) Control Unit (fetches, decodes, and directs signals); (3) Registers (high-speed internal storage: Program Counter PC holds next instruction address, Instruction Register IR holds current instruction, MAR holds memory address, MDR holds memory data, Accumulator holds ALU results).',
          'Machine Cycle: (1) Fetch instruction from RAM at PC address; (2) Decode opcode in CU; (3) Execute operation in ALU; (4) Store result back to register or memory.',
        ],
      },
    ],
  },
  {
    topicId: 'memory-organization-storage',
    topicOrder: 9,
    topicTitle: 'Memory Organization and Storage Units',
    sectionId: 'section-b',
    questions: [
      {
        id: 'qa-9-1',
        question: 'Explain the Computer Memory Hierarchy and differentiate between RAM and ROM.',
        marks: '10–15 Marks',
        answer: [
          'Memory Hierarchy balances speed, cost, and capacity from top to bottom: Registers (fastest, inside CPU) → Cache Memory (fast SRAM) → Primary Memory (RAM & ROM) → Secondary Storage (SSD, HDD, Optical).',
          'RAM vs ROM: RAM is volatile read/write working memory holding active programs (SRAM for cache, DRAM for main memory). ROM is non-volatile read-only memory holding permanent boot firmware (Masked ROM, PROM, EPROM, EEPROM/Flash).',
          'Storage Units: 1 Bit (0/1), 4 Bits = 1 Nibble, 8 Bits = 1 Byte, 1,024 Bytes = 1 KB, 1,024 KB = 1 MB, 1,024 MB = 1 GB, 1,024 GB = 1 TB.',
        ],
      },
    ],
  },
  {
    topicId: 'information-storage-processing',
    topicOrder: 10,
    topicTitle: 'Information Storage and Processing',
    sectionId: 'section-b',
    questions: [
      {
        id: 'qa-10-1',
        question: 'Differentiate between Data and Information, explain the Data Processing Cycle, and describe ASCII, EBCDIC, and Unicode.',
        marks: '10 Marks',
        answer: [
          'Data consists of raw unorganized facts (e.g., marks 78, 84, 91), while Information is processed, meaningful output (e.g., Average = 84.33, Pass). The Data Processing Cycle follows four stages: Input → Processing → Output → Storage.',
          'Character Codes: ASCII (7-bit, 128 characters for English text), EBCDIC (8-bit, 256 characters used on IBM mainframes), and Unicode (UTF-8/UTF-16 supporting global scripts, symbols, and emojis).',
        ],
      },
    ],
  },
  {
    topicId: 'components-role-of-it',
    topicOrder: 11,
    topicTitle: 'Components and Role of Information Technology',
    sectionId: 'section-b',
    questions: [
      {
        id: 'qa-11-1',
        question: 'Describe the five core components of Information Technology and its role in modern society.',
        marks: '10 Marks',
        answer: [
          'Five Core Components: (1) Hardware (computers, servers, sensors), (2) Software (OS and applications), (3) Data & Databases (organized records), (4) Networks & Communication (LAN, Internet), and (5) People & Procedures (users, admins, policies).',
          'Role of IT: Powers e-Commerce and banking, digital classrooms and e-Learning, electronic health records and telemedicine, and transparent e-Governance portals.',
        ],
      },
    ],
  },
  {
    topicId: 'it-and-the-internet',
    topicOrder: 12,
    topicTitle: 'Information Technology and the Internet',
    sectionId: 'section-b',
    questions: [
      {
        id: 'qa-12-1',
        question: 'Explain how the Client–Server model works over the Internet and list common Internet access technologies.',
        marks: '5–10 Marks',
        answer: [
          'In the Client–Server model, a client device (browser or mobile app) sends requests over the Internet to a remote server (web, mail, or database server), which processes the request and returns the response.',
          'Access Technologies: Dial-Up, DSL (telephone broadband), Cable, Fiber Optic (FTTH gigabit light pulses), Wi-Fi, 4G/5G cellular, and Satellite Internet.',
        ],
      },
    ],
  },

  // SECTION C — Internet & Emerging IT (Topics 13–19)
  {
    topicId: 'internet-evolution-terminology',
    topicOrder: 13,
    topicTitle: 'Internet Evolution and Basic Internet Terminology',
    sectionId: 'section-c',
    questions: [
      {
        id: 'qa-13-1',
        question: 'Trace the evolution of the Internet and define WWW, URL, DNS, IP Address, and Intranet.',
        marks: '10 Marks',
        answer: [
          'Evolution: Started with ARPANET (1969, packet switching), adopted TCP/IP (1983), expanded via NSFNET (1986), and gained the World Wide Web (HTTP/HTML) invented by Tim Berners-Lee (1989–91).',
          'Terminology: WWW (interlinked web pages running on the Internet); URL (full address of a web resource); IP Address (unique numerical device ID); DNS (translates domain names into IP addresses); Intranet (private internal organizational network).',
        ],
      },
    ],
  },
  {
    topicId: 'data-transmission-networks',
    topicOrder: 14,
    topicTitle: 'Data Transmission Modes and Types of Networks',
    sectionId: 'section-c',
    questions: [
      {
        id: 'qa-14-1',
        question: 'Explain Data Transmission Modes, Network Types (PAN, LAN, MAN, WAN), and Network Topologies.',
        marks: '10–15 Marks',
        answer: [
          'Transmission Modes: Simplex (one-way only, e.g., TV), Half-Duplex (both ways, one at a time, e.g., walkie-talkie), Full-Duplex (both ways simultaneously, e.g., phone call).',
          'Network Types: PAN (~10m personal Bluetooth), LAN (building/campus high-speed), MAN (city-wide), WAN (country/global, e.g., Internet).',
          'Topologies: Bus (single backbone), Star (central switch/hub), Ring (closed loop), and Mesh (interconnected for highest reliability).',
        ],
      },
    ],
  },
  {
    topicId: 'internet-protocols',
    topicOrder: 15,
    topicTitle: 'Internet Protocols',
    sectionId: 'section-c',
    questions: [
      {
        id: 'qa-15-1',
        question: 'Explain the major Internet protocols: TCP, UDP, IP, HTTP/HTTPS, FTP, SMTP, POP3, and IMAP.',
        marks: '10–15 Marks',
        answer: [
          'IP routes packets using IPv4 (32-bit) or IPv6 (128-bit) addresses. TCP provides reliable, connection-oriented ordered delivery with acknowledgments, whereas UDP provides fast, connectionless delivery for live video/gaming.',
          'HTTP/HTTPS transfers web pages (HTTPS adds TLS encryption). FTP uploads/downloads files. SMTP sends outgoing emails, while POP3 (downloads locally) and IMAP (syncs across devices) retrieve incoming emails.',
        ],
      },
    ],
  },
  {
    topicId: 'internet-applications-ethics',
    topicOrder: 16,
    topicTitle: 'Internet Applications and Computer Ethics',
    sectionId: 'section-c',
    questions: [
      {
        id: 'qa-16-1',
        question: 'Discuss major Internet applications and key principles of Computer Ethics.',
        marks: '10 Marks',
        answer: [
          'Applications: Email, search engines, video conferencing, e-learning, e-banking/UPI, e-commerce, cloud storage, and e-governance.',
          'Computer Ethics: Respect personal privacy, avoid software piracy and plagiarism, follow netiquette (no spam/harassment), and guard against cybercrimes such as phishing, malware, and unauthorized hacking.',
        ],
      },
    ],
  },
  {
    topicId: 'ecommerce-edi',
    topicOrder: 17,
    topicTitle: 'E-Commerce and Electronic Data Interchange (EDI)',
    sectionId: 'section-c',
    questions: [
      {
        id: 'qa-17-1',
        question: 'Explain the business models of E-Commerce and the working and benefits of EDI.',
        marks: '10–15 Marks',
        answer: [
          'E-Commerce Models: B2B (Business-to-Business wholesale), B2C (Business-to-Consumer retail like Amazon), C2C (Consumer-to-Consumer like OLX/eBay), and C2B (Consumer-to-Business freelancing).',
          'EDI (Electronic Data Interchange): Standardized computer-to-computer exchange of business documents (orders, invoices) using ANSI X12 or UN/EDIFACT. Benefits: eliminates manual re-typing errors, removes paper costs, and speeds up transactions.',
        ],
      },
    ],
  },
  {
    topicId: 'smart-cards-mobile-comm',
    topicOrder: 18,
    topicTitle: 'Smart Cards and Mobile Communication',
    sectionId: 'section-c',
    questions: [
      {
        id: 'qa-18-1',
        question: 'Explain Smart Cards (Contact vs Contactless) and trace Mobile Communication generations (1G to 5G).',
        marks: '10 Marks',
        answer: [
          'Smart Cards contain an embedded microchip: Contact cards touch metal reader pads (SIM cards, EMV bank cards), while Contactless cards use RFID/NFC radio waves when tapped (Metro cards, tap-to-pay).',
          'Mobile Generations: 1G (analog voice), 2G (digital voice + SMS), 3G (mobile internet + video calls), 4G LTE (high-speed IP broadband), 5G (multi-gigabit speed, ~1 ms latency, massive IoT).',
        ],
      },
    ],
  },
  {
    topicId: 'iptv',
    topicOrder: 19,
    topicTitle: 'Internet Protocol TV (IPTV)',
    sectionId: 'section-c',
    questions: [
      {
        id: 'qa-19-1',
        question: 'What is IPTV? Explain its architecture, three main services, and comparison with traditional TV.',
        marks: '10 Marks',
        answer: [
          'IPTV delivers television and video over managed IP broadband networks instead of cable/satellite RF broadcasts. Architecture: Content Source → Head-End Encoder → IP Core/CDN → Set-Top Box / Smart TV.',
          'Services: Live TV (multicast), Time-Shifted TV (pause/rewind/catch-up), and Video on Demand / VoD (unicast catalog streaming). Unlike one-way cable, IPTV is two-way interactive and sends only the requested channel.',
        ],
      },
    ],
  },

  // SECTION D — Technology & Software Trends (Topics 20–30)
  {
    topicId: 'blockchain-technology',
    topicOrder: 20,
    topicTitle: 'Blockchain Technology',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-20-1',
        question: 'Explain Blockchain Technology, how blocks are linked, its types, and key applications.',
        marks: '10–15 Marks',
        answer: [
          'Blockchain is a decentralized distributed ledger storing verified transactions in cryptographically linked blocks. Each block stores Data, Timestamp, its own Hash, and the Previous Block’s Hash—altering any old block breaks the chain.',
          'Types: Public (Bitcoin, Ethereum), Private (single-organization), and Consortium (group of banks/organizations). Applications: Cryptocurrencies, supply chain tracking, smart contracts, and tamper-proof land/identity records.',
        ],
      },
    ],
  },
  {
    topicId: 'internet-of-things',
    topicOrder: 21,
    topicTitle: 'Internet of Things (IoT)',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-21-1',
        question: 'Define IoT and explain its four-stage architecture, protocols, and applications.',
        marks: '10–15 Marks',
        answer: [
          'IoT connects everyday physical objects embedded with sensors, microcontrollers, and connectivity to exchange data over the Internet.',
          'Four Stages: (1) Sensors & Actuators; (2) Connectivity & Gateways (Wi-Fi, BLE, Zigbee, LoRaWAN, MQTT); (3) Cloud/Edge Processing; (4) User App/Dashboard.',
          'Applications: Smart homes, wearable healthcare monitors, automated smart irrigation, and Industrial IoT (IIoT).',
        ],
      },
    ],
  },
  {
    topicId: 'ai-and-ml',
    topicOrder: 22,
    topicTitle: 'Artificial Intelligence (AI) and Machine Learning (ML)',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-22-1',
        question: 'Define AI and Machine Learning, and explain Supervised, Unsupervised, and Reinforcement Learning.',
        marks: '10–15 Marks',
        answer: [
          'AI enables machines to perform tasks requiring human intelligence (reasoning, vision, language). ML is a subset of AI where models learn patterns from data instead of explicit rules.',
          'ML Types: (1) Supervised Learning trains on labeled input–output pairs (spam detection, price prediction); (2) Unsupervised Learning discovers clusters in unlabeled data; (3) Reinforcement Learning learns via trial-and-error rewards and penalties.',
        ],
      },
    ],
  },
  {
    topicId: 'conversational-interfaces',
    topicOrder: 23,
    topicTitle: 'Conversational Interfaces and Designs',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-23-1',
        question: 'Explain Conversational Interfaces, their working pipeline (ASR, NLU, Dialogue Manager, NLG), and design principles.',
        marks: '10 Marks',
        answer: [
          'Conversational UIs (chatbots and voice assistants) allow natural language interaction. Pipeline: ASR converts voice to text → NLU extracts Intents (user goal) and Entities (parameters) → Dialogue Manager tracks context → NLG/TTS produces the reply.',
          'Design Principles: Maintain context, keep replies concise, handle misunderstandings gracefully with clear fallbacks, and maintain a consistent persona.',
        ],
      },
    ],
  },
  {
    topicId: 'ar-and-vr',
    topicOrder: 24,
    topicTitle: 'Augmented Reality (AR) and Virtual Reality (VR)',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-24-1',
        question: 'Compare Augmented Reality (AR) and Virtual Reality (VR) with hardware and applications.',
        marks: '10 Marks',
        answer: [
          'VR immerses the user inside a 100% synthetic 3D world using a Head-Mounted Display (HMD) and motion tracking (used in flight simulators and surgical training). AR overlays digital 3D objects or text onto the real world via smartphone cameras or AR glasses (used in IKEA furniture preview, navigation, and education).',
        ],
      },
    ],
  },
  {
    topicId: 'cloud-computing',
    topicOrder: 25,
    topicTitle: 'Cloud Computing',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-25-1',
        question: 'Define Cloud Computing and explain its Service Models (IaaS, PaaS, SaaS) and Deployment Models.',
        marks: '10–15 Marks',
        answer: [
          'Cloud Computing delivers servers, storage, databases, and software on-demand over the Internet with pay-as-you-go pricing.',
          'Service Models: IaaS rents virtual hardware/VMs (AWS EC2); PaaS provides runtime and DB tools for developers (Google App Engine); SaaS delivers ready web apps (Gmail, Microsoft 365).',
          'Deployment Models: Public Cloud (shared provider), Private Cloud (single organization), Hybrid Cloud (mix of public + private), Community Cloud (shared by allied institutions).',
        ],
      },
    ],
  },
  {
    topicId: 'linux-open-source',
    topicOrder: 26,
    topicTitle: 'Linux and Open-Source Software',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-26-1',
        question: 'Explain Open-Source Software, common licenses (GPL, MIT), and the architecture of Linux.',
        marks: '10 Marks',
        answer: [
          'Open-Source Software (OSS) publishes source code so anyone can inspect, modify, and share it. GPL requires derivative works to stay open-source, while MIT/Apache are permissive.',
          'Linux Architecture: Hardware → Linux Kernel (manages CPU, RAM, devices, filesystems) → Shell (Bash command interpreter) → User Applications & Distributions (Ubuntu, Fedora, Debian).',
        ],
      },
    ],
  },
  {
    topicId: 'enterprise-software',
    topicOrder: 27,
    topicTitle: 'Enterprise Software',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-27-1',
        question: 'What is Enterprise Software? Explain ERP, CRM, and SCM systems.',
        marks: '10 Marks',
        answer: [
          'Enterprise Software consists of large-scale, scalable, secure suites supporting organization-wide operations.',
          'Categories: ERP (Enterprise Resource Planning — integrates finance, HR, inventory, and manufacturing, e.g., SAP); CRM (Customer Relationship Management — manages sales and support, e.g., Salesforce); SCM (Supply Chain Management — tracks suppliers, logistics, and delivery).',
        ],
      },
    ],
  },
  {
    topicId: 'java-enterprise-software',
    topicOrder: 28,
    topicTitle: 'Java and Enterprise Software',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-28-1',
        question: 'Why is Java widely used in Enterprise Software? Explain JVM and Java EE technologies.',
        marks: '10 Marks',
        answer: [
          'Java provides platform independence ("Write Once, Run Anywhere") via the Java Virtual Machine (JVM), strong OOP, automatic memory management, multithreading, and security.',
          'Enterprise Java (Java EE / Jakarta EE) adds Servlets and JSP for web tiers, JDBC for database connectivity, and EJB / Spring Boot for scalable transaction-safe business logic.',
        ],
      },
    ],
  },
  {
    topicId: 'web-services-soa',
    topicOrder: 29,
    topicTitle: 'Web Services and Service-Oriented Architecture',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-29-1',
        question: 'Explain Service-Oriented Architecture (SOA) and compare SOAP vs REST Web Services.',
        marks: '10–15 Marks',
        answer: [
          'SOA structures software as reusable, loosely coupled services interacting via a Publish–Find–Bind triangle among Service Provider, Service Registry, and Service Consumer.',
          'SOAP vs REST: SOAP uses strict XML envelopes and WSDL contracts (heavy, enterprise security), whereas REST uses lightweight HTTP methods (GET, POST, PUT, DELETE) with JSON (fast, dominant in web/mobile APIs).',
        ],
      },
    ],
  },
  {
    topicId: 'software-outsourcing',
    topicOrder: 30,
    topicTitle: 'Software Outsourcing',
    sectionId: 'section-d',
    questions: [
      {
        id: 'qa-30-1',
        question: 'Explain Software Outsourcing, its location models (Onshore, Nearshore, Offshore), advantages, and risks.',
        marks: '10 Marks',
        answer: [
          'Software Outsourcing hires external vendors to build or maintain software. Location Models: Onshore (same country), Nearshore (neighboring country), Offshore (distant country for lower cost and 24-hour cycles).',
          'Advantages: Cost savings, specialized talent, faster delivery. Risks: Communication/time-zone gaps and IP security (managed via clear SLAs and NDAs).',
        ],
      },
    ],
  },
];
