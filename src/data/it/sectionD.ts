import type { ITTopic } from '../../types/syllabus';

export const IT_SECTION_D_TOPICS: ITTopic[] = [
  {
    id: 'blockchain-technology',
    sectionId: 'section-d',
    order: 20,
    orderInSection: 1,
    title: 'Blockchain Technology',
    contentStatus: 'populated',
    definition:
      'Blockchain is a decentralized, distributed digital ledger that records transactions across many computers in cryptographically linked blocks, making past records tamper-resistant and transparent without needing a central authority.',
    workingPrinciple:
      '1. A transaction is requested and broadcast to a peer-to-peer (P2P) network of nodes.\n2. Nodes validate the transaction using a Consensus Mechanism (such as Proof of Work or Proof of Stake).\n3. Verified transactions are bundled into a Block containing Data, Timestamp, its own cryptographic Hash, and the Previous Block’s Hash.\n4. Because each block contains the previous block’s hash, altering any past block breaks the chain and is immediately rejected by the network.',
    classificationsOrTypes: [
      {
        name: 'Public Blockchain',
        description: 'Open to anyone to read, transact, and validate (e.g., Bitcoin, Ethereum).',
      },
      {
        name: 'Private Blockchain',
        description: 'Permissioned network controlled by a single organization for internal auditing.',
      },
      {
        name: 'Consortium / Hybrid Blockchain',
        description: 'Governed by a group of organizations (e.g., banks settling interbank transfers).',
      },
    ],
    characteristicsOrFunctions: [
      'Decentralization: No single central server or bank controls the ledger.',
      'Immutability: Once recorded and confirmed, data cannot be silently altered.',
      'Transparency & Security: Cryptographic hashing protects integrity.',
    ],
    applications: [
      'Cryptocurrencies (Bitcoin, Ethereum) and cross-border payments.',
      'Supply chain tracking (verifying authenticity of food or medicines).',
      'Smart Contracts (self-executing code when conditions are met) and digital land/identity records.',
    ],
    diagramIds: ['blockchain-structure'],
    analogy:
      'A blockchain is like a shared glass notebook where every page is sealed with a unique fingerprint of the previous page—if anyone tries to erase a line, every page after it stops matching.',
    examQuestions: [
      {
        question: 'Why is data stored in a Blockchain considered immutable?',
        answer:
          'Each block stores the cryptographic hash of the previous block. Changing data in an older block changes its hash, which breaks the link to all subsequent blocks and is rejected by the network.',
      },
    ],
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Definition & Structure of a Block (Data, Hash, Previous Block Hash, Timestamp)',
        'Working Principle (Decentralized Ledger, Cryptographic Hashing, Consensus Mechanisms: PoW / PoS)',
        'Types of Blockchains (Public, Private, Consortium, Hybrid)',
        'Characteristics (Immutability, Transparency, Decentralization) & Applications (Cryptocurrency, Supply Chain, Smart Contracts)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Linked blocks hash chain diagram and Public vs Private blockchain table.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material for Blockchain fundamentals, consensus, types, and applications.',
    },
  },
  {
    id: 'internet-of-things',
    sectionId: 'section-d',
    order: 21,
    orderInSection: 2,
    title: 'Internet of Things (IoT)',
    contentStatus: 'populated',
    definition:
      'The Internet of Things (IoT) is a network of physical everyday objects ("things") embedded with sensors, microcontrollers, software, and network connectivity that collect and exchange data over the Internet automatically.',
    internalSubtopics: [
      {
        title: 'Four-Stage IoT Architecture',
        explanation: 'An IoT system connects physical environments to cloud intelligence:',
        points: [
          '1. Sensors & Actuators: Sensors measure physical data (temperature, motion, heart rate); actuators perform physical actions (turn on a fan, lock a door).',
          '2. Connectivity & Gateways: Transmit data via Wi-Fi, Bluetooth/BLE, Zigbee, LoRaWAN, or 4G/5G using lightweight protocols like MQTT.',
          '3. Cloud / Edge Processing: Analyzes incoming sensor streams, triggers alerts, and stores history.',
          '4. User Application: Mobile apps or dashboards display status and let users control devices remotely.',
        ],
      },
    ],
    applications: [
      'Smart Homes: Smart thermostats, voice-controlled lights, CCTV security cameras.',
      'Healthcare (IoMT): Wearable fitness trackers, remote ECG/glucose monitors.',
      'Smart Agriculture: Automated soil-moisture irrigation and weather sensors.',
      'Industrial IoT (IIoT) & Smart Cities: Predictive machine maintenance, smart traffic lights, smart power grids.',
    ],
    diagramIds: ['iot-architecture'],
    analogy:
      'IoT is like giving everyday objects eyes, ears, and a phone so your air conditioner or watch can report readings and act automatically without you pressing buttons.',
    examQuestions: [
      {
        question: 'Explain the four main layers/stages of an IoT system.',
        answer:
          '(1) Sensors/Actuators (sense environment and act), (2) Network/Gateway (Wi-Fi/BLE/MQTT sends data), (3) Cloud Processing (analyzes data), and (4) User Application (dashboard/mobile control).',
      },
    ],
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Definition & Core Concept of IoT',
        'IoT Architecture & Components (Sensors/Actuators, Connectivity/Gateways, Cloud Processing, User Interface)',
        'Communication Protocols (Wi-Fi, Bluetooth/BLE, Zigbee, LoRaWAN, MQTT)',
        'Applications (Smart Homes, Healthcare, Agriculture, Industrial IoT / IIoT) & Security Challenges',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: '4-stage IoT architecture block diagram.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material for IoT architecture, sensors, protocols, and real-world applications.',
    },
  },
  {
    id: 'ai-and-ml',
    sectionId: 'section-d',
    order: 22,
    orderInSection: 3,
    title: 'Artificial Intelligence (AI) and Machine Learning (ML)',
    contentStatus: 'populated',
    definition:
      'Artificial Intelligence (AI) is the branch of computer science that builds machines capable of performing tasks that normally require human intelligence (such as reasoning, language understanding, and vision). Machine Learning (ML) is a subset of AI in which algorithms learn patterns from data rather than following hard-coded rules.',
    internalSubtopics: [
      {
        title: 'AI Classifications',
        explanation: 'AI is commonly categorized by capability:',
        points: [
          'Narrow / Weak AI: Designed for one specific task (spam filtering, voice assistants, chess engines).',
          'General / Strong AI (AGI): Theoretical AI capable of performing any intellectual task a human can.',
        ],
      },
      {
        title: 'Machine Learning Paradigms & Deep Learning',
        explanation: 'ML algorithms learn in three primary ways, with Deep Learning using multi-layered neural networks:',
        points: [
          'Supervised Learning: Trains on labeled input–output pairs to predict categories or numbers (e.g., email spam detection, house price prediction).',
          'Unsupervised Learning: Finds hidden patterns or clusters in unlabeled data (e.g., customer segmentation).',
          'Reinforcement Learning: Learns optimal actions through trial-and-error rewards and penalties (e.g., game-playing bots, robotics).',
        ],
      },
    ],
    applications: [
      'Natural Language Processing (NLP): Translation, chatbots, and voice assistants.',
      'Computer Vision: Face unlock, medical X-ray analysis, and self-driving cars.',
      'Recommendation Systems: YouTube, Netflix, and e-commerce product suggestions.',
    ],
    analogy:
      'Traditional programming is following a fixed recipe book, whereas Machine Learning is tasting hundreds of dishes and figuring out the recipe patterns yourself.',
    examQuestions: [
      {
        question: 'Differentiate between Supervised, Unsupervised, and Reinforcement Learning.',
        answer:
          'Supervised learning uses labeled examples (input + correct answer); Unsupervised learning finds clusters in unlabeled data; Reinforcement learning learns by receiving rewards or penalties for actions.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 13 (PDF p. 359: 5th Generation / AI language mention); ML not covered.',
      ],
      internalSubtopics: [
        'Definition & Scope of Artificial Intelligence (Narrow/Weak AI vs General/Strong AI)',
        'Machine Learning: How Models Learn from Data',
        'Types of ML (Supervised, Unsupervised, Reinforcement Learning) & Deep Learning Overview',
        'Real-World Applications (NLP, Computer Vision, Recommendation Systems, Autonomous Systems)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'AI > ML > Deep Learning nested diagram and Supervised vs Unsupervised vs Reinforcement table.',
      needsExternalResearch: true,
      externalResearchScope: 'AI classifications, ML learning paradigms, and applications.',
    },
  },
  {
    id: 'conversational-interfaces',
    sectionId: 'section-d',
    order: 23,
    orderInSection: 4,
    title: 'Conversational Interfaces and Designs',
    contentStatus: 'populated',
    definition:
      'A Conversational User Interface (CUI) lets users interact with software using natural human language—either typed text (chatbots) or spoken voice (voice assistants)—instead of clicking menus and buttons.',
    workingPrinciple:
      '1. Speech-to-Text / ASR (for voice): Converts spoken audio into text.\n2. Natural Language Understanding (NLU): Identifies the user’s Intent (what they want) and Entities (key details like date or city).\n3. Dialogue Manager: Tracks conversation context and decides the next response or backend action.\n4. Natural Language Generation (NLG) & TTS: Formats a clear reply as text or synthesized speech.',
    characteristicsOrFunctions: [
      'Context Awareness: Remembers earlier turns in the conversation.',
      'Clear Fallback & Error Handling: Politely clarifies when a request is ambiguous.',
      'Concise Turn-Taking: Keeps replies short, natural, and easy to scan or hear.',
      'Consistent Persona: Matches the tone of the brand or service.',
    ],
    applications: [
      '24/7 customer support chatbots on banking and e-commerce sites.',
      'Smart voice assistants (Siri, Alexa, Google Assistant) for hands-free control and accessibility.',
    ],
    analogy:
      'A conversational interface is like talking to a helpful store clerk instead of searching through dozens of aisles and signs yourself.',
    examQuestions: [
      {
        question: 'What are Intents and Entities in a Conversational Interface?',
        answer:
          'An Intent is the user’s goal (e.g., "Book a flight"), while Entities are the specific parameters needed to fulfill it (e.g., source city, destination, date).',
      },
    ],
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Definition & Types (Text-Based Chatbots vs Voice Assistants)',
        'Working Architecture (ASR, NLU — Intents & Entities, Dialogue Manager, NLG, TTS)',
        'Conversational Design Principles (Context, Turn-Taking, Fallback Handling, Persona, Conciseness)',
        'Applications & Limitations (Customer Support, Accessibility, Smart Speakers)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Conversational pipeline diagram (User → NLU → Dialogue Manager → Response).',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material for Conversational UI, NLP/NLU pipeline, and design principles.',
    },
  },
  {
    id: 'ar-and-vr',
    sectionId: 'section-d',
    order: 24,
    orderInSection: 5,
    title: 'Augmented Reality (AR) and Virtual Reality (VR)',
    contentStatus: 'populated',
    definition:
      'Virtual Reality (VR) places the user inside a completely computer-generated 3D environment using a headset, whereas Augmented Reality (AR) overlays digital 3D objects, text, or graphics onto the user’s real-world view.',
    internalSubtopics: [
      {
        title: 'Virtual Reality (VR)',
        explanation:
          'VR blocks out physical surroundings using a Head-Mounted Display (HMD) and motion sensors so turning your head updates the 3D virtual world in real time (full immersion).',
      },
      {
        title: 'Augmented Reality (AR) & Mixed Reality (MR)',
        explanation:
          'AR blends digital content with the live camera view on a smartphone or smart glasses—either Marker-Based (triggered by QR/images) or Markerless (placed on floors/walls using SLAM sensors). Mixed Reality (MR) lets virtual objects physically interact with real surfaces.',
      },
    ],
    tables: [
      {
        caption: 'Augmented Reality (AR) vs Virtual Reality (VR)',
        headers: ['Basis', 'Augmented Reality (AR)', 'Virtual Reality (VR)'],
        rows: [
          ['Environment', 'Real world enhanced with digital overlays', '100% synthetic digital world'],
          ['Immersion', 'Partial immersion (user sees real surroundings)', 'Full immersion (real world blocked out)'],
          ['Hardware', 'Smartphone camera, tablet, AR glasses', 'VR Head-Mounted Display (HMD) & controllers'],
          ['Examples', 'IKEA Place furniture preview, Pokémon GO', 'Flight simulators, VR medical training'],
        ],
      },
    ],
    analogy:
      'VR is like stepping inside a movie theater where every wall is the screen, while AR is like wearing clear glasses that draw helpful labels right on top of the real street.',
    examQuestions: [
      {
        question: 'State the main difference between AR and VR with one application each.',
        answer:
          'AR adds digital overlays onto the real world (e.g., previewing furniture in your room), whereas VR replaces the real world with a fully computer-generated 3D environment (e.g., pilot flight simulators).',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy (brief VR mentions at PDF pp. 399, 476, 483, 494); AR not covered.',
      ],
      internalSubtopics: [
        'Virtual Reality (VR): Definition, Immersion, Head-Mounted Displays (HMDs) & Tracking',
        'Augmented Reality (AR): Definition, Digital Overlays on Real World (Marker-Based vs Markerless)',
        'Mixed Reality (MR) Overview & AR vs VR Comparison',
        'Applications (Education, Medical Simulation, Gaming, Retail, Architecture)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'AR vs VR comparison table.',
      needsExternalResearch: true,
      externalResearchScope: 'AR vs VR technologies, hardware, and applications.',
    },
  },
  {
    id: 'cloud-computing',
    sectionId: 'section-d',
    order: 25,
    orderInSection: 6,
    title: 'Cloud Computing',
    contentStatus: 'populated',
    definition:
      'Cloud Computing is the on-demand delivery of computing resources—servers, storage, databases, networking, and software—over the Internet ("the cloud") with pay-as-you-go pricing instead of owning local hardware.',
    internalSubtopics: [
      {
        title: 'Cloud Service Models (IaaS, PaaS, SaaS)',
        explanation: 'Cloud providers offer three layers of abstraction:',
        points: [
          'IaaS (Infrastructure as a Service): Rents raw virtual servers, storage, and networks; user manages OS and apps (e.g., AWS EC2, Azure VMs).',
          'PaaS (Platform as a Service): Provides ready runtime, OS, and database tools so developers focus only on writing code (e.g., Google App Engine, Heroku).',
          'SaaS (Software as a Service): Delivers complete ready-to-use applications directly in a web browser (e.g., Gmail, Microsoft 365, Google Drive).',
        ],
      },
      {
        title: 'Cloud Deployment Models',
        explanation: 'Based on who owns and accesses the cloud infrastructure:',
        points: [
          'Public Cloud: Shared infrastructure operated by third-party providers (AWS, Google Cloud, Azure).',
          'Private Cloud: Dedicated exclusively to one organization for maximum control and compliance.',
          'Hybrid Cloud: Combines private cloud (sensitive data) with public cloud (burst capacity).',
          'Community Cloud: Shared by organizations with common requirements (e.g., universities or hospitals).',
        ],
      },
    ],
    characteristicsOrFunctions: [
      'On-demand self-service, broad network access, rapid elasticity (auto-scaling), resource pooling, and measured pay-per-use billing.',
    ],
    diagramIds: ['cloud-models'],
    analogy:
      'Cloud computing is like using city electricity instead of buying your own power generator—you plug in whenever needed and pay only for what you use.',
    examQuestions: [
      {
        question: 'Explain IaaS, PaaS, and SaaS with one example each.',
        answer:
          'IaaS rents virtual hardware/VMs (AWS EC2); PaaS provides a development & deployment platform (Google App Engine); SaaS delivers finished software over the web (Gmail / Google Docs).',
      },
    ],
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Definition & Essential Characteristics (On-Demand Self-Service, Elasticity, Resource Pooling, Measured Service)',
        'Service Models: IaaS, PaaS, SaaS (with Examples)',
        'Deployment Models: Public, Private, Hybrid, Community Cloud',
        'Advantages, Risks & Virtualization Role',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'IaaS vs PaaS vs SaaS responsibility stack and deployment models table.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete NIST-aligned Cloud Computing service and deployment models.',
    },
  },
  {
    id: 'linux-open-source',
    sectionId: 'section-d',
    order: 26,
    orderInSection: 7,
    title: 'Linux and Open-Source Software',
    contentStatus: 'populated',
    definition:
      'Open-Source Software (OSS) is software whose human-readable source code is publicly available under a license allowing anyone to inspect, modify, and redistribute it. Linux is the world’s most widely used open-source, UNIX-like operating system kernel created by Linus Torvalds in 1991.',
    internalSubtopics: [
      {
        title: 'Linux System Architecture',
        explanation: 'Linux is structured in clean layers:',
        points: [
          'Hardware Layer: Physical CPU, RAM, disk, and I/O devices.',
          'Kernel: Core of the OS that manages processes, memory, device drivers, and system calls.',
          'Shell: Command interpreter (e.g., Bash) that takes user commands and passes them to the kernel.',
          'Applications & Distributions: Complete packages combining the Linux kernel with GNU tools and GUI (Ubuntu, Fedora, Debian, Red Hat).',
        ],
      },
      {
        title: 'Open-Source Licenses & Benefits',
        explanation: 'OSS licenses define how code can be reused:',
        points: [
          'GPL (GNU General Public License): Copyleft license—modified versions must also remain open-source.',
          'MIT / Apache 2.0: Permissive licenses allowing reuse in both open and commercial software.',
          'Benefits: Zero licensing cost, strong community security reviews, high stability, and freedom from vendor lock-in.',
        ],
      },
    ],
    analogy:
      'Proprietary software is like buying a sealed cake where the recipe is secret, while open-source software like Linux is sharing the recipe openly so anyone can bake and improve it.',
    examQuestions: [
      {
        question: 'Explain the role of the Kernel and Shell in Linux.',
        answer:
          'The Kernel is the core layer that directly manages CPU, memory, and hardware devices, while the Shell is the user-facing command interpreter that translates typed commands for the kernel.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 11 (11.11 Popular OS: Linux, book pp. 258–260 / PDF pp. 273–274)',
        'Peter Norton Ch. 6 (Lesson 6B: UNIX and Linux for the Desktop)',
      ],
      internalSubtopics: [
        'Open-Source Software (OSS) vs Proprietary Software & Open-Source Licenses (GPL, MIT, Apache)',
        'Linux Architecture (Kernel, Shell, File System, Utilities) & Distributions (Ubuntu, Fedora, Debian)',
        'Features & Advantages of Linux (Stability, Security, Multi-user, Multitasking, Cost)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Linux layered architecture diagram and Open-Source vs Proprietary comparison.',
      needsExternalResearch: true,
      externalResearchScope: 'Open-Source Software philosophy, common licenses, and Linux kernel/shell architecture.',
    },
  },
  {
    id: 'enterprise-software',
    sectionId: 'section-d',
    order: 27,
    orderInSection: 8,
    title: 'Enterprise Software',
    contentStatus: 'populated',
    definition:
      'Enterprise Software refers to large-scale, integrated application suites designed to support the core business operations, workflows, and data management of entire organizations rather than individual users.',
    classificationsOrTypes: [
      {
        name: 'ERP (Enterprise Resource Planning)',
        description:
          'Integrates finance, HR, manufacturing, and inventory into one central database (e.g., SAP, Oracle ERP).',
      },
      {
        name: 'CRM (Customer Relationship Management)',
        description:
          'Manages sales leads, customer support tickets, and marketing campaigns (e.g., Salesforce, Zoho CRM).',
      },
      {
        name: 'SCM (Supply Chain Management)',
        description:
          'Tracks raw materials, suppliers, warehouse logistics, and product delivery end-to-end.',
      },
      {
        name: 'HRM / HRMS',
        description:
          'Automates employee recruitment, payroll, attendance, and performance records.',
      },
    ],
    characteristicsOrFunctions: [
      'Scalability to handle thousands of concurrent users and millions of records.',
      'High reliability, role-based access control, audit logging, and cross-department integration.',
    ],
    analogy:
      'If personal software is a single-person diary, enterprise software is the central control room of an airport coordinating check-in, baggage, security, and flights together.',
    examQuestions: [
      {
        question: 'Differentiate between ERP and CRM software.',
        answer:
          'ERP integrates internal back-office operations (finance, inventory, HR, manufacturing) into one system, whereas CRM focuses on front-office customer interactions (sales, marketing, support).',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy (brief enterprise mentions at PDF pp. 36, 244, 396); full taxonomy missing.',
      ],
      internalSubtopics: [
        'Definition & Characteristics of Enterprise Software (Scalability, Reliability, Security, Integration)',
        'Major Categories: ERP (Enterprise Resource Planning), CRM (Customer Relationship Management), SCM (Supply Chain Management), HRM',
        'Benefits & Implementation Challenges',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'ERP / CRM / SCM comparison table.',
      needsExternalResearch: true,
      externalResearchScope: 'Enterprise application categories (ERP, CRM, SCM) and enterprise architecture characteristics.',
    },
  },
  {
    id: 'java-enterprise-software',
    sectionId: 'section-d',
    order: 28,
    orderInSection: 9,
    title: 'Java and Enterprise Software',
    contentStatus: 'populated',
    definition:
      'Java is an object-oriented, platform-independent programming language whose "Write Once, Run Anywhere" (WORA) architecture via the Java Virtual Machine (JVM) and enterprise frameworks makes it a cornerstone for building large-scale enterprise systems.',
    internalSubtopics: [
      {
        title: 'Why Java Powers Enterprise Software',
        explanation: 'Key features that suit mission-critical business systems:',
        points: [
          'Platform Independence (JVM): Java compiles to bytecode (.class) that runs on any OS with a JVM (Windows, Linux, macOS).',
          'Robustness & Security: Automatic garbage collection, strong type checking, and sandboxing prevent crashes.',
          'Multithreading: Handles thousands of concurrent web/database requests efficiently.',
        ],
      },
      {
        title: 'Java SE vs Java EE (Jakarta EE) & Core Technologies',
        explanation: 'Enterprise Java extends Standard Edition (Java SE) with multi-tier server APIs:',
        points: [
          'Servlets & JSP: Handle HTTP requests and generate dynamic web responses on the server.',
          'JDBC (Java Database Connectivity): Standard API connecting Java apps to relational databases.',
          'EJB & Spring Boot: Manage business logic, transactions, security, and REST APIs in banking and e-commerce backends.',
        ],
      },
    ],
    analogy:
      'Java’s JVM is like a universal power adapter—you write your program once, and the JVM adapts it to run smoothly on any computer’s operating system.',
    examQuestions: [
      {
        question: 'What does "Write Once, Run Anywhere" mean in Java?',
        answer:
          'Java source code compiles into platform-neutral bytecode, which any operating system with a Java Virtual Machine (JVM) can execute without recompiling.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 13 (13.6 Popular High-Level Languages: Java, PDF pp. 351, 354)',
      ],
      internalSubtopics: [
        'Why Java is Suited for Enterprise Systems (Platform Independence via JVM, OOP, Security, Multithreading, Robustness)',
        'Java Editions: Java SE vs Java EE (Jakarta EE)',
        'Enterprise Java Technologies (Servlets, JSP, EJB, JDBC, Spring Ecosystem)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Java Write-Once-Run-Anywhere (JVM) and multi-tier enterprise architecture diagram.',
      needsExternalResearch: true,
      externalResearchScope: 'Java EE / Jakarta EE multi-tier enterprise components (Servlets, JSP, JDBC, EJB).',
    },
  },
  {
    id: 'web-services-soa',
    sectionId: 'section-d',
    order: 29,
    orderInSection: 10,
    title: 'Web Services and Service-Oriented Architecture',
    contentStatus: 'populated',
    definition:
      'A Web Service is a standardized software interface that allows different applications—even written in different languages on different platforms—to exchange data over HTTP. Service-Oriented Architecture (SOA) is a design style that structures large applications as reusable, loosely coupled services.',
    internalSubtopics: [
      {
        title: 'SOAP vs REST Web Services',
        explanation: 'Two major approaches to building web services:',
        points: [
          'SOAP (Simple Object Access Protocol): Strict XML-based protocol using WSDL (service description) and UDDI (directory); heavy but high-security for banking.',
          'REST (Representational State Transfer): Lightweight architectural style using standard HTTP methods (GET, POST, PUT, DELETE) and JSON; fast and dominant in web/mobile APIs.',
        ],
      },
      {
        title: 'Service-Oriented Architecture (SOA) Roles',
        explanation: 'SOA follows a Publish–Find–Bind triangle:',
        points: [
          'Service Provider: Creates and publishes a service description.',
          'Service Registry: Directory where consumers discover available services.',
          'Service Consumer: Finds and invokes the service over the network.',
        ],
      },
    ],
    diagramIds: ['soa-triangle'],
    analogy:
      'Web services and SOA are like a universal electrical wall outlet—any appliance (mobile app, website, billing system) can plug in and work without caring how the power plant is wired inside.',
    examQuestions: [
      {
        question: 'Compare SOAP and REST web services.',
        answer:
          'SOAP is a strict XML-only protocol using WSDL with built-in enterprise standards, whereas REST is a lightweight architectural style using standard HTTP methods (GET/POST) and usually fast JSON data.',
      },
    ],
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Definition & Purpose of Web Services (Interoperability over HTTP)',
        'Types of Web Services: SOAP (XML, WSDL, UDDI) vs REST (JSON/HTTP Methods)',
        'Service-Oriented Architecture (SOA): Principles (Loose Coupling, Reusability, Discoverability) & Roles (Provider, Consumer, Registry)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'SOA triangle diagram (Provider–Registry–Consumer) and SOAP vs REST comparison table.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material for Web Services (SOAP, REST, WSDL, JSON/XML) and SOA.',
    },
  },
  {
    id: 'software-outsourcing',
    sectionId: 'section-d',
    order: 30,
    orderInSection: 11,
    title: 'Software Outsourcing',
    contentStatus: 'populated',
    definition:
      'Software Outsourcing is the business practice of hiring an external third-party company or remote engineering team to develop, test, maintain, or support software systems instead of building everything solely in-house.',
    classificationsOrTypes: [
      {
        name: 'Onshore Outsourcing',
        description: 'Hiring an external vendor within the same country (no time-zone or language barrier, higher cost).',
      },
      {
        name: 'Nearshore Outsourcing',
        description: 'Hiring a vendor in a neighboring country with similar time zones.',
      },
      {
        name: 'Offshore Outsourcing',
        description: 'Hiring a vendor in a distant country (e.g., US/Europe outsourcing to India) for major cost savings and 24-hour development cycles.',
      },
      {
        name: 'Engagement Models',
        description: 'Staff Augmentation (hiring extra developers), Dedicated Team, or Project-Based fixed-price contracts.',
      },
    ],
    characteristicsOrFunctions: [
      'Advantages: Lower development cost, access to specialized global talent, faster time-to-market, focus on core business.',
      'Risks & Mitigation: Time-zone/communication gaps, data security & IP protection risks (mitigated via NDAs and clear SLAs), and quality control.',
    ],
    analogy:
      'Software outsourcing is like a restaurant hiring a specialized bakery to supply fresh cakes every morning instead of building its own bakery kitchen.',
    examQuestions: [
      {
        question: 'Differentiate between Onshore, Nearshore, and Offshore software outsourcing.',
        answer:
          'Onshore hires a vendor in the same country; Nearshore hires in a nearby country with overlapping time zones; Offshore hires in a distant country for maximum cost savings and round-the-clock work.',
      },
    ],
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Definition & Drivers of Software Outsourcing (Cost, Talent Access, Faster Time-to-Market)',
        'Engagement & Location Models (Onshore, Nearshore, Offshore; Staff Augmentation, Dedicated Team, Project-Based)',
        'Advantages, Risks & Mitigation (Communication, IP Protection, Quality Control, SLAs)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Onshore vs Nearshore vs Offshore comparison table.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material for Software Outsourcing models, benefits, and risks.',
    },
  },
];
