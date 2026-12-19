export type Language = 'en' | 'si';

export const CONTACT_PHONE_DISPLAY = '+94 78 177 6315';
export const CONTACT_PHONE_LOCAL = '078 177 6315';
export const WHATSAPP_NUMBER = '94781776315';
export const CONTACT_EMAIL = 'codecraftsolutionslk@gmail.com';

export interface ProjectItem {
  name: string;
  description: string;
  shortdescription?: string;
  image: string;
  link: string;
  repoLink?: string;
  isLive?: boolean;
  isNew?: boolean;
  isMobileOrGame?: boolean;
  category: string;
  tags: string[];
  challenge: string;
  solution: string;
  highlights: string[];
}

export const projectsData: ProjectItem[] = [
  {
    name: "NOVERA '26 — Runway Voting",
    category: 'Real-Time Event Platform',
    description:
      'Real-time fashion runway & pageant live audience voting platform with QR access, live leaderboards, and analytics.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://novera-voting-system.vercel.app',
    repoLink: 'https://github.com/deshan2004/novera-voting-system',
    isLive: true,
    isNew: true,
    tags: ['Next.js', 'TypeScript', 'Spring Boot', 'Firebase'],
    challenge:
      'Live runway events needed fraud-resistant audience voting capable of handling hundreds of simultaneous mobile votes without lag.',
    solution:
      'Engineered a Next.js + Spring Boot + Firebase Firestore real-time architecture with instant QR onboarding and live admin analytics.',
    highlights: [
      'Sub-second live leaderboard updates across audience & stage screens',
      'QR-code instant mobile access with duplicate-vote protection',
      'Real-time organizer control panel & live analytics dashboard'
    ]
  },
  {
    name: 'KethPiyasa — Agri B2B Marketplace',
    category: 'B2B E-Commerce Marketplace',
    description:
      'Direct Farmer-to-Buyer B2B agricultural marketplace with bulk produce bidding, price negotiation, and escrow settlements.',
    image:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://keth-piyasa.vercel.app',
    repoLink: 'https://github.com/deshan2004/KethPiyasa',
    isLive: true,
    isNew: true,
    tags: ['Next.js', 'TypeScript', 'Node.js', 'Firebase'],
    challenge:
      'Sri Lankan farmers and wholesale buyers lacked a transparent digital marketplace to negotiate bulk harvest pricing directly.',
    solution:
      'Built a trilingual B2B marketplace featuring multi-role portals, advance harvest booking, map-based discovery, and escrow workflows.',
    highlights: [
      'Direct farmer-to-buyer bulk bidding & real-time price negotiation',
      'Multi-role dashboards with trilingual (EN / සිං / தமிழ்) support',
      'Advance harvest booking & secure escrow settlement tracking'
    ]
  },
  {
    name: 'RIGA Dance Academy',
    category: 'Brand & Academy Platform',
    description:
      'Modern interactive web platform, class showcase, and enrollment experience built for a premier dance academy.',
    image:
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://groove-academy-wine.vercel.app',
    repoLink: 'https://github.com/deshan2004/RIGA-Dance-Academy',
    isLive: true,
    isNew: true,
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    challenge:
      'The academy needed a vibrant, mobile-first digital presence to showcase dance programs, schedules, and simplify student registrations.',
    solution:
      'Designed a high-energy Next.js web platform with fluid motion, structured program schedules, and frictionless inquiry flows.',
    highlights: [
      'High-impact visual choreography showcase & responsive UI',
      'Structured class schedules, instructor spotlights & student registration',
      'Optimized Core Web Vitals & fast mobile loading'
    ]
  },
  {
    name: 'ShedLK — Fuel & Queue Tracker',
    category: 'Mobile Crowd-Sourced App',
    description:
      'Real-time fuel availability and live station queue tracking mobile application for commuters across Sri Lanka.',
    image:
      'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/ShedLK',
    isNew: true,
    isMobileOrGame: true,
    tags: ['React Native', 'Expo', 'Supabase', 'PostGIS'],
    challenge:
      'Commuters needed accurate, geospatial visibility into nearby fuel station stock levels and real-time queue lengths.',
    solution:
      'Built a cross-platform React Native (Expo) mobile app powered by Supabase PostGIS geospatial queries and live status updates.',
    highlights: [
      'PostGIS-powered nearest station search & live map pins',
      'Real-time fuel type availability (Petrol 92/95, Auto/Super Diesel)',
      'Community-verified queue time & stock status updates'
    ]
  },
  {
    name: 'Bonchi — Food Ordering App',
    category: 'Mobile Commerce App',
    description:
      'Sri Lankan culinary ordering and delivery mobile app with spice customization, smart cart, and real-time order tracking.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/food-ordering-system',
    isNew: true,
    isMobileOrGame: true,
    tags: ['Flutter', 'Dart', 'Supabase'],
    challenge:
      'Local restaurants wanted a native-performing mobile ordering experience tailored to Sri Lankan dishes and spice preferences.',
    solution:
      'Crafted a Flutter + Supabase mobile application with dark/light themes, spice-level selectors, smart cart state, and live order tracking.',
    highlights: [
      'Smooth 60fps Flutter UI with Dark & Light mode support',
      'Customizable spice levels, add-ons & smart cart management',
      'Supabase Auth & real-time PostgreSQL order status updates'
    ]
  },
  {
    name: 'FinTrack — Expense Tracker',
    category: 'FinTech Web Application',
    description:
      'Full-stack personal and business expense tracking platform with budget analytics and PostgreSQL persistence.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/fintrack-expense-tracker',
    isNew: true,
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    challenge:
      'Users needed clear visibility into recurring expenses, category budgets, and monthly cashflow trends without spreadsheet clutter.',
    solution:
      'Built a React + Express + PostgreSQL full-stack financial dashboard with interactive charts, filters, and RESTful data security.',
    highlights: [
      'Real-time income vs. expense analytics & category breakdowns',
      'Normalized PostgreSQL relational schema with Express REST API',
      'Fast transaction filtering, search & budget alerts'
    ]
  },
  {
    name: 'Boundary Line — 3D Cricket Game',
    category: '3D Game Engineering',
    description:
      '3D International Cricket game built in Unity 6 URP with realistic physics, 11v11 AI fielding, DRS reviews, and broadcast HUD.',
    image:
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/boundary-line-cricket-game',
    isNew: true,
    isMobileOrGame: true,
    tags: ['Unity 6 URP', 'C#', '3D Physics', 'AI'],
    challenge:
      'Simulating authentic cricket ball swing/spin physics, intelligent 11-player fielding formations, and TV-style DRS replays in 3D.',
    solution:
      'Developed in Unity 6 URP with custom C# aerodynamics, state-driven AI fielders, 3rd-Umpire ball-tracking DRS, and broadcast UI.',
    highlights: [
      'Realistic seam, swing & spin ball physics with timing-based batting',
      'Autonomous 11v11 AI fielding & dynamic captaincy presets',
      '3rd Umpire DRS Hawk-Eye trajectory review & broadcast scoreboard HUD'
    ]
  },
  {
    name: 'Health & Wellness App',
    category: 'Native Android App',
    description:
      'Native Android wellness companion featuring a real-time BMI calculator, nutritional guidelines, and Material 3 UI.',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/Health-Wellness-App',
    isNew: true,
    isMobileOrGame: true,
    tags: ['Kotlin', 'Android', 'Material 3'],
    challenge:
      'Delivering an offline-capable, lightweight Android wellness companion with clean Material Design 3 ergonomics.',
    solution:
      'Engineered natively with Kotlin and Material 3 components featuring instant BMI diagnostics and categorized wellness guidance.',
    highlights: [
      'Instant BMI computation with personalized health category guidance',
      'Material Design 3 adaptive UI & smooth RecyclerView feeds',
      'Curated nutrition, hydration & daily fitness routines'
    ]
  },
  {
    name: 'ShelfLife-AI',
    category: 'AI Retail SaaS',
    description:
      'AI-powered retail inventory management system using OCR technology to eliminate expiry losses.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://shelf-life-ai.vercel.app/dashboard',
    repoLink: 'https://github.com/deshan2004/ShelfLife-AI',
    isLive: true,
    tags: ['React', 'OCR', 'Tesseract.js'],
    challenge:
      'Small and medium retailers lose significant revenue to unnoticed product expirations and manual stock entry errors.',
    solution:
      'Integrated Tesseract.js OCR and barcode scanning into a smart React dashboard that flags near-expiry inventory automatically.',
    highlights: [
      'Camera-based OCR expiry date & barcode capture',
      'Automated colour-coded expiry alerts & discount recommendations',
      'Real-time stock valuation & profit protection analytics'
    ]
  },
  {
    name: 'CodePulse',
    category: 'DevOps & SQA Platform',
    description:
      'Automated Software Quality Assurance Dashboard built with FastAPI, Next.js, and SonarQube.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://code-pulse-jzq7.vercel.app/',
    repoLink: 'https://github.com/deshan2004/CodePulse',
    isLive: true,
    tags: ['FastAPI', 'Next.js', 'SonarQube'],
    challenge:
      'Engineering teams needed a unified dashboard combining static code analysis, security vulnerability tracking, and live endpoint uptime.',
    solution:
      'Connected Python FastAPI microservices with SonarQube and a Next.js analytics UI for continuous code quality visibility.',
    highlights: [
      'Automated code smell, bug & security hotspot scanning',
      'Real-time API endpoint latency & health monitoring',
      'Clean executive quality scorecards & trend graphs'
    ]
  },
  {
    name: 'Neth-Sawan',
    category: 'AI Accessibility Platform',
    description:
      'AI-driven accessibility platform for the hearing impaired with speech-to-sign translation.',
    image:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://neth-sawan.vercel.app',
    repoLink: 'https://github.com/deshan2004/Neth-Sawan',
    isLive: true,
    tags: ['React', 'TensorFlow.js', 'Web Speech API'],
    challenge:
      'Bridging everyday communication barriers for the hearing-impaired community directly in the browser without specialized hardware.',
    solution:
      'Combined TensorFlow.js computer vision with the Web Speech API for real-time speech transcription, sign translation, and sound alerts.',
    highlights: [
      'Browser-native real-time speech-to-text & visual sign cues',
      'TensorFlow.js client-side object & gesture recognition',
      'Accessible high-contrast interface designed for inclusivity'
    ]
  },
  {
    name: 'Kingswood-Connect',
    category: 'Community Portal',
    description: 'School networking and community connection platform.',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://kingswood-connect.vercel.app',
    repoLink: 'https://github.com/deshan2004/Kingswood-Connect',
    isLive: true,
    tags: ['React', 'Full-Stack', 'Vercel'],
    challenge:
      'Connecting alumni, students, and school societies through a centralized digital hub for announcements, events, and mentorship.',
    solution:
      'Built a responsive React community platform deployed on Vercel with event feeds, member networking, and fast mobile navigation.',
    highlights: [
      'Centralized alumni & student networking directory',
      'Interactive event announcements & community updates',
      'Responsive cross-device design'
    ]
  },
  {
    name: 'Edu-Connect',
    category: 'EdTech LMS',
    description: 'Educational Learning Management System platform.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://edu-connect-rust-eta.vercel.app',
    repoLink: 'https://github.com/deshan2004/Edu-Connect',
    isLive: true,
    tags: ['LMS', 'Web App', 'Vercel'],
    challenge:
      'Delivering structured digital coursework, student progress tracking, and instructor resource sharing in one intuitive portal.',
    solution:
      'Architected a clean web-based Learning Management System optimized for fast content delivery on both desktop and mobile.',
    highlights: [
      'Course modules, digital learning materials & student dashboards',
      'Streamlined UX for both lecturers and students',
      'Cloud-deployed on Vercel for instant global access'
    ]
  },
  {
    name: 'Sky-Drifter',
    category: '2D Web Arcade Game',
    description:
      'High-performance 2D platformer developed using the Phaser 3 game engine.',
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://deshan2004.github.io/Sky-Drifter/',
    repoLink: 'https://github.com/deshan2004/Sky-Drifter',
    isLive: true,
    isMobileOrGame: true,
    tags: ['Phaser 3', 'JavaScript', '2D Game'],
    challenge:
      'Delivering a responsive 60fps arcade platformer directly inside modern web browsers with zero installation.',
    solution:
      'Built on Phaser 3 with modular game-state management, real-time physics collisions, glassmorphic menus, and local leaderboard storage.',
    highlights: [
      'Smooth 60fps HTML5 canvas rendering & arcade physics',
      'Dynamic level progression & persistent local high-scores',
      'Instant browser play with zero plugins'
    ]
  },
  {
    name: 'CineMate',
    category: 'Entertainment Web App',
    description:
      'A sleek movie & TV show discovery web app with real-time data integration.',
    image:
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://deshan2004.github.io/CineMate/',
    repoLink: 'https://github.com/deshan2004/CineMate',
    isLive: true,
    tags: ['JavaScript', 'REST API', 'Dark UI'],
    challenge:
      'Helping movie enthusiasts search, filter, and bookmark trending films and series through an ultra-fast dark cinema UI.',
    solution:
      'Integrated live movie database REST APIs with instant search debouncing, rating badges, and persistent watchlist favorites.',
    highlights: [
      'Real-time movie & TV catalog search with ratings & trailers',
      'Personalized favorites watchlist stored locally',
      'Cinema-inspired responsive dark interface'
    ]
  },
  {
    name: 'TailWatch',
    category: 'Social Impact Platform',
    description:
      'Community-Powered Stray Dog Care & Rabies Prevention platform.',
    image:
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://deshan2004.github.io/TailWatch/',
    repoLink: 'https://github.com/deshan2004/TailWatch',
    isLive: true,
    tags: ['Community', 'Web Platform'],
    challenge:
      'Coordinating community stray animal rescue, vaccination tracking, and public rabies prevention awareness.',
    solution:
      'Created an accessible community reporting and welfare coordination web platform connecting volunteers and rescue teams.',
    highlights: [
      'Community stray sighting & vaccination awareness hub',
      'Adoption & rescue volunteer coordination workflows',
      'Mobile-friendly interface for quick field reporting'
    ]
  },
  {
    name: 'Employee Project Management',
    category: 'Enterprise ERP Tool',
    description: 'Employee project management system built with PHP.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://employee-project-managment-system.vercel.app',
    repoLink: 'https://github.com/deshan2004/employee-project-managment-system',
    isLive: true,
    tags: ['PHP', 'MySQL', 'Dashboard'],
    challenge:
      'Centralizing employee task assignments, project milestones, and departmental progress tracking.',
    solution:
      'Developed a role-based PHP & MySQL management portal for assigning projects, tracking deadlines, and reviewing team output.',
    highlights: [
      'Role-based admin & employee task portals',
      'Project deadline & milestone status tracking',
      'Relational database reporting'
    ]
  },
  {
    name: 'Ultimate Guessing Game',
    category: 'Interactive Python App',
    description:
      'Modular, menu-driven Python application featuring multiple guessing games.',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://ultimate-guessing-game-python-ufca4jfzddoh3ovzjwg9dm.streamlit.app/',
    isLive: true,
    isMobileOrGame: true,
    tags: ['Python', 'Streamlit'],
    challenge:
      'Transforming modular Python game logic into an interactive web-accessible multi-mode experience.',
    solution:
      'Built and deployed a Streamlit web interface wrapping modular Python game modes with live score tracking.',
    highlights: [
      'Multiple difficulty levels & interactive game modes',
      'Live browser deployment powered by Streamlit',
      'Clean modular Python architecture'
    ]
  },
  {
    name: 'ChatBot (LearnBot)',
    category: 'Desktop EdTech App',
    description:
      'Desktop-based interactive programming learning platform built with Python and Tkinter.',
    image:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/ChatBot',
    tags: ['Python', 'Tkinter', 'EdTech'],
    challenge:
      'Making foundational programming concepts approachable for beginners through conversational analogies and self-paced quizzes.',
    solution:
      'Built a Python + Tkinter interactive desktop tutor featuring guided lessons, conversational Q&A, and built-in assessments.',
    highlights: [
      'Conversational coding lessons with real-world analogies',
      'Built-in quiz & progress assessment engine',
      'Offline-ready Python Tkinter desktop interface'
    ]
  },
  {
    name: 'E-commerce Search Automation',
    category: 'Automated QA Suite',
    description:
      'Automated UI testing project to verify e-commerce search features using Selenium WebDriver.',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/E-commerce-Website-Search-Automation',
    tags: ['Selenium', 'Java', 'Maven'],
    challenge:
      'Ensuring zero regressions across e-commerce product search, filtering, and edge-case query handling.',
    solution:
      'Engineered an automated Selenium WebDriver + Java + Maven test suite covering functional, boundary, and negative search scenarios.',
    highlights: [
      'Automated browser regression testing with Selenium WebDriver',
      'Page Object Model maintainable Java test architecture',
      'Repeatable Maven CI-ready test execution'
    ]
  },
  {
    name: 'Airline-Ticketing-Centre',
    category: 'Core Java System',
    description:
      'Java-based Airline Ticketing Centre featuring OOP architecture and automated waiting-list queues.',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/Airline-Ticketing-Centre-Program-',
    tags: ['Java', 'OOP', 'Queues'],
    challenge:
      'Managing seat allocations, cancellations, and automatic waiting-list promotions reliably.',
    solution:
      'Implemented clean Object-Oriented Java architecture with circular waiting-list queues and persistent file I/O storage.',
    highlights: [
      'Automated FIFO waiting-list seat allocation on cancellation',
      'Object-Oriented passenger & cabin management',
      'File I/O state persistence & exportable reports'
    ]
  },
  {
    name: 'BankAccount Unit Testing',
    category: 'SQA & Unit Verification',
    description:
      'Unit testing implementation for a Java BankAccount system using JUnit 5.',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/BankAccount-Unit-Testing-JUnit',
    tags: ['Java', 'JUnit 5', 'SQA'],
    challenge:
      'Verifying financial deposit, withdrawal, overdraft, and boundary conditions with deterministic automated unit tests.',
    solution:
      'Created comprehensive JUnit 5 parameterized assertions and exception verification suites accompanied by full SQA documentation.',
    highlights: [
      '100% critical-path verification of financial transactions',
      'Boundary-value & exception testing with JUnit 5',
      'Detailed SQA defect & coverage reporting'
    ]
  },
  {
    name: 'Social Media Analysis',
    category: 'Statistical Research',
    description:
      'Statistical analysis of social media addiction among students using SPSS.',
    image:
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75',
    link: 'https://github.com/deshan2004/student-social-media-analysis',
    tags: ['SPSS', 'Data Analysis'],
    challenge:
      'Quantifying the correlation between daily social media usage patterns, academic performance, and student wellbeing.',
    solution:
      'Conducted structured survey data collection, hypothesis testing, and regression modeling in IBM SPSS.',
    highlights: [
      'Quantitative correlation & regression analysis in SPSS',
      'Clean data visualization & demographic insights',
      'Evidence-based academic & wellbeing recommendations'
    ]
  }
];

