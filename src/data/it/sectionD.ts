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
      'Blockchain is a decentralized, distributed digital ledger shared across a peer-to-peer network where verified transactions are grouped into blocks and linked chronologically using cryptographic hashes, making records tamper-resistant without a central authority.',
    internalSubtopics: [
      {
        title: '1. Structure of a Block',
        explanation:
          'Each block contains four essential fields: (1) Transaction Data (sender, receiver, amount or contract payload); (2) Timestamp; (3) Cryptographic Hash (a unique digital fingerprint of the block’s contents); and (4) Previous Block’s Hash (linking it permanently to the block before it, starting from Block 0, the Genesis Block).',
      },
      {
        title: '2. Working Principle & Consensus Mechanisms',
        explanation:
          'When a user initiates a transaction, it is broadcast to network nodes. Nodes validate it using a Consensus Mechanism—such as Proof of Work (PoW, solving cryptographic puzzles) or Proof of Stake (PoS, validators staking tokens)—before appending the new block. Altering any older block changes its hash and breaks every subsequent link, so the network rejects tampering.',
      },
      {
        title: '3. Types of Blockchains',
        explanation: 'Access permissions divide blockchains into three models:',
        points: [
          'Public Blockchain: Fully open and permissionless (e.g., Bitcoin, Ethereum).',
          'Private Blockchain: Permissioned ledger controlled by a single organization for internal auditing.',
          'Consortium / Hybrid Blockchain: Governed jointly by a group of organizations (e.g., interbank settlement networks).',
        ],
      },
      {
        title: '4. Characteristics & Applications',
        explanation:
          'Key traits are Decentralization, Immutability, Transparency, and Cryptographic Security. Applications include Cryptocurrencies, Smart Contracts (self-executing code), Supply Chain provenance tracking, and tamper-proof land/medical/academic records.',
      },
    ],
    diagramIds: ['blockchain-structure'],
    analogy:
      'A blockchain is like a shared glass notebook where every page is sealed with a unique fingerprint of the previous page—if anyone tries to erase a line, every page after it stops matching.',
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Block Structure & Cryptographic Hashing',
        'Consensus Mechanisms',
        'Public, Private & Consortium Blockchains',
        'Applications',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Linked blocks hash chain diagram.',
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
      'The Internet of Things (IoT) is a global ecosystem of physical everyday objects ("things") embedded with sensors, microcontrollers, software, and network connectivity that sense, collect, and exchange data over the Internet automatically.',
    internalSubtopics: [
      {
        title: '1. Four-Stage IoT Architecture',
        explanation: 'Every IoT system bridges the physical and digital worlds in four stages:',
        points: [
          'Stage 1 — Sensors & Actuators: Sensors measure physical variables (temperature, humidity, motion, heart rate); actuators perform physical actions (switching a motor, locking a door).',
          'Stage 2 — Connectivity & Gateways: Transfers sensor readings to the cloud via Wi-Fi, Bluetooth/BLE, Zigbee, LoRaWAN, or 4G/5G.',
          'Stage 3 — Cloud / Edge Processing: Aggregates streams, runs analytics or threshold rules, and stores historical data.',
          'Stage 4 — User Application: Mobile apps or web dashboards visualize insights and send remote control commands.',
        ],
      },
      {
        title: '2. IoT Communication Protocols',
        explanation:
          'Constrained IoT devices use low-power protocols such as MQTT (lightweight publish/subscribe messaging), CoAP, BLE, Zigbee (mesh home automation), and LoRaWAN (long-range low-power rural sensors).',
      },
      {
        title: '3. Applications & Security Challenges',
        explanation:
          'Applications include Smart Homes (thermostats, lighting), Healthcare (wearable ECG/fitness trackers), Smart Agriculture (automated soil irrigation), and Industrial IoT (predictive factory maintenance). Major challenges include weak default passwords, device hijacking (botnets), and data privacy.',
      },
    ],
    diagramIds: ['iot-architecture'],
    analogy:
      'IoT is like giving everyday objects eyes, ears, and a phone so your air conditioner or watch can report readings and act automatically without you pressing buttons.',
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Four-Stage IoT Architecture',
        'IoT Protocols',
        'Applications & Challenges',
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
      'Artificial Intelligence (AI) is the branch of computer science focused on creating systems capable of performing tasks that typically require human intelligence (reasoning, perception, language, decision-making). Machine Learning (ML) is a core subset of AI where algorithms learn patterns from data instead of following explicit hand-coded rules.',
    internalSubtopics: [
      {
        title: '1. Classifications of AI',
        explanation:
          'Narrow (Weak) AI is engineered to excel at one specific domain (e.g., spam filters, chess engines, voice assistants). General (Strong) AI / AGI is a theoretical future system possessing broad human-level reasoning across any intellectual task.',
      },
      {
        title: '2. Machine Learning Paradigms',
        explanation: 'ML algorithms learn from experience in three main ways:',
        points: [
          'Supervised Learning: Trains on labeled examples (input + known answer) to classify or predict values (e.g., email spam detection, house price prediction).',
          'Unsupervised Learning: Explores unlabeled data to discover hidden groupings or anomalies (e.g., customer segmentation).',
          'Reinforcement Learning: An agent learns optimal actions through trial-and-error feedback (rewards and penalties), used in robotics and game-playing AI.',
        ],
      },
      {
        title: '3. Deep Learning & Real-World Applications',
        explanation:
          'Deep Learning is a subset of ML using multi-layered artificial neural networks to learn directly from raw images, audio, and text. Applications include Natural Language Processing (chatbots, translation), Computer Vision (face unlock, medical scan diagnosis, autonomous vehicles), and Recommendation Systems (YouTube, Netflix, e-commerce).',
      },
    ],
    analogy:
      'Traditional programming is following a fixed recipe book, whereas Machine Learning is tasting hundreds of dishes and figuring out the recipe patterns yourself.',
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 13 (PDF p. 359: 5th Generation / AI language mention); ML not covered.',
      ],
      internalSubtopics: [
        'Narrow vs General AI',
        'Supervised, Unsupervised & Reinforcement Learning',
        'Deep Learning & Applications',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'AI/ML learning paradigms.',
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
      'A Conversational User Interface (CUI) enables users to interact with computers using natural human language—via typed text (chatbots) or spoken voice (voice assistants)—rather than traditional menus, forms, and buttons.',
    internalSubtopics: [
      {
        title: '1. Types of Conversational Interfaces',
        explanation:
          'Text-Based Chatbots operate inside websites, banking apps, and messaging platforms, while Voice Assistants (Siri, Alexa, Google Assistant) enable hands-free spoken interaction on phones and smart speakers.',
      },
      {
        title: '2. Working Pipeline (ASR → NLU → Dialogue Manager → NLG)',
        explanation: 'Every intelligent conversational system processes turns through four stages:',
        points: [
          'ASR (Automatic Speech Recognition): Converts spoken audio into text (for voice UIs).',
          'NLU (Natural Language Understanding): Extracts the user’s Intent (what they want, e.g., "CheckBalance") and Entities (parameters like account type or date).',
          'Dialogue Manager: Maintains conversation context/state and fetches backend data or asks clarifying questions.',
          'NLG & TTS: Generates a natural reply sentence and optionally speaks it aloud via Text-to-Speech.',
        ],
      },
      {
        title: '3. Conversational Design Principles & Applications',
        explanation:
          'Good CUI design keeps responses concise, remembers prior context across turns, provides graceful fallback suggestions when confused, confirms irreversible actions, and maintains a consistent helpful persona. Widely used in 24/7 customer support, appointment booking, accessibility tools, and smart-home control.',
      },
    ],
    analogy:
      'A conversational interface is like talking to a helpful store clerk instead of searching through dozens of aisles and signs yourself.',
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Chatbots vs Voice Assistants',
        'ASR, NLU, Dialogue Manager & NLG Pipeline',
        'Design Principles & Applications',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Conversational pipeline.',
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
      'Virtual Reality (VR) immerses a user inside a completely computer-generated 3D environment using a headset, whereas Augmented Reality (AR) overlays digital 3D objects, labels, or animations directly onto the user’s live view of the physical world.',
    internalSubtopics: [
      {
        title: '1. Virtual Reality (VR): Immersion & Hardware',
        explanation:
          'VR blocks out physical surroundings using a Head-Mounted Display (HMD), stereo lenses, spatial audio, and motion/position tracking sensors so turning your head or walking updates the virtual 3D scene in real time.',
      },
      {
        title: '2. Augmented Reality (AR) & Mixed Reality (MR)',
        explanation:
          'AR enhances reality on smartphone cameras or transparent smart glasses using either Marker-Based AR (triggered by a QR/image marker) or Markerless AR (anchoring objects onto floors/tables via SLAM depth sensors). Mixed Reality (MR) lets virtual objects physically interact with and occlude behind real-world surfaces.',
      },
      {
        title: '3. Applications of AR and VR',
        explanation:
          'Used in Education & Training (virtual anatomy labs, pilot flight simulators), Retail (previewing furniture in your room), Healthcare (surgical planning), Architecture (3D building walkthroughs), and Gaming.',
      },
    ],
    tables: [
      {
        caption: 'Augmented Reality (AR) vs Virtual Reality (VR)',
        headers: ['Basis', 'Augmented Reality (AR)', 'Virtual Reality (VR)'],
        rows: [
          ['Environment', 'Real world enhanced with digital overlays', '100% synthetic computer-generated 3D world'],
          ['Immersion', 'Partial immersion (real surroundings stay visible)', 'Full immersion (real world blocked out)'],
          ['Hardware', 'Smartphone camera, tablet, AR glasses', 'VR Head-Mounted Display (HMD) & controllers'],
          ['Examples', 'Furniture room preview, AR navigation, Pokémon GO', 'Flight simulators, VR surgical training'],
        ],
      },
    ],
    analogy:
      'VR is like stepping inside a movie theater where every wall is the screen, while AR is like wearing clear glasses that draw helpful labels right on top of the real street.',
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy (brief VR mentions at PDF pp. 399, 476, 483, 494); AR not covered.',
      ],
      internalSubtopics: [
        'Virtual Reality (VR)',
        'Augmented Reality (AR) & Mixed Reality',
        'AR vs VR Comparison & Applications',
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
      'Cloud Computing is the on-demand delivery of computing resources—servers, storage, databases, networking, analytics, and software—over the Internet ("the cloud") with pay-as-you-go pricing instead of buying and maintaining local physical servers.',
    internalSubtopics: [
      {
        title: '1. Essential Characteristics (NIST)',
        explanation:
          'Cloud platforms provide On-Demand Self-Service (spin up resources anytime), Broad Network Access, Resource Pooling (multi-tenant virtualization), Rapid Elasticity (auto-scaling up or down with traffic), and Measured Service (pay only for actual usage).',
      },
      {
        title: '2. Service Models: IaaS, PaaS & SaaS',
        explanation: 'Cloud services are delivered at three abstraction levels:',
        points: [
          'IaaS (Infrastructure as a Service): Rents raw virtual machines, storage, and networks; user manages OS and apps (e.g., AWS EC2, Microsoft Azure VMs).',
          'PaaS (Platform as a Service): Provides managed runtime, OS, and databases so developers focus purely on code (e.g., Google App Engine, Heroku).',
          'SaaS (Software as a Service): Delivers complete ready-to-use applications in a browser (e.g., Gmail, Google Drive, Microsoft 365).',
        ],
      },
      {
        title: '3. Deployment Models',
        explanation: 'Based on ownership and access control:',
        points: [
          'Public Cloud: Shared infrastructure operated by third-party vendors for the general public (AWS, Azure, GCP).',
          'Private Cloud: Dedicated exclusively to one organization for strict security and compliance.',
          'Hybrid Cloud: Connects private cloud (sensitive data) with public cloud (scalable workloads).',
          'Community Cloud: Shared by organizations with common regulatory or research needs.',
        ],
      },
    ],
    diagramIds: ['cloud-models'],
    analogy:
      'Cloud computing is like using city electricity instead of buying your own power generator—you plug in whenever needed and pay only for what you use.',
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Essential Characteristics',
        'IaaS, PaaS & SaaS Service Models',
        'Public, Private, Hybrid & Community Clouds',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Cloud Service Models diagram.',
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
      'Open-Source Software (OSS) is software released with publicly accessible source code under a license granting anyone freedom to inspect, modify, and redistribute it. Linux is the world’s leading open-source, UNIX-like operating system kernel created by Linus Torvalds in 1991.',
    internalSubtopics: [
      {
        title: '1. Open-Source Philosophy & Licenses',
        explanation:
          'Unlike proprietary software (closed source, paid per-seat licenses), OSS encourages transparent peer review and community collaboration. Common licenses include GPL (copyleft—modified versions must also remain open-source) and MIT / Apache 2.0 (permissive licenses allowing commercial or open reuse).',
      },
      {
        title: '2. Linux Architecture (Kernel, Shell, Applications)',
        explanation: 'Linux separates core hardware control from user tools cleanly:',
        points: [
          'Hardware Layer: Physical CPU, RAM, storage, and network cards.',
          'Linux Kernel: Manages processes, virtual memory, file systems (VFS), networking, and device drivers.',
          'Shell: Command interpreter (such as Bash or Zsh) that reads user commands and invokes kernel services.',
          'Utilities & Distributions: Complete OS bundles combining the Linux kernel with GNU tools and desktop environments (Ubuntu, Fedora, Debian, Red Hat Enterprise Linux).',
        ],
      },
      {
        title: '3. Advantages of Linux',
        explanation:
          'Linux offers zero licensing cost, high stability (runs months/years without rebooting), strong permission-based security, low hardware overhead, and dominance across cloud servers, supercomputers, and Android devices.',
      },
    ],
    diagramIds: ['linux-architecture'],
    analogy:
      'Proprietary software is like buying a sealed cake where the recipe is secret, while open-source software like Linux is sharing the recipe openly so anyone can bake and improve it.',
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
        'Open-Source Software & Licenses',
        'Linux Architecture (Kernel, Shell, Apps)',
        'Distributions & Advantages',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Linux system architecture diagram.',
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
      'Enterprise Software refers to large-scale, integrated, mission-critical application suites built to manage the core operations, shared data, and multi-department workflows of entire organizations rather than individual users.',
    internalSubtopics: [
      {
        title: '1. Key Characteristics of Enterprise Software',
        explanation:
          'Enterprise systems prioritize high scalability (supporting thousands of concurrent users), high availability/reliability, role-based security and audit trails, and seamless integration across departments.',
      },
      {
        title: '2. ERP (Enterprise Resource Planning)',
        explanation:
          'ERP integrates core back-office functions—finance, accounting, human resources, procurement, inventory, and manufacturing—into a single shared database so every department sees real-time numbers (e.g., SAP, Oracle ERP).',
      },
      {
        title: '3. CRM (Customer Relationship Management) & SCM (Supply Chain Management)',
        explanation:
          'CRM manages front-office customer interactions, sales pipelines, marketing campaigns, and support tickets (e.g., Salesforce, Zoho CRM). SCM coordinates external suppliers, raw material sourcing, warehouse logistics, and finished-goods delivery.',
      },
    ],
    analogy:
      'If personal software is a single-person diary, enterprise software is the central control room of an airport coordinating check-in, baggage, security, and flights together.',
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy (brief enterprise mentions at PDF pp. 36, 244, 396); full taxonomy missing.',
      ],
      internalSubtopics: [
        'Enterprise Software Characteristics',
        'ERP, CRM & SCM Systems',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'ERP / CRM / SCM comparison.',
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
      'Java is an object-oriented, platform-independent programming language whose Java Virtual Machine (JVM) architecture and enterprise server APIs make it one of the most trusted platforms for large-scale banking, e-commerce, and corporate software.',
    internalSubtopics: [
      {
        title: '1. Core Strengths & "Write Once, Run Anywhere" (WORA)',
        explanation:
          'Java source code compiles into platform-neutral bytecode (.class), which runs unchanged on any operating system (Windows, Linux, macOS) that has a JVM. Combined with automatic garbage collection, strong type safety, multithreading, and built-in security, Java handles heavy enterprise workloads reliably.',
      },
      {
        title: '2. Java SE vs Java EE (Jakarta EE)',
        explanation:
          'Java SE (Standard Edition) provides core language libraries and desktop/CLI tools. Java EE (now Jakarta EE) extends Java SE with standardized APIs for multi-tier, distributed web and enterprise applications.',
      },
      {
        title: '3. Key Enterprise Java Technologies',
        explanation: 'Enterprise Java stacks combine specialized server-side components:',
        points: [
          'Servlets & JSP (JavaServer Pages): Process HTTP requests and generate dynamic web pages on application servers.',
          'JDBC (Java Database Connectivity): Standard API connecting Java applications to relational databases.',
          'EJB & Spring Boot: Simplify business logic, database transactions, security, and REST microservices in banking and enterprise backends.',
        ],
      },
    ],
    analogy:
      'Java’s JVM is like a universal power adapter—you write your program once, and the JVM adapts it to run smoothly on any computer’s operating system.',
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 13 (13.6 Popular High-Level Languages: Java, PDF pp. 351, 354)',
      ],
      internalSubtopics: [
        'JVM & Platform Independence',
        'Java SE vs Java EE',
        'Servlets, JSP, JDBC & Spring',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'JVM & multi-tier enterprise architecture.',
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
      'A Web Service is a standardized software interface enabling different applications—written in different languages on different platforms—to exchange data over web protocols (HTTP). Service-Oriented Architecture (SOA) designs large software systems as collections of independent, reusable, loosely coupled services.',
    internalSubtopics: [
      {
        title: '1. Service-Oriented Architecture (SOA) & Roles',
        explanation:
          'SOA breaks monolithic applications into modular services following loose coupling, reusability, and discoverability. It uses a Publish–Find–Bind model across three roles: Service Provider (builds and publishes a service), Service Registry (directory such as UDDI listing services), and Service Consumer (discovers and invokes the service).',
      },
      {
        title: '2. SOAP Web Services',
        explanation:
          'SOAP (Simple Object Access Protocol) is a strict, XML-only messaging standard described by WSDL (Web Services Description Language) contracts. It provides formal enterprise standards (WS-Security, ACID transactions) favored in banking and legacy enterprise integration.',
      },
      {
        title: '3. REST Web Services',
        explanation:
          'REST (Representational State Transfer) is a lightweight architectural style using standard HTTP methods (GET, POST, PUT, DELETE) and URLs to manipulate resources, typically exchanging fast JSON payloads. REST dominates modern web, mobile, and cloud APIs.',
      },
    ],
    tables: [
      {
        caption: 'SOAP vs REST Web Services',
        headers: ['Basis', 'SOAP', 'REST'],
        rows: [
          ['Nature', 'Strict messaging protocol', 'Lightweight architectural style'],
          ['Data Format', 'XML only', 'JSON (most common), XML, plain text'],
          ['Contract', 'Uses WSDL file', 'Uses standard HTTP URLs & methods'],
          ['Speed & Overhead', 'Heavier XML parsing', 'Faster, lightweight, cache-friendly'],
        ],
      },
    ],
    diagramIds: ['soa-triangle'],
    analogy:
      'Web services and SOA are like a universal electrical wall outlet—any appliance (mobile app, website, billing system) can plug in and work without caring how the power plant is wired inside.',
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'SOA Principles & Publish-Find-Bind',
        'SOAP Web Services',
        'REST Web Services',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'SOA triangle diagram and SOAP vs REST table.',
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
      'Software Outsourcing is the strategic business practice of contracting an external third-party vendor or specialized engineering team to develop, test, deploy, or maintain software applications rather than building everything exclusively in-house.',
    internalSubtopics: [
      {
        title: '1. Location Models (Onshore, Nearshore, Offshore)',
        explanation: 'Outsourcing vendors are chosen based on geography, cost, and time zones:',
        points: [
          'Onshore Outsourcing: Hiring a vendor in the same country (same language, laws, and time zone, higher cost).',
          'Nearshore Outsourcing: Hiring a vendor in a neighboring country with overlapping working hours.',
          'Offshore Outsourcing: Hiring a vendor in a distant country (e.g., US/Europe outsourcing to India) for major cost savings and 24-hour development cycles.',
        ],
      },
      {
        title: '2. Engagement Models',
        explanation:
          'Common contract styles include Staff Augmentation (adding external developers to an internal team), Dedicated Team (vendor runs an autonomous long-term squad), and Project-Based / Fixed-Price (vendor delivers a defined scope by a deadline).',
      },
      {
        title: '3. Benefits, Risks & Risk Mitigation',
        explanation:
          'Benefits include lower development costs, rapid access to scarce skills, faster time-to-market, and letting the client focus on core business. Risks include communication gaps, time-zone delays, quality drift, and Intellectual Property (IP) leakage—mitigated via clear SLAs (Service Level Agreements), NDAs, and regular code reviews.',
      },
    ],
    analogy:
      'Software outsourcing is like a restaurant hiring a specialized bakery to supply fresh cakes every morning instead of building its own bakery kitchen.',
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Onshore, Nearshore & Offshore Models',
        'Engagement Models',
        'Benefits, Risks & Mitigation',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Outsourcing models.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material for Software Outsourcing models, benefits, and risks.',
    },
  },
];
