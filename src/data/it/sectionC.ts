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
      'The Internet is a global "network of networks" linking millions of private, public, academic, business, and government networks using the standardized TCP/IP protocol suite to exchange data and services worldwide.',
    internalSubtopics: [
      {
        title: '1. Evolution & History of the Internet',
        explanation:
          'The Internet grew out of Cold War research into fault-tolerant packet-switched networking and evolved through five milestones:',
        points: [
          '1969 (ARPANET): U.S. Department of Defense launched ARPANET connecting four university computers using packet switching.',
          '1983 (TCP/IP Adoption): ARPANET standardized on TCP/IP, allowing diverse networks to interconnect.',
          '1986 (NSFNET): National Science Foundation created a high-speed backbone linking university supercomputers.',
          '1989–1991 (World Wide Web): Tim Berners-Lee at CERN invented HTTP, HTML, URLs, and the first web server/browser.',
          '1993+ (Commercial Web): Graphical browsers (Mosaic, Netscape) and ISPs opened the Internet to global commerce and daily life.',
        ],
      },
      {
        title: '2. Internet vs Intranet vs Extranet',
        explanation:
          'The Internet is a public global network open to everyone. An Intranet is a private internal network accessible only to an organization’s employees behind a firewall. An Extranet extends an intranet securely to authorized external partners, vendors, or customers.',
      },
      {
        title: '3. Essential Internet Terminology',
        explanation: 'Core terms frequently tested in examinations:',
        points: [
          'WWW (World Wide Web): Collection of interlinked hypertext web pages and multimedia accessed over the Internet.',
          'URL (Uniform Resource Locator): Unique web address specifying protocol, domain, and path (e.g., https://example.com/notes).',
          'IP Address & DNS: Numerical device address (IPv4/IPv6); DNS (Domain Name System) translates domain names into IP addresses.',
          'Web Browser & Web Server: Client software that renders web pages (Chrome, Firefox); server software hosting and serving pages.',
          'ISP, HTML, Hyperlink & Cookie: ISP provides connectivity; HTML structures web pages; Hyperlinks connect pages; Cookies store small session/preference data in browsers.',
        ],
      },
    ],
    analogy:
      'The Internet is like the world’s road system, websites are like shops along the roads, a URL is a shop’s street address, and DNS is the phonebook that looks up that address.',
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
        'Evolution of the Internet',
        'Internet vs Intranet vs Extranet',
        'Essential Internet Terminology',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'URL anatomy and Internet timeline.',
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
      'Data transmission defines the direction and timing of bit flow between communicating devices, while computer networks group interconnected nodes according to geographical coverage and physical topology.',
    internalSubtopics: [
      {
        title: '1. Data Transmission Modes (Simplex, Half-Duplex, Full-Duplex)',
        explanation: 'Communication channels operate in three directional modes:',
        points: [
          'Simplex: Data flows in one direction only; one device always transmits and the other always receives (e.g., TV broadcast, keyboard to monitor).',
          'Half-Duplex: Data flows in both directions, but only one direction at a time (e.g., walkie-talkie radio).',
          'Full-Duplex: Data flows in both directions simultaneously over separate or multiplexed channels (e.g., telephone call, modern switched Ethernet).',
        ],
      },
      {
        title: '2. Guided & Unguided Transmission Media',
        explanation:
          'Guided (wired) media include Twisted-Pair cables (UTP/STP used in LANs), Coaxial cables (shielded copper), and Fiber-Optic cables (glass strands carrying high-speed light pulses immune to electromagnetic interference). Unguided (wireless) media include Radio waves (Wi-Fi, Bluetooth), Microwaves, and Satellites.',
      },
      {
        title: '3. Types of Networks (PAN, LAN, MAN, WAN)',
        explanation: 'Networks scale by geographic span:',
        points: [
          'PAN (Personal Area Network): Covers ~10 meters around one person (Bluetooth earbuds, smartwatch).',
          'LAN (Local Area Network): Connects devices inside a room, office, or campus at high speeds (Ethernet, Wi-Fi).',
          'MAN (Metropolitan Area Network): Spans a city or large municipality (city fiber/cable rings).',
          'WAN (Wide Area Network): Spans countries or continents using leased telecom links and satellites (the Internet is the largest WAN).',
        ],
      },
      {
        title: '4. Network Topologies',
        explanation: 'Physical/logical arrangement of network nodes:',
        points: [
          'Bus Topology: All nodes share one central backbone cable (cheap, but a backbone break halts the whole network).',
          'Star Topology: Every node connects to a central switch/hub (easy fault isolation; central switch is single point of failure).',
          'Ring Topology: Nodes connect in a closed loop passing tokens/frames around.',
          'Mesh Topology: Multiple redundant point-to-point links connect nodes (highest reliability, highest cabling cost).',
        ],
      },
    ],
    diagramIds: ['transmission-modes', 'network-topologies'],
    analogy:
      'Transmission modes are like roads: Simplex is a one-way street, Half-Duplex is a narrow one-lane bridge where cars take turns, and Full-Duplex is a two-lane highway.',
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
        'Simplex, Half-Duplex & Full-Duplex Modes',
        'Guided & Unguided Media',
        'PAN, LAN, MAN & WAN',
        'Network Topologies',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Transmission modes & network topologies diagrams.',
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
      'A network protocol is a standardized set of rules governing packet format, addressing, routing, error checking, and delivery timing so heterogeneous computers can communicate reliably over the Internet.',
    internalSubtopics: [
      {
        title: '1. IP (Internet Protocol — IPv4 & IPv6)',
        explanation:
          'IP operates at the Network layer to give every connected device a unique logical address and route packets across intermediate routers toward their destination. IPv4 uses 32-bit addresses (e.g., 192.168.1.1, ~4.3 billion addresses), while IPv6 uses 128-bit hexadecimal addresses to support billions of modern devices and IoT.',
      },
      {
        title: '2. TCP (Transmission Control Protocol)',
        explanation:
          'TCP is a connection-oriented Transport-layer protocol that establishes a three-way handshake, breaks messages into numbered segments, checks for errors, and retransmits lost packets so data arrives complete and in exact order. Used by web browsing, email, and file transfers.',
      },
      {
        title: '3. UDP (User Datagram Protocol)',
        explanation:
          'UDP is a connectionless, lightweight Transport-layer protocol that sends datagrams immediately without handshakes or retransmission. Because it has minimal delay, UDP is preferred for live video calls, online gaming, and DNS lookups.',
      },
      {
        title: '4. HTTP & HTTPS (Web Transfer)',
        explanation:
          'HTTP (Hypertext Transfer Protocol) defines how web browsers request pages (GET, POST) from web servers. HTTPS wraps HTTP inside TLS/SSL encryption so passwords, banking details, and messages cannot be eavesdropped or tampered with in transit.',
      },
      {
        title: '5. FTP & SFTP (File Transfer)',
        explanation:
          'FTP (File Transfer Protocol) transfers files between a client and remote server over separate control and data connections. SFTP (SSH File Transfer Protocol) encrypts both commands and file contents.',
      },
      {
        title: '6. Email Protocols: SMTP, POP3 & IMAP',
        explanation:
          'SMTP (Simple Mail Transfer Protocol) pushes outgoing mail from your mail app to the mail server and between servers. POP3 (Post Office Protocol v3) downloads incoming mail to one device (often deleting server copies), whereas IMAP (Internet Message Access Protocol) keeps emails synced on the server across phone, tablet, and laptop.',
      },
      {
        title: '7. DNS & DHCP (Addressing Support)',
        explanation:
          'DNS (Domain Name System) resolves human-readable names like wikipedia.org into IP addresses. DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, and gateways when a device joins a Wi-Fi or LAN network.',
      },
    ],
    tables: [
      {
        caption: 'Summary of Important Internet Protocols',
        headers: ['Protocol', 'Full Form', 'Layer / Purpose'],
        rows: [
          ['IP (v4/v6)', 'Internet Protocol', 'Logical addressing & packet routing'],
          ['TCP', 'Transmission Control Protocol', 'Reliable, ordered connection-oriented delivery'],
          ['UDP', 'User Datagram Protocol', 'Fast, connectionless low-latency delivery'],
          ['HTTP / HTTPS', 'Hypertext Transfer Protocol (Secure)', 'Web page loading; HTTPS adds TLS encryption'],
          ['FTP / SFTP', 'File Transfer Protocol (SSH)', 'Uploading and downloading files'],
          ['SMTP', 'Simple Mail Transfer Protocol', 'Sending outgoing email'],
          ['POP3 / IMAP', 'Post Office / Internet Message Access', 'Receiving and syncing incoming email'],
          ['DNS / DHCP', 'Domain Name System / Dynamic Host Config', 'Name-to-IP lookup / automatic IP assignment'],
        ],
      },
    ],
    analogy:
      'Internet protocols are like postal rules: you write the recipient’s address in a fixed format (IP), use registered mail with a signature for important packages (TCP), and follow standard customs.',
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
        'IP, TCP & UDP',
        'HTTP / HTTPS & FTP / SFTP',
        'SMTP, POP3 & IMAP',
        'DNS & DHCP',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Protocol summary table.',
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
      'Internet applications deliver communication, research, education, banking, and entertainment services over the global network, while Computer Ethics defines the moral rules and legal responsibilities governing safe, honest digital behavior.',
    internalSubtopics: [
      {
        title: '1. Major Internet Applications',
        explanation: 'Everyday services built atop Internet protocols include:',
        points: [
          'Communication & Collaboration: Email, Instant Messaging, VoIP, Video Conferencing, and shared cloud documents.',
          'Information Retrieval & Education: Search engines, digital libraries, MOOCs, and LMS portals.',
          'Commerce & Governance: Online banking, UPI/digital payments, E-Commerce, and e-Governance citizen portals.',
          'Media & Cloud: Video streaming, podcasts, and online backup drives.',
        ],
      },
      {
        title: '2. Core Principles of Computer Ethics',
        explanation:
          'Ethical computing requires respecting user Privacy (never accessing others’ personal data or files), honoring Intellectual Property & Copyright (avoiding software piracy and academic plagiarism by citing sources), and practicing Netiquette (communicating respectfully without spam or cyberbullying).',
      },
      {
        title: '3. Common Cybercrimes & Safe Practices',
        explanation:
          'Threats include Phishing (fake emails/websites stealing passwords or bank OTPs), Malware (viruses, trojans, ransomware locking files), and Unauthorized Hacking. Users stay safe by enabling Two-Factor Authentication (2FA), keeping software updated, using strong unique passwords, and verifying HTTPS.',
      },
    ],
    analogy:
      'Computer ethics is like traffic rules and manners on the highway—everyone shares the same digital road, so respecting privacy and copyright keeps everyone safe.',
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
        'Major Internet Applications',
        'Computer Ethics Principles',
        'Cybercrimes & Security Practices',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Internet applications & ethics summary.',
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
      'E-Commerce (Electronic Commerce) is the buying, selling, and settlement of goods, services, or digital products over the Internet. Electronic Data Interchange (EDI) is the standardized computer-to-computer exchange of structured business documents (purchase orders, invoices, shipping notices) without human re-typing.',
    internalSubtopics: [
      {
        title: '1. E-Commerce Business Models',
        explanation: 'Transactions are classified by the participating parties:',
        points: [
          'B2B (Business-to-Business): Companies trading bulk supplies or software with other businesses (e.g., wholesalers to retailers).',
          'B2C (Business-to-Consumer): Businesses selling directly to end consumers through online storefronts (e.g., Amazon, Flipkart).',
          'C2C (Consumer-to-Consumer): Individuals buying from and selling to other individuals via marketplaces (e.g., OLX, eBay).',
          'C2B (Consumer-to-Business): Individuals offering freelance services, reviews, or stock media to companies.',
        ],
      },
      {
        title: '2. Advantages & Limitations of E-Commerce',
        explanation:
          'Advantages include 24×7 global availability, lower store-rent overhead, wider product selection, and instant digital payments (UPI, cards, wallets). Limitations include lack of physical product inspection, shipping delays, and cybersecurity/fraud risks.',
      },
      {
        title: '3. Electronic Data Interchange (EDI): Working & Benefits',
        explanation:
          'EDI follows international message standards such as ANSI X12 and UN/EDIFACT. The buyer’s ERP exports an order → an EDI translator converts it into standard structured segments → sent securely over a network → the supplier’s EDI translator imports it directly into billing and warehouse systems. EDI eliminates paper/postage costs, stops manual data-entry errors, and speeds up order fulfillment from days to seconds.',
      },
    ],
    diagramIds: ['ecommerce-edi'],
    analogy:
      'E-Commerce is like an online shopping mall open 24 hours a day, while EDI is like two factories’ computers speaking a shared form language so orders enter the warehouse automatically without paper.',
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
        'E-Commerce Business Models',
        'Advantages & Limitations',
        'EDI Working & Benefits',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'EDI workflow diagram.',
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
      'A Smart Card is a pocket-sized plastic card containing an embedded integrated circuit (microprocessor or secure memory chip) to store and process encrypted data, while Mobile Communication enables wireless voice and packet data exchange across portable devices using cellular radio towers.',
    internalSubtopics: [
      {
        title: '1. Smart Cards: Structure & Types',
        explanation: 'Smart cards provide tamper-resistant cryptographic security far superior to magnetic stripes:',
        points: [
          'Contact Smart Cards: Feature gold-plated electrical pads that physically touch a card reader (e.g., SIM cards, EMV chip bank cards).',
          'Contactless Smart Cards: Contain an internal loop antenna using RFID / NFC radio waves when tapped near a terminal (e.g., Metro transit cards, tap-to-pay cards).',
          'Hybrid / Dual-Interface Cards: Support both physical contact and wireless tap.',
        ],
      },
      {
        title: '2. Applications of Smart Cards',
        explanation:
          'Used in mobile subscriber authentication (SIM), banking/ATM EMV payments, public transit passes, e-Passports, healthcare smart IDs, and secure building access.',
      },
      {
        title: '3. Mobile Communication & Cellular Evolution (1G to 5G)',
        explanation:
          'Cellular networks divide coverage areas into hexagonal "cells," each served by a base station tower, seamlessly handing off calls as users move:',
        points: [
          '1G (Analog): Analog voice calls only, poor security.',
          '2G (GSM / CDMA): Digital voice, SMS text messaging, and encryption.',
          '3G (UMTS / HSPA): Mobile Internet browsing and video calling.',
          '4G (LTE): All-IP high-speed mobile broadband and HD video streaming.',
          '5G: Multi-gigabit throughput, ultra-low latency (~1 ms), and massive IoT device connectivity.',
        ],
      },
    ],
    analogy:
      'A Smart Card is like a tiny locked mini-computer in your wallet, while a cellular mobile network is like passing a baton smoothly from one radio tower to the next as you travel.',
    resourceMapping: {
      primarySources: [
        'Introduction to Computers (Peter Norton, 6th Ed.)',
        'External Educational Reference (Gap Fill)',
      ],
      relevantChaptersAndPages: [
        'Peter Norton Ch. 5 (Lesson 5A: Smart Cards, book pp. 180–181) & Ch. 9 (Lesson 9A: Wireless WAN/WLAN)',
      ],
      internalSubtopics: [
        'Smart Card Types & Applications',
        'Cellular Architecture & 1G–5G Evolution',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'Smart Card types & 1G–5G evolution.',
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
      'Internet Protocol Television (IPTV) is the delivery of television programming and video services over managed IP-based broadband networks rather than traditional over-the-air radio, satellite dish, or coaxial cable broadcasts.',
    internalSubtopics: [
      {
        title: '1. IPTV Architecture & Working',
        explanation:
          'Video feeds from broadcasters or studios are compressed (H.264/H.265) and packetized into IP packets at the Head-End. Packets travel through the provider’s managed IP Core/CDN to the subscriber’s Set-Top Box (STB) or Smart TV, which decodes them for display. Live channels use IP Multicast (one stream shared efficiently), while on-demand movies use IP Unicast.',
      },
      {
        title: '2. Three Core IPTV Services',
        explanation: 'IPTV supports interactive viewing beyond passive broadcasting:',
        points: [
          'Live Television (Multicast): Real-time broadcast TV channels delivered over IP.',
          'Time-Shifted TV (Catch-Up): Allows pausing, rewinding live TV, or replaying shows aired earlier.',
          'Video on Demand (VoD): Lets viewers browse a catalog and stream any movie or series instantly via Unicast.',
        ],
      },
      {
        title: '3. Advantages & Limitations',
        explanation:
          'Advantages include two-way interactivity, crisp HD/4K quality, and sending only the requested channel instead of wasting bandwidth on every channel. Limitations include strict dependence on stable broadband bandwidth and potential buffering during congestion.',
      },
    ],
    tables: [
      {
        caption: 'IPTV vs Traditional Cable / Satellite TV',
        headers: ['Basis', 'IPTV', 'Traditional Cable / Satellite'],
        rows: [
          ['Delivery Technology', 'Packet-switched managed IP broadband', 'Broadcast RF over coax cable or satellite dish'],
          ['Interactivity', 'Two-way interactive (VoD, pause, rewind)', 'Mostly one-way passive broadcast'],
          ['Bandwidth Efficiency', 'Streams only the currently watched channel', 'Broadcasts all channels simultaneously'],
        ],
      },
    ],
    analogy:
      'Traditional TV is like a radio station broadcasting every song to everyone at once, while IPTV is like ordering only the exact show you want delivered straight to your door.',
    resourceMapping: {
      primarySources: ['External Educational Reference (Gap Fill)'],
      relevantChaptersAndPages: [
        'Not covered in Balagurusamy or Peter Norton 6th Ed.; requires standard educational reference.',
      ],
      internalSubtopics: [
        'IPTV Architecture & Working',
        'Live TV, Time-Shifted TV & VoD',
        'IPTV vs Traditional TV',
      ],
      diagramsOrTablesAvailable: true,
      diagramTableNotes: 'IPTV vs Cable/Satellite comparison table.',
      needsExternalResearch: true,
      externalResearchScope: 'Complete topic material: IPTV architecture, unicast/multicast streaming, VoD, and comparison with traditional TV.',
    },
  },
];