export const uiCopy = {
  en: {
    nav: {
      about: 'About',
      showreel: 'Showreel',
      services: 'Services',
      process: 'Process',
      projects: 'Projects',
      estimator: 'Estimator',
      packages: 'Packages',
      contact: 'Contact',
      freeQuote: 'Free Quote'
    },
    hero: {
      badge: 'Next-Gen Software Studio · Available for New Projects',
      titlePre: 'Building',
      titleHighlight1: 'Modern Web',
      titleMid: '&',
      titleHighlight2: 'Mobile Solutions',
      titlePost: 'For Your Business',
      craftingLabel: 'Crafting:',
      subtitle:
        'We transform your innovative ideas into powerful, high-performing websites, scalable databases, and mobile applications tailored to drive your success.',
      ctaPrimary: 'Get a Free Quote',
      ctaShowreel: 'Watch Showreel',
      ctaPortfolio: 'View Portfolio'
    },
    stats: [
      { target: 23, suffix: '+', label: 'Projects Shipped', color: 'text-cyan-400' },
      { target: 2, suffix: '+', label: 'Years Experience', color: 'text-green-400' },
      { target: 100, suffix: '%', label: 'Client Satisfaction', color: 'text-cyan-400' },
      { target: 24, suffix: '/7', label: 'Dedicated Support', color: 'text-green-400' }
    ],
    about: {
      eyebrow: 'About CodeCraft Solutions',
      titlePre: 'Who',
      titleHighlight: 'We Are',
      p1: 'At CodeCraft Solutions, we are a passionate technology agency committed to delivering cutting-edge digital experiences. We specialize in full-stack web application development, custom mobile app solutions, and robust enterprise software designed to scale your business.',
      p2: 'From intuitive user interfaces and resilient cloud databases to AI-powered automation and quality assurance, every product we ship is crafted for speed, security, and measurable growth.'
    },
    services: {
      eyebrow: 'What We Build',
      titlePre: 'Our',
      titleHighlight: 'Services',
      requestBtn: 'Request This Service'
    },
    process: {
      eyebrow: 'How We Work',
      titlePre: 'From Idea to',
      titleHighlight: 'Production Launch',
      subtitle:
        'A transparent, agile 4-step engineering workflow designed to deliver your project on time and defect-free.'
    },
    projects: {
      eyebrow: 'Proven Track Record',
      titlePre: 'Featured & Latest',
      titleHighlight: 'Projects',
      subtitle:
        'Click any project card to explore its full Case Study, architecture, and live demo.',
      caseStudyBtn: 'Case Study'
    },
    estimator: {
      eyebrow: 'Instant Scope Planner',
      titlePre: 'Build Your',
      titleHighlight: 'Custom Project Scope',
      subtitle:
        'Select what you need below and send your tailored project brief directly to our WhatsApp in one click.'
    },
    packages: {
      eyebrow: 'Tailored Solutions',
      titlePre: 'Service',
      titleHighlight: 'Packages',
      subtitle:
        'Flexible solutions tailored to your business needs. Connect with us on WhatsApp for a personalized quote.',
      whatsappBtn: 'Connect on WhatsApp'
    },
    testimonials: {
      eyebrow: 'Client Feedback',
      titlePre: 'Client',
      titleHighlight: 'Testimonials'
    },
    faq: {
      eyebrow: 'Got Questions?',
      titlePre: 'Frequently Asked',
      titleHighlight: 'Questions'
    },
    contact: {
      eyebrow: 'Start a Conversation',
      titlePre: "Let's",
      titleHighlight: 'Talk',
      subtitle:
        'Ready to transform your ideas into reality? Call, WhatsApp, book a free 15-min consultation, or send us a message below.',
      bookCallBtn: 'Book Free 15-Min Discovery Call'
    }
  },
  si: {
    nav: {
      about: 'අප ගැන',
      showreel: 'වීඩියෝව',
      services: 'සේවාවන්',
      process: 'ක්‍රියාවලිය',
      projects: 'ව්‍යාපෘති',
      estimator: 'වියදම් සැලසුම',
      packages: 'පැකේජ',
      contact: 'සම්බන්ධ වන්න',
      freeQuote: 'නොමිලේ Quote'
    },
    hero: {
      badge: 'නවීන Software ආයතනය · නව ව්‍යාපෘති සඳහා විවෘතයි',
      titlePre: 'ඔබේ ව්‍යාපාරයට ගැළපෙන',
      titleHighlight1: 'Modern Web',
      titleMid: 'සහ',
      titleHighlight2: 'Mobile විසඳුම්',
      titlePost: 'අපෙන්',
      craftingLabel: 'විශේෂත්වය:',
      subtitle:
        'ඔබේ ව්‍යාපාරික අදහස් වේගවත්, ආරක්ෂිත සහ ආකර්ෂණීය Web Applications, Mobile Apps සහ AI පද්ධති බවට පත් කරමින් ඔබේ සාර්ථකත්වය වේගවත් කරන්නෙමු.',
      ctaPrimary: 'නොමිලේ Quote එකක් ගන්න',
      ctaShowreel: 'වීඩියෝව බලන්න',
      ctaPortfolio: 'Portfolio බලන්න'
    },
    stats: [
      { target: 23, suffix: '+', label: 'සාර්ථක ව්‍යාපෘති', color: 'text-cyan-400' },
      { target: 2, suffix: '+', label: 'වසරක පළපුරුද්ද', color: 'text-green-400' },
      { target: 100, suffix: '%', label: 'පාරිභෝගික තෘප්තිය', color: 'text-cyan-400' },
      { target: 24, suffix: '/7', label: 'තාක්ෂණික සහාය', color: 'text-green-400' }
    ],
    about: {
      eyebrow: 'CodeCraft Solutions ගැන',
      titlePre: 'අපි',
      titleHighlight: 'කවුද?',
      p1: 'CodeCraft Solutions යනු නවීනතම තාක්ෂණයෙන් ඔබේ ව්‍යාපාරය ඩිජිටල් ලෝකයට ගෙන යන නිර්මාණශීලී මෘදුකාංග ඉංජිනේරු ආයතනයකි. Full-Stack Web Apps, Mobile Apps සහ ව්‍යාපාරික මෘදුකාංග නිර්මාණය අපගේ ප්‍රධාන විශේෂත්වයයි.',
      p2: 'ආකර්ෂණීය UI/UX නිර්මාණයේ සිට ආරක්ෂිත Cloud Databases, AI ස්වයංක්‍රීයකරණය සහ Automated QA පරීක්ෂාවන් දක්වා සෑම පියවරක්ම ඉහළම ප්‍රමිතියෙන් අපි සිදු කරන්නෙමු.'
    },
    services: {
      eyebrow: 'අපගේ සේවාවන්',
      titlePre: 'අපි නිර්මාණය කරන',
      titleHighlight: 'විසඳුම්',
      requestBtn: 'මෙම සේවාව ලබාගන්න'
    },
    process: {
      eyebrow: 'අපි වැඩ කරන පිළිවෙළ',
      titlePre: 'අදහසේ සිට',
      titleHighlight: 'සාර්ථක Launch එක දක්වා',
      subtitle:
        'ඔබේ ව්‍යාපෘතිය නියමිත වේලාවට සහ උසස්ම තත්ත්වයෙන් නිම කරන අපගේ පැහැදිලි පියවර 4ක ක්‍රියාවලිය.'
    },
    projects: {
      eyebrow: 'අපගේ නිර්මාණ',
      titlePre: 'විශේෂිත සහ අලුත්ම',
      titleHighlight: 'ව්‍යාපෘති',
      subtitle:
        'ඕනෑම Project එකක් මත click කර එහි සම්පූර්ණ Case Study විස්තරය සහ Live Demo බලන්න.',
      caseStudyBtn: 'විස්තර බලන්න'
    },
    estimator: {
      eyebrow: 'ඔබේ ව්‍යාපෘතිය සැලසුම් කරන්න',
      titlePre: 'ඔබට අවශ්‍ය',
      titleHighlight: 'Project එක තෝරන්න',
      subtitle:
        'ඔබට අවශ්‍ය පහසුකම් පහතින් තෝරා එක click එකකින් WhatsApp හරහා අප වෙත එවන්න.'
    },
    packages: {
      eyebrow: 'ඔබට ගැළපෙන විසඳුම්',
      titlePre: 'සේවා',
      titleHighlight: 'පැකේජ',
      subtitle:
        'ඔබේ ව්‍යාපාරයේ අවශ්‍යතාවයට ගැළපෙන පරිදි සකස් කළ පැකේජ. ඔබටම ගැළපෙන මිල ගණන් දැනගැනීමට WhatsApp හරහා සම්බන්ධ වන්න.',
      whatsappBtn: 'WhatsApp හරහා සම්බන්ධ වන්න'
    },
    testimonials: {
      eyebrow: 'පාරිභෝගික අදහස්',
      titlePre: 'අප ගැන',
      titleHighlight: 'පාරිභෝගික ප්‍රතිචාර'
    },
    faq: {
      eyebrow: 'ගැටලු තිබේද?',
      titlePre: 'නිතර අසන',
      titleHighlight: 'ප්‍රශ්න (FAQ)'
    },
    contact: {
      eyebrow: 'අදම කතා කරමු',
      titlePre: 'අප හා',
      titleHighlight: 'සම්බන්ධ වන්න',
      subtitle:
        'ඔබේ අලුත්ම ව්‍යාපෘතිය ගැන කතා කරන්න අදම අමතන්න, WhatsApp පණිවිඩයක් එවන්න, නැතහොත් නොමිලේ විනාඩි 15ක Online සාකච්ඡාවක් වෙන් කරගන්න.',
      bookCallBtn: 'නොමිලේ විනාඩි 15ක සාකච්ඡාවක් වෙන් කරගන්න'
    }
  }
} as const;
