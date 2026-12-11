import type { ITTopic } from '../../types/syllabus';

export const IT_SECTION_C_TOPICS: ITTopic[] = [
  {
    id: 'internet-evolution-terminology',
    sectionId: 'section-c',
    order: 13,
    orderInSection: 1,
    title: 'Internet Evolution and Basic Internet Terminology',
    contentStatus: 'populated',
    definition:
      'The Internet is a worldwide network of interconnected computer networks that communicate using standardized TCP/IP protocols to share information and services.',
    internalSubtopics: [
      {
        title: 'Evolution of the Internet',
        explanation: 'The Internet grew from a defense research network into a public global infrastructure:',
        points: [
          '1969 (ARPANET): U.S. Department of Defense launched ARPANET using packet switching to link four university computers.',
          '1983 (TCP/IP): ARPANET adopted TCP/IP as its standard communication protocol, forming the foundation of the modern Internet.',
          '1986 (NSFNET): National Science Foundation connected major university supercomputing centers.',
          '1989–1991 (World Wide Web): Tim Berners-Lee at CERN invented HTTP, HTML, and the first web browser.',
          '1993+ (Mosaic & Commercialization): Graphical browsers and ISPs opened the Web to the public worldwide.',
        ],
      },
      {
        title: 'Internet vs Intranet vs Extranet',
        explanation: 'Networks differ by who can access them:',
        points: [
          'Internet: Public global network accessible to anyone.',
          'Intranet: Private internal network accessible only to an organization’s employees.',
          'Extranet: Controlled extension of an intranet shared with authorized external partners or suppliers.',
        ],
      },
      {
        title: 'Essential Internet Terminology',
        explanation: 'Key terms frequently asked in short-answer questions:',
        points: [
          'WWW (World Wide Web): Collection of interlinked hypertext web pages accessed via the Internet.',
          'URL (Uniform Resource Locator): Complete web address of a resource (e.g., https://example.com/page).',
          'IP Address & DNS: Numerical device identifier (e.g., 192.168.1.1); DNS (Domain Name System) translates readable domain names into IP addresses.',
          'Web Browser & ISP: Software to view web pages (Chrome, Firefox); ISP (Internet Service Provider) supplies Internet access.',
          'Cookie & Hyperlink: Small data file stored by a website in your browser; clickable link connecting web pages.',
        ],
      },
    ],
    analogy:
      'The Internet is like the world’s road system, websites are like shops along the roads, a URL is a shop’s street address, and DNS is the phonebook that looks up that address.',
    examQuestions: [
      {
        question: 'Distinguish between the Internet and the World Wide Web (WWW).',
        answer:
          'The Internet is the global physical network of interconnected computers and cables, whereas the WWW is a software service (collection of web pages and websites) that runs on top of the Internet using HTTP.',
      },
      {
        question: 'What is DNS and why is it needed?',
        answer:
          'DNS (Domain Name System) translates human-friendly domain names (like google.com) into numerical IP addresses that routers use to locate servers.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 15 (15.1–15.6: History of Internet, WWW, Web Browsers, Search Engines, book pp. 375–386)',
        'Peter Norton Ch. 8 (Lesson 8A: The Internet and the World Wide Web)',
      ],
      internalSubtopics: [
        'Evolution of the Internet (ARPANET, NSFNET, TCP/IP adoption, Tim Berners-Lee & WWW)',
        'Internet vs Intranet vs Extranet',
        'Key Terminology: WWW, Web Browser, Web Server, URL, Domain Name, DNS, IP Address, ISP, Hyperlink, HTML, Cookie',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'URL anatomy diagram and Internet timeline.',
      needsExternalResearch: false,
    },
  },
  {
    id: 'data-transmission-networks',
    sectionId: 'section-c',
    order: 14,
    orderInSection: 2,
    title: 'Data Transmission Modes and Types of Networks',
    contentStatus: 'populated',
    definition:
      'Data transmission defines how bits travel between two devices over a communication medium, while computer networks group interconnected devices by geographical span and physical layout (topology).',
    internalSubtopics: [
      {
        title: 'Data Transmission Modes',
        explanation: 'Based on direction of signal flow between sender and receiver:',
        points: [
          'Simplex: One-way communication only; one device always sends, the other always receives (e.g., keyboard to CPU, TV broadcast).',
          'Half-Duplex: Two-way communication, but only one direction at a time (e.g., walkie-talkie).',
          'Full-Duplex: Simultaneous two-way communication in both directions at the same time (e.g., telephone call, modern Ethernet).',
        ],
      },
      {
        title: 'Types of Computer Networks',
        explanation: 'Classified by geographical coverage:',
        points: [
          'PAN (Personal Area Network): Within ~10 meters around one person (Bluetooth earbuds, smartwatch).',
          'LAN (Local Area Network): Covers a room, building, or campus; high speed, privately owned (Wi-Fi, Ethernet).',
          'MAN (Metropolitan Area Network): Spans a city or large campus (city cable TV network).',
          'WAN (Wide Area Network): Spans countries or continents using leased lines, fiber, and satellites (the Internet is the largest WAN).',
        ],
      },
      {
        title: 'Network Topologies & Media',
        explanation: 'Physical/logical arrangement of nodes:',
        points: [
          'Bus: All nodes share a single backbone cable (cheap, but backbone break stops all).',
          'Star: All nodes connect to a central hub/switch (easy troubleshooting; central switch is single point of failure).',
          'Ring: Nodes form a closed loop passing data in one direction.',
          'Mesh: Every node connects to multiple/all other nodes (highest fault tolerance, costly cabling).',
        ],
      },
    ],
    diagramIds: ['network-topologies'],
    analogy:
      'Transmission modes are like roads: Simplex is a one-way street, Half-Duplex is a narrow one-lane bridge where cars take turns, and Full-Duplex is a two-lane highway.',
    examQuestions: [
      {
        question: 'Compare Simplex, Half-Duplex, and Full-Duplex transmission modes with examples.',
        answer:
          'Simplex sends data in one direction only (TV broadcast); Half-Duplex sends both ways but one at a time (walkie-talkie); Full-Duplex sends and receives simultaneously (telephone call).',
      },
      {
        question: 'Compare LAN, MAN, and WAN.',
        answer:
          'LAN covers a single building/campus at very high speed; MAN covers a city; WAN spans countries/continents (e.g., the Internet).',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 14 (Data Communications and Networks: 14.1–14.4, book pp. 356–369 / PDF pp. 375–388)',
        'Peter Norton Ch. 7 (Networking Basics, Wireless Networks)',
      ],
      internalSubtopics: [
        'Data Transmission Modes (Simplex, Half-Duplex, Full-Duplex)',
        'Serial vs Parallel & Synchronous vs Asynchronous Transmission',
        'Guided vs Unguided Transmission Media (Twisted Pair, Coaxial, Fiber Optic; Radio, Microwave, Satellite)',
        'Types of Networks (PAN, LAN, MAN, WAN) & Network Topologies (Bus, Star, Ring, Mesh, Tree)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Simplex/Half-Duplex/Full-Duplex diagram, LAN/MAN/WAN comparison, and topology diagrams in Balagurusamy Ch. 14.',
      needsExternalResearch: true,
      externalResearchScope: 'Simplex, Half-Duplex, and Full-Duplex definitions and PAN classification.',
    },
  },
  {
    id: 'internet-protocols',
    sectionId: 'section-c',
    order: 15,
    orderInSection: 3,
    title: 'Internet Protocols',
    contentStatus: 'populated',
    definition:
      'A network protocol is a formal set of rules and formats that governs how devices format, address, transmit, route, and verify data packets over a network.',
    internalSubtopics: [
      {
        title: 'TCP/IP Core Suite',
        explanation: 'The backbone protocol suite of the Internet:',
        points: [
          'IP (Internet Protocol): Assigns IP addresses and routes packets across networks (IPv4 = 32-bit, IPv6 = 128-bit).',
          'TCP (Transmission Control Protocol): Connection-oriented, reliable delivery that breaks data into packets, numbers them, and retransmits lost packets.',
          'UDP (User Datagram Protocol): Connectionless, lightweight, fast delivery without guaranteed order (used in live video, gaming, VoIP).',
        ],
      },
      {
        title: 'Web, File Transfer & Email Protocols',
        explanation: 'Application-layer protocols handle specific user services:',
        points: [
          'HTTP / HTTPS: Transfers web pages between browser and server; HTTPS adds TLS encryption for security.',
          'FTP / SFTP: Transfers files between client and remote server.',
          'SMTP (Simple Mail Transfer Protocol): Sends/pushes outgoing email from client to server and between servers.',
          'POP3 & IMAP: Retrieve incoming emails—POP3 downloads and often removes from server; IMAP syncs folders across devices.',
        ],
      },
    ],
    tables: [
      {
        caption: 'Common Internet Protocols Summary',
        headers: ['Protocol', 'Full Form', 'Primary Purpose'],
        rows: [
          ['TCP', 'Transmission Control Protocol', 'Reliable, ordered packet delivery'],
          ['IP', 'Internet Protocol', 'Logical addressing and packet routing'],
          ['HTTP / HTTPS', 'Hypertext Transfer Protocol (Secure)', 'Web page loading (HTTPS encrypts traffic)'],
          ['FTP', 'File Transfer Protocol', 'Uploading and downloading files'],
          ['SMTP', 'Simple Mail Transfer Protocol', 'Sending outgoing emails'],
          ['POP3 / IMAP', 'Post Office Protocol / Internet Message Access', 'Receiving and syncing emails'],
        ],
      },
    ],
    analogy:
      'Internet protocols are like postal rules: you write the recipient’s address in a fixed format (IP), use registered mail with a signature for important packages (TCP), and follow standard customs.',
    examQuestions: [
      {
        question: 'Differentiate between TCP and UDP.',
        answer:
          'TCP is connection-oriented and guarantees reliable, ordered delivery via acknowledgments (used for web/email), whereas UDP is connectionless and faster without retransmission (used for live streaming and gaming).',
      },
      {
        question: 'What is the difference between SMTP and POP3/IMAP?',
        answer:
          'SMTP is used to send outgoing emails, while POP3 and IMAP are used to receive/read incoming emails from a mail server.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 14 (14.5 Network Protocols, book p. 369) & Ch. 15 (15.9 Protocols Used for the Internet, book pp. 389–392)',
        'Peter Norton Ch. 8–9 (TCP/IP, HTTP, Email Protocols)',
      ],
      internalSubtopics: [
        'Meaning & Role of Network Protocols',
        'TCP/IP Suite (TCP vs UDP, IPv4 vs IPv6)',
        'Web & File Transfer Protocols (HTTP, HTTPS, FTP, SFTP)',
        'Email & Remote Access Protocols (SMTP, POP3, IMAP, DNS, DHCP, SSH/Telnet)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Protocol summary table (Port, Layer, Function).',
      needsExternalResearch: false,
    },
  },
  {
    id: 'internet-applications-ethics',
    sectionId: 'section-c',
    order: 16,
    orderInSection: 4,
    title: 'Internet Applications and Computer Ethics',
    contentStatus: 'populated',
    definition:
      'Internet applications provide everyday communication, learning, and commercial services online, while Computer Ethics establishes moral principles for responsible, legal, and respectful use of technology.',
    internalSubtopics: [
      {
        title: 'Major Internet Applications',
        explanation: 'Widely used services built over the Internet:',
        points: [
          'Communication: Email, Instant Messaging, VoIP, and Video Conferencing (Zoom, Meet).',
          'Information & Education: Search Engines, Online Encyclopedias, MOOCs, and E-Learning portals.',
          'Finance & Governance: Internet Banking, UPI payments, E-Commerce, and e-Governance portals.',
          'Collaboration & Media: Cloud drives, social networks, and streaming platforms.',
        ],
      },
      {
        title: 'Computer Ethics & Cybercrimes',
        explanation: 'Ethical computing protects privacy, intellectual property, and digital safety:',
        points: [
          'Privacy & Data Protection: Do not snoop on others’ files, accounts, or personal data.',
          'Intellectual Property & Plagiarism: Respect software licenses and copyrights; avoid software piracy and copying work without credit.',
          'Netiquette: Communicate respectfully online; avoid spam, harassment, and misinformation.',
          'Cybercrime Awareness: Protect against Phishing (fake login/bank links), Malware (viruses, ransomware), and unauthorized Hacking using strong passwords and 2FA.',
        ],
      },
    ],
    analogy:
      'Computer ethics is like traffic rules and manners on the highway—everyone shares the same digital road, so respecting privacy and copyright keeps everyone safe.',
    examQuestions: [
      {
        question: 'What is Computer Ethics? List four key ethical rules.',
        answer:
          'Computer Ethics refers to moral principles guiding responsible computer use: (1) Respect others’ privacy, (2) Do not commit software piracy or plagiarism, (3) Do not spread malware or spam, and (4) Do not access unauthorized systems.',
      },
      {
        question: 'What is Phishing?',
        answer:
          'Phishing is a cybercrime where attackers send deceptive emails or fake website links pretending to be a trusted bank or company to steal passwords or financial details.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Fundamentals of Computers (Balagurusamy)',
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Balagurusamy Ch. 15 (15.3 Internet Applications, book pp. 378–381)',
        'Peter Norton Ch. 8–9 & Ethical Issues sections (Spam, Privacy, Software Ownership)',
      ],
      internalSubtopics: [
        'Major Internet Applications (Email, Search Engines, Video Conferencing, E-Learning, E-Banking, Social Media, Cloud Storage)',
        'Computer & Cyber Ethics (Privacy, Intellectual Property, Copyright, Plagiarism, Netiquette)',
        'Cybercrimes & Security Awareness (Phishing, Malware, Hacking, Digital Footprints)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Internet applications & ethics principles summary table.',
      needsExternalResearch: true,
      externalResearchScope: 'Structured Computer Ethics principles and cybercrime classifications.',
    },
  },
  {
    id: 'ecommerce-edi',
    sectionId: 'section-c',
    order: 17,
    orderInSection: 5,
    title: 'E-Commerce and Electronic Data Interchange (EDI)',
    contentStatus: 'populated',
    definition:
      'E-Commerce (Electronic Commerce) is buying, selling, and paying for goods or services over electronic networks like the Internet, while Electronic Data Interchange (EDI) is the standardized computer-to-computer exchange of business documents (such as purchase orders and invoices) without human intervention.',
    internalSubtopics: [
      {
        title: 'E-Commerce Business Models',
        explanation: 'Transactions are grouped by who buys and who sells:',
        points: [
          'B2B (Business-to-Business): Companies selling to other companies (e.g., wholesalers supplying retailers).',
          'B2C (Business-to-Consumer): Businesses selling directly to end customers (e.g., Amazon, Flipkart).',
          'C2C (Consumer-to-Consumer): Individuals selling to other individuals via a platform (e.g., OLX, eBay).',
          'C2B (Consumer-to-Business): Individuals offering services/products to businesses (e.g., freelance portals, stock photos).',
        ],
      },
      {
        title: 'Electronic Data Interchange (EDI)',
        explanation:
          'EDI replaces paper mail and fax between trading partners with structured electronic messages following standards like ANSI X12 or UN/EDIFACT:',
        points: [
          'Working: Sender’s ERP exports a purchase order → EDI translator converts it to standard format → sent over network → receiver’s translator imports it directly into their billing/inventory system.',
          'Benefits: Eliminates manual re-typing errors, speeds up order cycles from days to seconds, and lowers paper/postage costs.',
        ],
      },
    ],
    characteristicsOrFunctions: [
      '24×7 global storefront availability without physical geographic limits.',
      'Lower operational overhead compared to brick-and-mortar stores.',
      'Instant digital payments (UPI, credit/debit cards, net banking, wallets).',
    ],
    analogy:
      'E-Commerce is like an online shopping mall open 24 hours a day, while EDI is like two factories’ computers speaking a shared form language so orders enter the warehouse automatically without paper.',
    examQuestions: [
      {
        question: 'Explain B2B, B2C, C2C, and C2B models of E-Commerce with examples.',
        answer:
          'B2B: Business to Business (Alibaba/wholesale); B2C: Business to Consumer (Amazon/Flipkart); C2C: Consumer to Consumer (OLX/eBay); C2B: Consumer to Business (freelancers selling services to companies).',
      },
      {
        question: 'What is EDI and what are its main advantages?',
        answer:
          'EDI (Electronic Data Interchange) is the standardized computer-to-computer exchange of business documents like invoices and purchase orders. It reduces paper cost, speeds up transactions, and eliminates manual data-entry errors.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'Fundamentals of Computers (Balagurusamy)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Peter Norton Ch. 9 (Lesson 9B: Doing Business in the Online World, book pp. 345–361)',
        'Balagurusamy PDF p. 383 (EDI reference)',
      ],
      internalSubtopics: [
        'Definition, Advantages & Limitations of E-Commerce',
        'E-Commerce Business Models (B2B, B2C, C2C, C2B) & Digital Payment Systems',
        'Electronic Data Interchange (EDI): Meaning, Working, Standards (ANSI X12 / EDIFACT) & Benefits',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'E-Commerce models comparison table and EDI workflow diagram.',
      needsExternalResearch: true,
      externalResearchScope: 'Detailed B2B/B2C/C2C/C2B taxonomy and EDI document exchange workflow.',
    },
  },
  {
    id: 'smart-cards-mobile-comm',
    sectionId: 'section-c',
    order: 18,
    orderInSection: 6,
    title: 'Smart Cards and Mobile Communication',
    contentStatus: 'populated',
    definition:
      'A Smart Card is a pocket-sized plastic card embedded with a microchip (memory or microprocessor) that securely stores and processes data, while Mobile Communication enables wireless voice and data exchange across portable devices using cellular radio networks.',
    internalSubtopics: [
      {
        title: 'Smart Cards: Types & Applications',
        explanation: 'Smart cards are far more secure than old magnetic-stripe cards:',
        points: [
          'Contact Smart Cards: Feature gold metal contact pads that touch a card reader (e.g., EMV chip debit/credit cards, phone SIM cards).',
          'Contactless Smart Cards: Communicate wirelessly via RFID/NFC when tapped near a reader (e.g., Metro travel cards, tap-to-pay cards).',
          'Applications: Banking/ATM security, mobile SIM authentication, public transit passes, e-Passports, and campus ID cards.',
        ],
      },
      {
        title: 'Mobile Communication & Cellular Generations (1G–5G)',
        explanation: 'Cellular networks divide regions into geographic "cells," each served by a base station tower, handing off calls seamlessly as users move:',
        points: [
          '1G: Analog voice calls only.',
          '2G (GSM/CDMA): Digital voice, SMS text messaging, and basic encryption.',
          '3G: Mobile broadband internet and video calling.',
          '4G (LTE): High-speed IP-based mobile broadband and HD streaming.',
          '5G: Ultra-low latency (~1 ms), gigabit speeds, and massive IoT device density.',
        ],
      },
    ],
    analogy:
      'A Smart Card is like a tiny locked mini-computer in your wallet, while a cellular mobile network is like passing a baton smoothly from one radio tower to the next as you travel.',
    examQuestions: [
      {
        question: 'Differentiate between Contact and Contactless Smart Cards.',
        answer:
          'Contact smart cards require physical insertion into a reader so metal pads touch (e.g., SIM cards), whereas contactless smart cards use built-in RFID/NFC antennas to exchange data wirelessly when tapped (e.g., metro cards).',
      },
      {
        question: 'Summarize the evolution from 1G to 5G mobile networks.',
        answer:
          '1G introduced analog voice; 2G brought digital voice and SMS; 3G enabled mobile internet; 4G LTE delivered high-speed HD broadband; 5G provides multi-gigabit speeds, ultra-low latency, and IoT support.',
      },
    ],
    resourceMapping: {
      primarySources: [
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Peter Norton Ch. 5 (Lesson 5A: Smart Cards, book pp. 180–181) & Ch. 9 (Lesson 9A: Wireless WAN/WLAN)',
      ],
      internalSubtopics: [
        'Smart Cards: Definition, Structure (Microprocessor / Memory Chip) & Types (Contact, Contactless/RFID/NFC, Hybrid)',
        'Applications of Smart Cards (SIM cards, EMV Bank Cards, Metro/Transit, National ID)',
        'Mobile Communication Fundamentals (Cellular Architecture, 1G to 5G Evolution, GSM/CDMA/LTE, Bluetooth, Wi-Fi)',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Smart Card types table and 1G–5G mobile evolution table.',
      needsExternalResearch: true,
      externalResearchScope: 'Contact vs Contactless Smart Cards and 1G–5G cellular generation details.',
    },
  },
  {
    id: 'iptv',
    sectionId: 'section-c',
    order: 19,
    orderInSection: 7,
    title: 'Internet Protocol TV (IPTV)',
    contentStatus: 'populated',
    definition:
      'Internet Protocol Television (IPTV) is the delivery of television channels and video content over managed IP-based broadband networks instead of traditional terrestrial radio, satellite dish, or coaxial cable broadcasts.',
    workingPrinciple:
      '1. Content Acquisition & Encoding: Live TV or stored movies are compressed (e.g., H.264/H.265) and split into IP data packets at the Head-End.\n2. IP Delivery: Packets travel over a dedicated high-speed IP network using Multicast (for live channels shared by many viewers) or Unicast (for private on-demand streams).\n3. Reception: A Set-Top Box (STB) or Smart TV app decodes the IP packets back into video and audio.',
    classificationsOrTypes: [
      {
        name: 'Live Television (Multicast)',
        description: 'Streams real-time TV channels simultaneously to subscribers just like live cable TV.',
      },
      {
        name: 'Time-Shifted TV (Catch-Up)',
        description: 'Allows viewers to pause, rewind, or replay shows broadcast hours or days earlier.',
      },
      {
        name: 'Video on Demand (VoD)',
        description: 'Lets users browse a catalog and stream any movie or series immediately using Unicast.',
      },
    ],
    tables: [
      {
        caption: 'IPTV vs Traditional Cable/Satellite TV',
        headers: ['Basis', 'IPTV', 'Traditional Cable / Satellite'],
        rows: [
          ['Delivery medium', 'Packet-switched IP broadband network', 'Broadcast RF over coaxial cable or satellite dish'],
          ['Communication', 'Two-way interactive (supports VoD, pause)', 'Mostly one-way broadcast'],
          ['Bandwidth usage', 'Sends only the channel you are watching', 'Broadcasts all channels simultaneously'],
        ],
      },
    ],
    analogy:
      'Traditional TV is like a radio station broadcasting every song to everyone at once, while IPTV is like ordering only the exact show you want delivered straight to your door.',
    examQuestions: [
      {
        question: 'Explain the three main services offered by IPTV.',
        answer:
          '(1) Live TV (real-time multicast channels), (2) Time-Shifted TV (pause, rewind, or catch up on missed broadcasts), and (3) Video on Demand / VoD (streaming movies/shows anytime from a library).',
      },
    ],
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'Definition & Working Principle of IPTV (Packet-Switched IP Delivery vs Broadcast/Cable)',
        'IPTV Architecture (Content Source, Head-End, IP Core/CDN, Set-Top Box / Smart TV)',
        'IPTV Services (Live TV, Time-Shifted TV, Video on Demand / VoD)',
        'IPTV vs Traditional Cable/Satellite TV & Advantages/Challenges',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'IPTV architecture block diagram and IPTV vs Cable/OTT comparison.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material: IPTV architecture, unicast/multicast streaming, VoD, and comparison with traditional TV.',
    },
  },
];
