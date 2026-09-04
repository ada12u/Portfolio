import { Project, ServiceItem, CustomerSegment, FaqItem, ResourceItem } from '../../types';

export const COMPANY_INFO = {
  name: 'TechSpaceNG',
  tagline: 'Technology Solutions That Move Your Business Forward',
  summary: 'TechSpaceNG is a full-service technology company providing software and app development, web development, networking and Wi-Fi solutions, server installation and management, IT support and maintenance, and cybersecurity services.',
  description: 'TechSpaceNG delivers reliable software, networking, infrastructure, cybersecurity, and IT solutions designed to help businesses and organizations work smarter, stay connected, and grow.',
  email: 'support@techspacen.com.ng',
  phone: '08087124686',
  phoneFormatted: '+234 808 712 4686',
  website: 'https://techspacen.com.ng/',
  serviceArea: 'Nigeria (Serving businesses, schools, organizations, and hospitality nationwide)',
  logoUrl: 'https://ik.imagekit.io/7ionywppdm/logo.png',
  founder: {
    name: 'Augustine Ada Okewu',
    role: 'Lead Developer, TechSpaceNG',
    credentials: 'BSc Computer Science & IT, TRCN Certified Educator, Researcher',
    avatarUrl: 'https://i.imgur.com/qNy22FM.jpeg',
    bio: 'Augustine brings over 6 years of technical engineering and education experience, bridging theoretical computational science with practical, high-availability technology implementations for real-world enterprise, academic, and business environments.'
  }
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'software-app-development',
    title: 'Software & App Development',
    shortDescription: 'Build custom software and mobile applications tailored to specific business and organizational needs.',
    fullDescription: 'We design, architect, and develop custom software solutions and mobile applications tailored to automate workflows, resolve operational bottlenecks, and scale with organizational growth.',
    iconName: 'Code',
    deliverables: [
      'Custom web & desktop software architecture',
      'Mobile application development (Android & Cross-platform)',
      'Enterprise workflow management systems',
      'Database design and API integration',
      'Quality assurance and user acceptance testing'
    ],
    targetAudience: ['Small Businesses', 'Schools & Universities', 'Enterprises', 'Individuals'],
    process: ['Requirements Discovery', 'System Architecture', 'Agile Development', 'Deployment & User Training']
  },
  {
    id: 'web-development',
    title: 'Web Development',
    shortDescription: 'Modern, responsive and professional websites and web applications built for speed, conversion, and reliability.',
    fullDescription: 'From high-converting corporate web portals to interactive web applications and e-portals, we create accessible, search-engine-ready, and mobile-optimized web presences.',
    iconName: 'Globe',
    deliverables: [
      'Corporate and organizational websites',
      'E-portals and student/staff result systems',
      'Search Engine Optimization (SEO) and structured data',
      'Content management and administrative dashboards',
      'Responsive design across all mobile and desktop devices'
    ],
    targetAudience: ['Businesses', 'Schools', 'Hotels & Hospitality', 'Churches & NGOs'],
    process: ['Wireframing & UI Design', 'Frontend & Backend Engineering', 'Performance Optimization', 'Launch & Monitoring']
  },
  {
    id: 'networking-wifi-solutions',
    title: 'Networking & Wi-Fi Solutions',
    shortDescription: 'Network design, installation, configuration, optimization and enterprise Wi-Fi deployment.',
    fullDescription: 'We deploy robust local area networks (LAN), wireless mesh systems, routers, switches, and structured cabling engineered for uninterrupted business connectivity.',
    iconName: 'Wifi',
    deliverables: [
      'Structured network cabling and patch panel termination',
      'Campus & office-wide Wi-Fi access point deployment',
      'VLAN segmentation and bandwidth management',
      'VPN setup for secure remote team access',
      'Network diagnostics, troubleshooting, and speed tuning'
    ],
    targetAudience: ['Hotels & Hospitality', 'Schools & Campuses', 'Corporate Offices', 'Churches & NGOs'],
    process: ['Site Survey & RF Planning', 'Equipment Specification', 'Cabling & Hardware Setup', 'Coverage & Throughput Verification']
  },
  {
    id: 'server-installation-management',
    title: 'Server Installation & Management',
    shortDescription: 'Server deployment, virtualization, infrastructure management, automated backups and ongoing maintenance.',
    fullDescription: 'We configure and manage local on-premise servers and cloud instances, ensuring mission-critical services, internal file systems, and databases remain secure and continuously accessible.',
    iconName: 'Server',
    deliverables: [
      'On-premise physical server racking and configuration',
      'Virtualization and containerized environments',
      'Local network file sharing and internal communication nodes',
      'Automated data backup routines and disaster recovery plans',
      'OS patching, resource monitoring, and storage management'
    ],
    targetAudience: ['Educational Institutions', 'Growing Businesses', 'Hospitals & Clinics', 'Enterprises'],
    process: ['Infrastructure Audit', 'Server Provisioning', 'Storage & Security Configuration', 'Backup Verification & Maintenance']
  },
  {
    id: 'it-support-maintenance',
    title: 'IT Support & Maintenance',
    shortDescription: 'Reliable technical support, troubleshooting, system maintenance and ongoing IT assistance.',
    fullDescription: 'Our dedicated IT support prevents downtime through proactive hardware and software maintenance, rapid troubleshooting, workstation optimization, and technical helpdesk services.',
    iconName: 'Headphones',
    deliverables: [
      'Scheduled preventive hardware and software maintenance',
      'Prompt remote and on-site troubleshooting',
      'Operating system upgrades and driver configurations',
      'Peripheral and workstation deployment',
      'Staff tech onboarding and IT consulting'
    ],
    targetAudience: ['Small Businesses', 'Offices', 'Schools', 'Churches & Non-Profits'],
    process: ['Initial IT Health Check', 'SLA Agreement Setup', 'Proactive Maintenance', 'Continuous Support Delivery']
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    shortDescription: 'Security-focused solutions designed to protect systems, networks, applications and business data.',
    fullDescription: 'We implement layered defenses, firewall configurations, endpoint security, and access control policies to safeguard your sensitive business data against unauthorized access and threats.',
    iconName: 'ShieldCheck',
    deliverables: [
      'Firewall setup and intrusion prevention',
      'Role-based access control (RBAC) and credential auditing',
      'Endpoint antivirus and malware protection',
      'Data encryption and secure communication channels',
      'Security posture reviews and employee awareness guidance'
    ],
    targetAudience: ['Financial Co-ops', 'Educational Portals', 'Hospitality', 'Commercial Businesses'],
    process: ['Vulnerability Assessment', 'Security Hardening', 'Policy Implementation', 'Continuous Monitoring']
  }
];

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    id: 'small-businesses',
    title: 'Small Businesses',
    description: 'Empower everyday operations with custom inventory tools, reliable office Wi-Fi, dependable workstation IT support, and customer-facing websites.',
    solutions: ['POS & Management software', 'Reliable office Wi-Fi', 'Data backup & workstation maintenance'],
    iconName: 'Briefcase'
  },
  {
    id: 'schools-universities',
    title: 'Schools & Universities',
    description: 'Modernize academic institutions with secure student result verification portals, Computer-Based Testing (CBT) systems, and campus-wide networking.',
    solutions: ['Result verification platforms', 'CBT examination systems', 'Campus Wi-Fi & computer lab setup'],
    iconName: 'GraduationCap'
  },
  {
    id: 'hotels-hospitality',
    title: 'Hotels & Hospitality',
    description: 'Provide guests with seamless high-speed Wi-Fi, robust management applications, secure payment portals, and continuous technical support.',
    solutions: ['Guest Wi-Fi with bandwidth limits', 'Local server file systems', 'Staff communication networks'],
    iconName: 'Building2'
  },
  {
    id: 'churches-ngos',
    title: 'Churches & NGOs',
    description: 'Enhance administrative coordination with member management portals, high-definition audio/video network links, and reliable multi-office connectivity.',
    solutions: ['Member & donation records', 'Live stream network optimization', 'Secure cloud & local backups'],
    iconName: 'HeartHandshake'
  },
  {
    id: 'individuals',
    title: 'Individuals & Professionals',
    description: 'Turn innovative software product ideas into market-ready reality, resolve computer hardware/software challenges, and build personal digital brands.',
    solutions: ['MVP software development', 'Personal portfolio & web tools', 'Hardware & PC optimization'],
    iconName: 'User'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'End-to-End Technology Solutions',
    description: 'From software coding and website launches to network cabling and server configuration, we handle your entire technology stack under one roof.',
    iconName: 'Layers'
  },
  {
    title: 'Reliable & Scalable Infrastructure',
    description: 'We build systems designed to withstand daily operational demands and gracefully scale as your customer base and staff expand.',
    iconName: 'Cpu'
  },
  {
    title: 'Professional Technical Support',
    description: 'Direct access to experienced technical professionals who respond quickly to prevent downtime and keep your systems operational.',
    iconName: 'CheckCircle2'
  },
  {
    title: 'Security-Focused Approach',
    description: 'Security is baked into our software code, access controls, network boundaries, and server deployment procedures from day one.',
    iconName: 'Shield'
  },
  {
    title: 'Practical Business Solutions',
    description: 'We prioritize straightforward, cost-effective technology that directly addresses real business challenges without unnecessary overhead.',
    iconName: 'TrendingUp'
  },
  {
    title: 'Long-Term Technology Partnership',
    description: 'We do not simply build and walk away. TechSpaceNG provides continuous upgrades, regular maintenance, and ongoing technical guidance.',
    iconName: 'Handshake'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is TechSpaceNG?',
    answer: 'TechSpaceNG is a full-service technology company providing software development, web development, networking & Wi-Fi solutions, server installation and management, IT support & maintenance, and cybersecurity services for businesses, educational institutions, hospitality providers, NGOs, and individuals.',
    category: 'General'
  },
  {
    question: 'What services does TechSpaceNG provide?',
    answer: 'TechSpaceNG provides six primary technology services: (1) Custom Software & App Development, (2) Modern Web Development, (3) Enterprise Networking & Wi-Fi Solutions, (4) Server Installation & Infrastructure Management, (5) IT Support & Routine Maintenance, and (6) Cybersecurity & System Protection.',
    category: 'Services'
  },
  {
    question: 'Does TechSpaceNG develop custom software and web applications?',
    answer: 'Yes. We engineer customized software and web applications including product management tools, educational portals, computerized examination systems, cooperative society platforms, and automated workflow engines tailored to specific operational requirements.',
    category: 'Software'
  },
  {
    question: 'Does TechSpaceNG install Wi-Fi and network infrastructure?',
    answer: 'Yes. We provide complete network planning, structured Ethernet cabling, router and switch configuration, VLAN segmentation, and high-performance Wi-Fi access point deployment for schools, hotels, offices, and multi-building campuses.',
    category: 'Networking'
  },
  {
    question: 'Does TechSpaceNG provide server installation and management?',
    answer: 'Yes. We set up physical and virtual on-premise servers (such as HPE ProLiant and Dell nodes) as well as cloud instances, configure local file sharing, set up automated backup routines, and manage ongoing system health.',
    category: 'Servers'
  },
  {
    question: 'Does TechSpaceNG provide IT support and routine maintenance?',
    answer: 'Yes. We offer both proactive IT maintenance contracts and on-demand technical troubleshooting to diagnose hardware failures, optimize workstation performance, and maintain operational stability.',
    category: 'Support'
  },
  {
    question: 'Does TechSpaceNG provide cybersecurity services?',
    answer: 'Yes. We implement firewall configurations, role-based access controls, malware defense, secure credential storage, and network isolation to protect organizational assets from unauthorized access and data loss.',
    category: 'Security'
  },
  {
    question: 'Who can use TechSpaceNG\'s services?',
    answer: 'Our solutions are tailored for small and medium businesses, educational institutions (schools, colleges, polytechnics, universities), hospitality businesses (hotels, resorts), churches and non-governmental organizations, and individual entrepreneurs.',
    category: 'General'
  },
  {
    question: 'How can someone get a quote or contact TechSpaceNG?',
    answer: 'You can reach TechSpaceNG directly via email at support@techspacen.com.ng, call or WhatsApp 08087124686 (+234 808 712 4686), or submit an inquiry through our online contact form at https://techspacen.com.ng/contact.',
    category: 'Contact'
  }
];

export const COMPANY_PROJECTS: Project[] = [
  {
    id: 'techpro',
    slug: 'techpro',
    title: 'TechPro - Product Management System',
    description: 'A comprehensive product management workspace engineered for techies and developers. Features real-time workspace analytics, project tracking, markdown notes, document vault, and role management.',
    category: 'Software & Apps',
    imageUrl: 'https://ik.imagekit.io/7ionywppdm/techpro.png',
    tags: ['React', 'TypeScript', 'Product Management', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://techpro-ruby.vercel.app/',
    githubUrl: 'https://github.com',
    featured: true,
    clientType: 'Tech Teams & Software Creators',
    highlights: [
      'Real-time workspace statistics and project completion rate tracking',
      'Secure document vault and markdown note documentation logs',
      'Intuitive dashboard layout with active status indicators'
    ]
  },
  {
    id: 'statement-of-result-verification',
    slug: 'statement-of-result-verification',
    title: 'Statement of Result Issuance & Verification System',
    description: 'The official digital platform for Federal College of Education (Technical) Bichi. Enables real-time, institutional-grade security verification for academic credentials and statement of results.',
    category: 'Educational & Management Systems',
    imageUrl: 'https://ik.imagekit.io/7ionywppdm/Statement.png',
    tags: ['React', 'Credential Verification', 'Security', 'Node.js', 'Portal'],
    liveUrl: 'https://result-ten-nu.vercel.app/',
    githubUrl: 'https://github.com',
    featured: true,
    clientType: 'Federal College of Education (Technical) Bichi',
    highlights: [
      'Real-time student academic result verification portal',
      'Dual portal architecture: public verification and authenticated staff login',
      'Institutional security hardening preventing credential falsification'
    ]
  },
  {
    id: 'kids-sweet-home',
    slug: 'kids-sweet-home',
    title: 'Kids Sweet Home - Daycare & Preschool Portal',
    description: 'A modern, responsive web application and digital presence for Kids Sweet Home Daycare & Preschool in Bauchi, Nigeria. Features early childhood program showcases, curriculum highlights, admissions inquiry system, and facility gallery.',
    category: 'Educational & Management Systems',
    imageUrl: 'https://ik.imagekit.io/7ionywppdm/Screenshot%20From%202026-09-04%2014-11-34.png',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Daycare & Preschool', 'Education Portal', 'Vercel'],
    liveUrl: 'https://kidshome-murex.vercel.app/',
    githubUrl: 'https://github.com',
    featured: true,
    clientType: 'Kids Sweet Home Daycare & Preschool (Bauchi)',
    highlights: [
      'Comprehensive program guides for crèche, toddler daycare, and nursery preschool education',
      'Interactive parent inquiry, admissions workflow, and contact communication channels',
      'High-performance Next.js architecture with structured Schema.org daycare metadata and mobile optimization'
    ]
  },
  {
    id: 'officeconnect',
    slug: 'officeconnect',
    title: 'OfficeConnect - LAN File Sharing & Conferencing',
    description: 'A locally hosted file sharing and internal communication suite built for ICT teams. Includes high-speed LAN file transfer, voice & video conferencing, correspondence management, and audit logs.',
    category: 'Networking & Infrastructure',
    imageUrl: 'https://ik.imagekit.io/7ionywppdm/officeconnect.png',
    tags: ['LAN Storage', 'Voice & Video Conferencing', 'File Sharing', 'React', 'Node.js'],
    githubUrl: 'https://github.com',
    featured: true,
    clientType: 'ICT Departments & Enterprise LANs',
    highlights: [
      'High-speed local network file transfer independent of external internet bandwidth',
      'Internal department chat, correspondence tracking, and audit logging',
      'System administrator dashboard deployed on HPE ProLiant DL360 Gen10 infrastructure'
    ]
  },
  {
    id: 'school-management-system',
    slug: 'school-management-system',
    title: 'School Management System',
    description: 'A comprehensive system for managing student records, grades, attendance, and school finances. Built with a focus on usability for administrators and teachers.',
    category: 'Educational & Management Systems',
    imageUrl: 'https://i.imgur.com/XEiIjfy.png',
    tags: ['Node.js', 'Express', 'MongoDB', 'React'],
    githubUrl: 'https://github.com',
    featured: true,
    clientType: 'Primary & Secondary Schools',
    highlights: [
      'Centralized student biodata and academic record database',
      'Automated term-by-term grade calculation and report card generation',
      'Fee payment tracking and finance reconciliation'
    ]
  },
  {
    id: 'cooperative-management-portal',
    slug: 'cooperative-management-portal',
    title: 'Cooperative Management Portal',
    description: 'A secure portal for cooperative societies to manage members, contributions, loans, and dividends. Features role-based access control and detailed reporting.',
    category: 'Web Applications',
    imageUrl: 'https://i.imgur.com/SMs2OHU.png',
    tags: ['Python', 'Django', 'PostgreSQL', 'JavaScript'],
    githubUrl: 'https://github.com',
    featured: false,
    clientType: 'Cooperative Societies & Credit Unions',
    highlights: [
      'Role-based access control for members, treasurers, and executives',
      'Automated loan repayment schedules and dividend distribution formulas',
      'Exportable financial audit statements and transaction ledgers'
    ]
  },
  {
    id: 'cbt-examination-system',
    slug: 'cbt-examination-system',
    title: 'CBT Examination System',
    description: 'A robust computer-based testing platform with features like timed exams, question randomization, automatic grading, and performance analytics.',
    category: 'Educational & Management Systems',
    imageUrl: 'https://i.imgur.com/F7SHytk.png',
    tags: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
    githubUrl: 'https://github.com',
    featured: false,
    clientType: 'Colleges & Assessment Centers',
    highlights: [
      'Anti-cheat timed exam sessions with randomized question and answer pools',
      'Instantaneous automated grading and detailed scoring breakdown',
      'High-concurrency support using real-time WebSockets'
    ]
  },
  {
    id: 'tax-management-application',
    slug: 'tax-management-application',
    title: 'Tax Management Application',
    description: 'A user-friendly application to help individuals and small businesses calculate, track, and manage their tax obligations efficiently.',
    category: 'Software & Apps',
    imageUrl: 'https://i.imgur.com/pP1Jb8v.png',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Firebase'],
    githubUrl: 'https://github.com',
    featured: false,
    clientType: 'Individuals & Small Enterprises',
    highlights: [
      'Automated tax brackets computation according to statutory standards',
      'Deduction tracking and receipt document uploads',
      'Clear compliance deadline reminders and visual summaries'
    ]
  }
];

export const COMPANY_RESOURCES: ResourceItem[] = [
  {
    id: 'sorting-algorithms-study',
    title: 'A Comparative Study of Sorting Algorithms Efficiency and Performance in Nigerian Data Systems',
    type: 'Research Publication',
    description: 'An empirical academic investigation assessing computational performance, time complexity, and memory efficiency across core sorting algorithms when executed on regional database workloads.',
    url: 'https://www.researchgate.net/publication/391595677_A_COMPARATIVE_STUDY_OF_SORTING_ALGORITHMS_EFFICIENCY_AND_PERFORMANCE_IN_NIGERIAN_DATA_SYSTEMS?_tp=eyJjb250ZXh0Ijp7InBhZ2UiOiJwcm9maWxlIiwicHJldmlvdXNQYWdlIjpudWxsLCJwb3NpdGlvbiI6InBhZ2VDb250ZW50In19',
    authors: 'Augustine Ada Okewu',
    publishedDate: 'Published Research',
    topics: ['Computer Science', 'Algorithm Optimization', 'Database Performance', 'Data Systems']
  },
  {
    id: 'predictive-maintenance-iiot',
    title: 'Enhancing Machine Learning Models for Predictive Maintenance in Industrial IoT Systems',
    type: 'Research in Progress',
    description: 'Ongoing research initiative focused on deploying localized machine learning architectures to forecast equipment failure, reduce industrial downtime, and optimize maintenance schedules in smart sensor environments.',
    authors: 'Augustine Ada Okewu',
    publishedDate: 'Ongoing MSc Research',
    topics: ['Machine Learning', 'Industrial IoT (IIoT)', 'Predictive Maintenance', 'Edge Computing']
  },
  {
    id: 'on-premise-vs-cloud-guide',
    title: 'On-Premise LAN Servers vs. Cloud Storage: A Guide for Growing Nigerian Organizations',
    type: 'Technical Guide',
    description: 'A practical decision guide outlining when local on-premise infrastructure (e.g. OfficeConnect on local servers) saves internet costs and accelerates file collaboration versus cloud deployments.',
    readTime: '6 min read',
    publishedDate: 'TechSpaceNG Insights',
    topics: ['Server Architecture', 'LAN Storage', 'Cost Optimization', 'IT Infrastructure']
  },
  {
    id: 'wifi-security-best-practices',
    title: 'Essential Wi-Fi and Network Security Best Practices for Hotels and Offices',
    type: 'Technical Guide',
    description: 'How to properly isolate guest Wi-Fi from internal business systems using VLAN segmentation, bandwidth throttling, and firewall rule enforcement.',
    readTime: '5 min read',
    publishedDate: 'TechSpaceNG Insights',
    topics: ['Networking', 'Cybersecurity', 'Hotels & Hospitality', 'Network Segmentation']
  }
];
