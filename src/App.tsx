import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent
} from 'react';
import {
  MonitorSmartphone,
  Smartphone,
  Cpu,
  PenTool,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Database,
  Server,
  Code2,
  Wrench,
  Sparkles,
  ExternalLink,
  ArrowUp,
  Star,
  Layers,
  Gamepad2,
  Flame,
  Play
} from 'lucide-react';
import {
  CodeCraftIcon,
  InteractiveHeroCore,
  OfficialBrandShowcase
} from './components/CodeCraftLogo';
import {
  AnimatedCounter,
  Reveal,
  RotatingSpecialtyText,
  SpotlightCard,
  TechMarquee
} from './components/MotionPrimitives';
import { PromoVideoShowcase } from './components/PromoVideoShowcase';

interface ProjectItem {
  name: string;
  description: string;
  image: string;
  link: string;
  repoLink?: string;
  isLive?: boolean;
  isNew?: boolean;
  isMobileOrGame?: boolean;
  tags: string[];
}

const projectsData: ProjectItem[] = [
  {
    name: "NOVERA '26 — Runway Voting",
    description:
      'Real-time fashion runway & pageant live audience voting platform with QR access, live leaderboards, and analytics.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://novera-voting-system.vercel.app',
    repoLink: 'https://github.com/deshan2004/novera-voting-system',
    isLive: true,
    isNew: true,
    tags: ['Next.js', 'TypeScript', 'Spring Boot', 'Firebase']
  },
  {
    name: 'KethPiyasa — Agri B2B Marketplace',
    description:
      'Direct Farmer-to-Buyer B2B agricultural marketplace with bulk produce bidding, price negotiation, and escrow settlements.',
    image:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://keth-piyasa.vercel.app',
    repoLink: 'https://github.com/deshan2004/KethPiyasa',
    isLive: true,
    isNew: true,
    tags: ['Next.js', 'TypeScript', 'Node.js', 'Firebase']
  },
  {
    name: 'RIGA Dance Academy',
    description:
      'Modern interactive web platform, class showcase, and enrollment experience built for a premier dance academy.',
    image:
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://groove-academy-wine.vercel.app',
    repoLink: 'https://github.com/deshan2004/RIGA-Dance-Academy',
    isLive: true,
    isNew: true,
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS']
  },
  {
    name: 'ShedLK — Fuel & Queue Tracker',
    description:
      'Real-time fuel availability and live station queue tracking mobile application for commuters across Sri Lanka.',
    image:
      'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/ShedLK',
    isNew: true,
    isMobileOrGame: true,
    tags: ['React Native', 'Expo', 'Supabase', 'PostGIS']
  },
  {
    name: 'Bonchi — Food Ordering App',
    description:
      'Sri Lankan culinary ordering and delivery mobile app with spice customization, smart cart, and real-time order tracking.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/food-ordering-system',
    isNew: true,
    isMobileOrGame: true,
    tags: ['Flutter', 'Dart', 'Supabase']
  },
  {
    name: 'FinTrack — Expense Tracker',
    description:
      'Full-stack personal and business expense tracking platform with budget analytics and PostgreSQL persistence.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/fintrack-expense-tracker',
    isNew: true,
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL']
  },
  {
    name: 'Boundary Line — 3D Cricket Game',
    description:
      '3D International Cricket game built in Unity 6 URP with realistic physics, 11v11 AI fielding, DRS reviews, and broadcast HUD.',
    image:
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/boundary-line-cricket-game',
    isNew: true,
    isMobileOrGame: true,
    tags: ['Unity 6 URP', 'C#', '3D Physics', 'AI']
  },
  {
    name: 'Health & Wellness App',
    description:
      'Native Android wellness companion featuring a real-time BMI calculator, nutritional guidelines, and Material 3 UI.',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/Health-Wellness-App',
    isNew: true,
    isMobileOrGame: true,
    tags: ['Kotlin', 'Android', 'Material 3']
  },
  {
    name: 'ShelfLife-AI',
    description:
      'AI-powered retail inventory management system using OCR technology to eliminate expiry losses.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://shelf-life-ai.vercel.app/dashboard',
    repoLink: 'https://github.com/deshan2004/ShelfLife-AI',
    isLive: true,
    tags: ['React', 'OCR', 'Tesseract.js']
  },
  {
    name: 'CodePulse',
    description:
      'Automated Software Quality Assurance Dashboard built with FastAPI, Next.js, and SonarQube.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://code-pulse-jzq7.vercel.app/',
    repoLink: 'https://github.com/deshan2004/CodePulse',
    isLive: true,
    tags: ['FastAPI', 'Next.js', 'SonarQube']
  },
  {
    name: 'Neth-Sawan',
    description:
      'AI-driven accessibility platform for the hearing impaired with speech-to-sign translation.',
    image:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://neth-sawan.vercel.app',
    repoLink: 'https://github.com/deshan2004/Neth-Sawan',
    isLive: true,
    tags: ['React', 'TensorFlow.js', 'Web Speech API']
  },
  {
    name: 'Kingswood-Connect',
    description: 'School networking and community connection platform.',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://kingswood-connect.vercel.app',
    repoLink: 'https://github.com/deshan2004/Kingswood-Connect',
    isLive: true,
    tags: ['React', 'Full-Stack', 'Vercel']
  },
  {
    name: 'Edu-Connect',
    description: 'Educational Learning Management System platform.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://edu-connect-rust-eta.vercel.app',
    repoLink: 'https://github.com/deshan2004/Edu-Connect',
    isLive: true,
    tags: ['LMS', 'Web App', 'Vercel']
  },
  {
    name: 'Sky-Drifter',
    description:
      'High-performance 2D platformer developed using the Phaser 3 game engine.',
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://deshan2004.github.io/Sky-Drifter/',
    repoLink: 'https://github.com/deshan2004/Sky-Drifter',
    isLive: true,
    isMobileOrGame: true,
    tags: ['Phaser 3', 'JavaScript', '2D Game']
  },
  {
    name: 'CineMate',
    description:
      'A sleek movie & TV show discovery web app with real-time data integration.',
    image:
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://deshan2004.github.io/CineMate/',
    repoLink: 'https://github.com/deshan2004/CineMate',
    isLive: true,
    tags: ['JavaScript', 'REST API', 'Dark UI']
  },
  {
    name: 'TailWatch',
    description:
      'Community-Powered Stray Dog Care & Rabies Prevention platform.',
    image:
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://deshan2004.github.io/TailWatch/',
    repoLink: 'https://github.com/deshan2004/TailWatch',
    isLive: true,
    tags: ['Community', 'Web Platform']
  },
  {
    name: 'Employee Project Management',
    description: 'Employee project management system built with PHP.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://employee-project-managment-system.vercel.app',
    repoLink: 'https://github.com/deshan2004/employee-project-managment-system',
    isLive: true,
    tags: ['PHP', 'MySQL', 'Dashboard']
  },
  {
    name: 'Ultimate Guessing Game',
    description:
      'Modular, menu-driven Python application featuring multiple guessing games.',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://ultimate-guessing-game-python-ufca4jfzddoh3ovzjwg9dm.streamlit.app/',
    isLive: true,
    isMobileOrGame: true,
    tags: ['Python', 'Streamlit']
  },
  {
    name: 'ChatBot (LearnBot)',
    description:
      'Desktop-based interactive programming learning platform built with Python and Tkinter.',
    image:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/ChatBot',
    tags: ['Python', 'Tkinter', 'EdTech']
  },
  {
    name: 'E-commerce Search Automation',
    description:
      'Automated UI testing project to verify e-commerce search features using Selenium WebDriver.',
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/E-commerce-Website-Search-Automation',
    tags: ['Selenium', 'Java', 'Maven']
  },
  {
    name: 'Airline-Ticketing-Centre',
    description:
      'Java-based Airline Ticketing Centre featuring OOP architecture and automated waiting-list queues.',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/Airline-Ticketing-Centre-Program-',
    tags: ['Java', 'OOP', 'Queues']
  },
  {
    name: 'BankAccount Unit Testing',
    description:
      'Unit testing implementation for a Java BankAccount system using JUnit 5.',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/BankAccount-Unit-Testing-JUnit',
    tags: ['Java', 'JUnit 5', 'SQA']
  },
  {
    name: 'Social Media Analysis',
    description:
      'Statistical analysis of social media addiction among students using SPSS.',
    image:
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://github.com/deshan2004/student-social-media-analysis',
    tags: ['SPSS', 'Data Analysis']
  }
];

const techCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortLabel: 'Frontend',
    icon: Code2,
    accent: 'cyan',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React',
      'Next.js',
      'TypeScript',
      'Vue.js',
      'Angular',
      'Vite',
      'Tailwind CSS',
      'Bootstrap'
    ]
  },
  {
    id: 'mobile',
    title: 'Mobile & Game Dev',
    shortLabel: 'Mobile & Games',
    icon: Gamepad2,
    accent: 'green',
    skills: [
      'Flutter',
      'Dart',
      'React Native (Expo)',
      'Kotlin (Android)',
      'Unity 6 URP',
      'Phaser 3'
    ]
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortLabel: 'Backend',
    icon: Server,
    accent: 'cyan',
    skills: [
      'Node.js',
      'Express.js',
      'Java',
      'Spring Boot',
      'Python',
      'FastAPI',
      'Django',
      '.NET Core',
      'C#',
      'PHP',
      'Laravel'
    ]
  },
  {
    id: 'databases',
    title: 'Databases & Cloud',
    shortLabel: 'Databases',
    icon: Database,
    accent: 'green',
    skills: [
      'PostgreSQL',
      'Supabase',
      'Firebase',
      'MySQL',
      'MongoDB',
      'PostGIS',
      'Oracle'
    ]
  },
  {
    id: 'ai',
    title: 'AI & QA Automation',
    shortLabel: 'AI & QA',
    icon: Sparkles,
    accent: 'cyan',
    skills: [
      'TensorFlow.js',
      'Tesseract OCR',
      'Web Speech API',
      'Selenium',
      'SonarQube',
      'JUnit 5',
      'JMeter'
    ]
  },
  {
    id: 'devtools',
    title: 'Development Tools',
    shortLabel: 'Dev Tools',
    icon: Wrench,
    accent: 'green',
    skills: [
      'Git',
      'GitHub',
      'Vercel',
      'VS Code',
      'Android Studio',
      'Postman',
      'Figma'
    ]
  }
] as const;

const servicesList = [
  {
    title: 'Full-Stack Web Development',
    serviceValue: 'Web Development',
    description:
      'Custom, responsive web applications built with modern frameworks for optimal performance.',
    icon: MonitorSmartphone,
    accent: 'cyan',
    tags: ['React / Next.js', 'Spring Boot & Node', 'Cloud Ready']
  },
  {
    title: 'Mobile App Development',
    serviceValue: 'Mobile App',
    description:
      'iOS and Android native-performing applications built with Flutter, React Native, and Kotlin.',
    icon: Smartphone,
    accent: 'green',
    tags: ['Flutter & Expo', 'iOS & Android', 'Real-Time Sync']
  },
  {
    title: 'Custom Software & AI',
    serviceValue: 'Custom Software',
    description:
      'Enterprise portals, B2B marketplaces, OCR inventory systems, and smart AI integrations.',
    icon: Cpu,
    accent: 'cyan',
    tags: ['AI Workflows', 'Database Systems', '3D & Interactive']
  },
  {
    title: 'UI/UX & QA Engineering',
    serviceValue: 'UI/UX Design',
    description:
      'Sleek visual designs and rigorous automated testing ensuring flawless digital products.',
    icon: PenTool,
    accent: 'green',
    tags: ['Figma Prototypes', 'Selenium & SonarQube', 'Performance']
  }
] as const;

const faqsData = [
  {
    q: 'What is your typical project timeline?',
    a: 'Project timelines vary depending on complexity, but typically a standard web application takes between 2 to 6 weeks from initial consultation to final delivery.'
  },
  {
    q: 'Do you provide ongoing support after deployment?',
    a: 'Yes! We offer maintenance packages to ensure your application remains secure, up-to-date, and continues to perform optimally.'
  },
  {
    q: 'Can you integrate custom databases, dashboards, and existing APIs?',
    a: 'Absolutely. We architect scalable database solutions using PostgreSQL, Supabase, MySQL, MongoDB, and Firebase, complete with secure admin dashboards and third-party API integrations.'
  },
  {
    q: 'How do we get started?',
    a: 'Connect with us directly on WhatsApp or fill out the contact form below with your project details, and we will get back to you within 24 hours to schedule a free consultation.'
  }
];

const heroParticles = [
  { top: '18%', left: '10%', size: 6, delay: '0s', color: 'bg-cyan-400' },
  { top: '32%', left: '48%', size: 5, delay: '1.4s', color: 'bg-green-400' },
  { top: '68%', left: '16%', size: 7, delay: '2.2s', color: 'bg-cyan-300' },
  { top: '24%', left: '84%', size: 6, delay: '0.8s', color: 'bg-green-300' },
  { top: '76%', left: '56%', size: 5, delay: '1.9s', color: 'bg-cyan-400' },
  { top: '62%', left: '90%', size: 7, delay: '2.8s', color: 'bg-green-400' }
];

type ProjectFilterType = 'all' | 'new' | 'live' | 'mobile' | 'github';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilterType>('all');
  const [activeTechTab, setActiveTechTab] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [playWithSoundSignal, setPlayWithSoundSignal] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 30);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min((scrollTop / docHeight) * 100, 100));
      }

      const sectionIds = [
        'about',
        'showreel',
        'services',
        'tech',
        'projects',
        'packages',
        'contact'
      ];
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectService = (serviceName: string) => {
    setFormData((prev) => ({
      ...prev,
      service: serviceName
    }));
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, service, message } = formData;

    if (!name || !email || !message) {
      alert('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: 'e300e3a7-22a6-4d83-837c-addb91d807d4',
          name,
          email,
          service: service || 'General',
          message,
          subject: `New Inquiry from ${name} - CodeCraft Solutions`,
          from_name: 'CodeCraft Website'
        })
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', service: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const filteredProjects = projectsData.filter((p) => {
    if (projectFilter === 'new') return Boolean(p.isNew);
    if (projectFilter === 'live') return Boolean(p.isLive);
    if (projectFilter === 'mobile') return Boolean(p.isMobileOrGame);
    if (projectFilter === 'github') return !p.isLive;
    return true;
  });

  const initialCount = 6;
  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, initialCount);

  const visibleTechCategories =
    activeTechTab === 'all'
      ? techCategories
      : techCategories.filter((cat) => cat.id === activeTechTab);

  const navLinks = [
    { href: '#about', id: 'about', label: 'About' },
    { href: '#showreel', id: 'showreel', label: 'Showreel' },
    { href: '#services', id: 'services', label: 'Services' },
    { href: '#tech', id: 'tech', label: 'Tech Stack' },
    { href: '#projects', id: 'projects', label: 'Projects' },
    { href: '#packages', id: 'packages', label: 'Packages' },
    { href: '#contact', id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="min-h-screen bg-navy-900 text-gray-100 font-sans selection:bg-cyan-500/30">
      {/* Modern Interactive Navigation with Top Scroll Progress Bar */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-navy-900/90 backdrop-blur-xl border-b border-cyan-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.45)] py-1'
            : 'glass-panel border-b border-gray-800/60 py-2'
        }`}
      >
        {/* Live Scroll Reading Progress Beam */}
        <div
          className="absolute top-0 left-0 h-[2.5px] bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Interactive Animated CodeCraft Brand Lockup */}
            <a
              href="#"
              className="flex items-center space-x-3 group focus:outline-none"
            >
              <CodeCraftIcon
                size={44}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-none">
                  CodeCraft{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
                    Solutions
                  </span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1 hidden sm:block">
                  Web · Mobile · AI Engineering
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-cyan-400 bg-cyan-500/10'
                        : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800/40'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-cyan-400 to-green-400 rounded-full" />
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                className="shimmer-btn ml-4 px-5 py-2.5 rounded-xl text-sm font-bold text-navy-900 bg-gradient-to-r from-cyan-400 to-green-400 hover:opacity-95 transition-all shadow-[0_0_18px_rgba(34,211,238,0.35)] hover:shadow-[0_0_25px_rgba(34,211,238,0.55)]"
              >
                Free Quote
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                type="button"
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
                className="text-gray-300 hover:text-cyan-400 focus:outline-none p-2 rounded-lg border border-gray-800 bg-navy-800/70 transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-navy-900/98 backdrop-blur-2xl border-b border-cyan-500/20 shadow-2xl">
            <div className="px-4 pt-3 pb-6 space-y-1.5 flex flex-col">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={toggleMenu}
                  className="text-gray-200 hover:text-cyan-400 hover:bg-gray-800/60 transition-all rounded-xl px-4 py-3 text-base font-medium"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={toggleMenu}
                className="mt-2 text-center py-3 rounded-xl font-bold text-navy-900 bg-gradient-to-r from-cyan-400 to-green-400"
              >
                Get a Free Quote
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* 1. Modern Interactive Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden cyber-grid">
        {/* Ambient Neon Orbs & Floating Glowing Particles */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-20 left-1/6 w-96 h-96 bg-cyan-500/20 rounded-full blur-[130px]" />
          <div className="absolute bottom-10 right-1/6 w-96 h-96 bg-green-500/15 rounded-full blur-[130px]" />
          {heroParticles.map((pt, i) => (
            <span
              key={i}
              className={`absolute rounded-full ${pt.color} blur-[1px] animate-particle`}
              style={{
                top: pt.top,
                left: pt.left,
                width: pt.size,
                height: pt.size,
                animationDelay: pt.delay
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Headline & Actions */}
            <Reveal direction="left" className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-navy-800/90 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium mb-7 shadow-[0_0_20px_rgba(34,211,238,0.12)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                Next-Gen Software Studio · Available for New Projects
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-5">
                Building{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-200 to-cyan-400 animate-gradient-text">
                  Modern Web
                </span>{' '}
                &amp; <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-200 to-cyan-400 animate-gradient-text">
                  Mobile Solutions
                </span>{' '}
                For Your Business
              </h1>

              {/* Animated Rotating Specialty Sub-line */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-navy-800/70 border border-gray-800 text-sm text-gray-300 mb-5">
                <Sparkles className="w-4 h-4 text-green-400 shrink-0" />
                <span>Crafting:</span>
                <RotatingSpecialtyText />
              </div>

              <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-9 leading-relaxed">
                We transform your innovative ideas into powerful, high-performing
                websites, scalable databases, and mobile applications tailored to
                drive your success.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3.5">
                <a
                  href="#contact"
                  className="shimmer-btn px-7 py-4 rounded-xl font-bold text-navy-900 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:opacity-95 transition-all duration-300 shadow-[0_0_24px_rgba(34,211,238,0.4)] hover:shadow-[0_0_34px_rgba(34,211,238,0.65)] flex items-center justify-center group"
                >
                  Get a Free Quote
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#showreel"
                  onClick={() => setPlayWithSoundSignal((s) => s + 1)}
                  className="px-6 py-4 rounded-xl font-bold text-white border border-cyan-500/45 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 glass-panel flex items-center justify-center gap-2.5 group"
                >
                  <span className="w-7 h-7 rounded-full bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.5)] group-hover:scale-110 transition-transform">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  Watch Showreel
                </a>
                <a
                  href="https://deshansiriwardhana.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-xl font-bold text-gray-200 border border-gray-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 glass-panel flex items-center justify-center gap-2"
                >
                  View Portfolio
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </Reveal>

            {/* Right Column: Interactive 3D CodeCraft Emblem Hub */}
            <Reveal direction="right" delay={140} className="lg:col-span-5">
              <InteractiveHeroCore onSelectService={handleSelectService} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Infinite Smooth Tech Stack Marquee Ribbon */}
      <TechMarquee />

      {/* 1.5 Animated Count-Up Stats Section */}
      <section className="py-12 border-b border-gray-800/80 bg-navy-900/80 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              {
                target: 23,
                suffix: '+',
                label: 'Projects Shipped',
                color: 'text-cyan-400'
              },
              {
                target: 2,
                suffix: '+',
                label: 'Years Experience',
                color: 'text-green-400'
              },
              {
                target: 100,
                suffix: '%',
                label: 'Client Satisfaction',
                color: 'text-cyan-400'
              },
              {
                target: 24,
                suffix: '/7',
                label: 'Dedicated Support',
                color: 'text-green-400'
              }
            ].map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 90} direction="scale">
                <div className="p-5 rounded-2xl bg-navy-800/35 border border-gray-800/80 hover:border-cyan-500/35 transition-all duration-300 hover:-translate-y-1">
                  <h3
                    className={`text-3xl sm:text-4xl font-extrabold ${stat.color} mb-1`}
                  >
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                    />
                  </h3>
                  <p className="text-gray-400 text-sm sm:text-base font-medium">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About Us Section — Featuring Interactive Cleaned db.png Brand Seal */}
      <section
        id="about"
        className="py-24 bg-navy-800/30 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <Reveal direction="left">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">
                <Layers className="w-4 h-4" />
                About CodeCraft Solutions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                Who <span className="text-cyan-400">We Are</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mb-8 rounded-full" />
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                At CodeCraft Solutions, we are a passionate technology agency
                committed to delivering cutting-edge digital experiences. We
                specialize in full-stack web application development, custom
                mobile app solutions, and robust enterprise software designed to
                scale your business.
              </p>
              <p className="text-base text-gray-400 leading-relaxed mb-8">
                From intuitive user interfaces and resilient cloud databases to
                AI-powered automation and quality assurance, every product we
                ship is crafted for speed, security, and measurable growth.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  'Modern UI/UX',
                  'Scalable Databases',
                  'Flutter & Next.js',
                  'Automated QA'
                ].map((badge) => (
                  <span
                    key={badge}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-navy-900/80 border border-cyan-500/25 text-cyan-200 hover:border-cyan-400 transition-colors"
                  >
                    ✦ {badge}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Official Cleaned /db.png Interactive Brand Showcase */}
            <Reveal direction="right" delay={120}>
              <OfficialBrandShowcase />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2.5 Official 30s Brand Showreel Cinema Section */}
      <PromoVideoShowcase playWithSoundSignal={playWithSoundSignal} />

      {/* 3. Services Section with Interactive Spotlight Cards */}
      <section id="services" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-green-400">
              What We Build
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Our <span className="text-green-400">Services</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-cyan-400 mx-auto rounded-full" />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesList.map((srv, idx) => {
              const Icon = srv.icon;
              const isCyan = srv.accent === 'cyan';
              return (
                <Reveal key={srv.title} delay={idx * 90} className="h-full">
                  <SpotlightCard
                    glowColor={srv.accent}
                    className={`h-full glass-panel p-7 rounded-2xl hover:-translate-y-2 transition-all duration-300 group ${
                      isCyan
                        ? 'hover:border-cyan-400/60 hover:shadow-[0_12px_35px_rgba(34,211,238,0.14)]'
                        : 'hover:border-green-400/60 hover:shadow-[0_12px_35px_rgba(74,222,128,0.14)]'
                    }`}
                  >
                    <div className="flex-grow">
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                          isCyan
                            ? 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20'
                            : 'bg-green-500/10 text-green-400 group-hover:bg-green-500/20'
                        }`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-300 transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-5">
                        {srv.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {srv.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2.5 py-0.5 rounded-md bg-navy-900/70 border border-gray-700/80 text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#contact"
                        onClick={() => handleSelectService(srv.serviceValue)}
                        className={`inline-flex items-center text-xs font-bold tracking-wide transition-colors ${
                          isCyan
                            ? 'text-cyan-400 hover:text-cyan-300'
                            : 'text-green-400 hover:text-green-300'
                        }`}
                      >
                        Request This Service
                        <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.5 Interactive Tech Stack */}
      <section id="tech" className="py-24 relative bg-navy-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Engineering Arsenal
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              My <span className="text-cyan-400">Tech Stack</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
            <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
              Technologies, mobile SDKs, cloud databases, and modern engineering
              tools I use to bring scalable ideas to life.
            </p>
          </Reveal>

          {/* Interactive Category Filter Pills */}
          <Reveal delay={80} className="flex flex-wrap justify-center gap-2.5 mb-12">
            <button
              type="button"
              onClick={() => setActiveTechTab('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTechTab === 'all'
                  ? 'bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 shadow-[0_0_15px_rgba(34,211,238,0.35)]'
                  : 'glass-panel text-gray-300 hover:text-white hover:border-cyan-500/40'
              }`}
            >
              All Stack
            </button>
            {techCategories.map((cat) => {
              const CatIcon = cat.icon;
              const active = activeTechTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTechTab(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 shadow-[0_0_15px_rgba(34,211,238,0.35)]'
                      : 'glass-panel text-gray-300 hover:text-white hover:border-cyan-500/40'
                  }`}
                >
                  <CatIcon className="w-3.5 h-3.5" />
                  {cat.shortLabel}
                </button>
              );
            })}
          </Reveal>

          <div
            className={`grid gap-8 max-w-6xl mx-auto ${
              visibleTechCategories.length === 1
                ? 'max-w-xl'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleTechCategories.map((category, idx) => {
              const Icon = category.icon;
              const isCyan = category.accent === 'cyan';

              return (
                <Reveal key={category.id} delay={idx * 75}>
                  <SpotlightCard
                    glowColor={category.accent}
                    className="h-full glass-panel p-6 rounded-2xl border-gray-700/80 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/50 group"
                  >
                    <div className="flex items-center justify-between mb-5 pb-3.5 border-b border-gray-700/80">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                            isCyan
                              ? 'bg-cyan-500/15 text-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.2)]'
                              : 'bg-green-500/15 text-green-400 shadow-[0_0_12px_rgba(74,222,128,0.2)]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white">
                          {category.title}
                        </h3>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-navy-900/80 text-gray-400 border border-gray-700">
                        {category.skills.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((tech) => {
                        const isSelected = selectedSkill === tech;
                        return (
                          <button
                            key={tech}
                            type="button"
                            onClick={() =>
                              setSelectedSkill(isSelected ? null : tech)
                            }
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                              isSelected
                                ? 'bg-cyan-400 text-navy-900 font-bold shadow-[0_0_14px_rgba(34,211,238,0.5)] scale-105'
                                : 'bg-navy-900/70 text-cyan-200 border border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10 hover:-translate-y-0.5'
                            }`}
                          >
                            {tech}
                          </button>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured & Latest Projects */}
      <section id="projects" className="py-24 bg-navy-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Proven Track Record
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Featured &amp; Latest <span className="text-cyan-400">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
            <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
              Explore our newest production web platforms, mobile apps, B2B
              marketplaces, and interactive 3D experiences.
            </p>
          </Reveal>

          {/* Interactive Filter Tabs */}
          <Reveal delay={80} className="flex justify-center gap-2.5 mb-12 flex-wrap">
            {[
              { id: 'all', label: `All (${projectsData.length})` },
              {
                id: 'new',
                label: `New Releases (${projectsData.filter((p) => p.isNew).length})`,
                highlight: true
              },
              {
                id: 'live',
                label: `Live Demos (${projectsData.filter((p) => p.isLive).length})`
              },
              {
                id: 'mobile',
                label: `Mobile & Games (${projectsData.filter((p) => p.isMobileOrGame).length})`
              },
              {
                id: 'github',
                label: `Open Source (${projectsData.filter((p) => !p.isLive).length})`
              }
            ].map((tab) => {
              const active = projectFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setProjectFilter(tab.id as ProjectFilterType);
                    setShowAllProjects(false);
                  }}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-navy-900 shadow-[0_0_18px_rgba(34,211,238,0.4)] scale-105'
                      : 'glass-panel text-gray-300 hover:border-cyan-400/50 hover:text-white'
                  }`}
                >
                  {tab.highlight && (
                    <Flame
                      className={`w-3.5 h-3.5 ${
                        active ? 'text-navy-900' : 'text-cyan-400'
                      }`}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project, idx) => (
              <Reveal key={project.name} delay={(idx % 6) * 75} className="h-full">
                <SpotlightCard
                  glowColor={project.isNew ? 'green' : 'cyan'}
                  className="h-full rounded-2xl glass-panel border-gray-700/80 hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,0,0,0.55)] group"
                >
                  {/* Thumbnail with Badges */}
                  <div className="aspect-video w-full overflow-hidden bg-gray-800 relative">
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/35 to-transparent" />

                    {/* Top-Left NEW Release Badge */}
                    {project.isNew && (
                      <div className="absolute top-3.5 left-3.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                          <Sparkles className="w-3 h-3" />
                          New
                        </span>
                      </div>
                    )}

                    {/* Top-Right Status Badge */}
                    <div className="absolute top-3.5 right-3.5">
                      {project.isLive ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-navy-900/85 backdrop-blur-md text-green-400 border border-green-400/40">
                          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                          Live Demo
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-navy-900/85 backdrop-blur-md text-gray-200 border border-gray-600">
                          GitHub
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2.5 py-0.5 rounded-md bg-navy-900/80 border border-cyan-500/20 text-cyan-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Footer */}
                      <div className="flex items-center justify-between pt-3.5 border-t border-gray-800/80">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          {project.isLive ? 'Explore Live App' : 'View Source Code'}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        {project.repoLink && (
                          <a
                            href={project.repoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="View GitHub Repository"
                            className="p-2 rounded-lg bg-navy-900/80 border border-gray-700 text-gray-400 hover:text-white hover:border-cyan-400 transition-all"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {filteredProjects.length > initialCount && (
            <div className="flex justify-center mt-12">
              <button
                type="button"
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="px-8 py-3.5 rounded-full font-bold text-white border border-cyan-500 hover:bg-cyan-500/15 transition-all duration-300 flex items-center cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.12)]"
              >
                {showAllProjects ? (
                  <>
                    Show Less <ChevronUp className="ml-2 w-5 h-5" />
                  </>
                ) : (
                  <>
                    Show More ({filteredProjects.length - initialCount} more){' '}
                    <ChevronDown className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4.5 Service Packages (Tailored Quotes + Direct WhatsApp Connect) */}
      <section id="packages" className="py-24 relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Tailored Solutions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Service <span className="text-cyan-400">Packages</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              Flexible solutions tailored to your business needs. Connect with us
              on WhatsApp for a personalized quote.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Package */}
            <Reveal delay={0} className="h-full">
              <SpotlightCard
                glowColor="cyan"
                className="h-full glass-panel p-8 rounded-2xl border-gray-700 hover:border-cyan-500/50 hover:-translate-y-1.5 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
                <p className="text-gray-400 mb-5">
                  Perfect for small businesses and personal portfolios.
                </p>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    Custom Quote Available
                  </span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow text-gray-300">
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    Single Page / Landing Page
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    Responsive UI Design
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    Contact Form Integration
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    Basic SEO Optimization
                  </li>
                </ul>
                <a
                  href="https://wa.me/94781776315?text=Hi%20CodeCraft%20Solutions!%20I'm%20interested%20in%20the%20Starter%20package%20and%20would%20like%20to%20discuss%20my%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl font-bold text-center border border-green-400/80 text-green-400 hover:bg-green-500 hover:border-green-500 hover:text-navy-900 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all inline-flex items-center justify-center gap-2.5"
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Connect on WhatsApp
                </a>
              </SpotlightCard>
            </Reveal>

            {/* Professional Package */}
            <Reveal delay={110} className="h-full">
              <div className="relative h-full transform md:-translate-y-4">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 bg-gradient-to-r from-cyan-400 to-green-400 text-navy-900 px-4 py-1 rounded-full text-xs font-extrabold tracking-wider shadow-lg">
                  RECOMMENDED
                </div>
                <SpotlightCard
                  glowColor="green"
                  className="h-full glass-panel p-8 rounded-2xl border-cyan-500/50 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 shadow-[0_0_35px_rgba(34,211,238,0.18)] bg-cyan-900/10"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Professional
                  </h3>
                  <p className="text-gray-400 mb-5">
                    Ideal for growing companies needing dynamic features.
                  </p>
                  <div className="mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/35">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Custom Quote Available
                    </span>
                  </div>
                  <ul className="space-y-4 mb-8 flex-grow text-gray-300">
                    <li className="flex items-center text-sm font-semibold text-white mb-2 pb-2 border-b border-gray-700">
                      Everything in Starter, plus:
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                      Multi-page Web Application
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                      Custom Admin Dashboard
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                      Database Integration
                    </li>
                    <li className="flex items-center">
                      <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                      User Authentication
                    </li>
                  </ul>
                  <a
                    href="https://wa.me/94781776315?text=Hi%20CodeCraft%20Solutions!%20I'm%20interested%20in%20the%20Professional%20package%20and%20would%20like%20to%20discuss%20my%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn w-full py-3.5 px-4 rounded-xl font-bold text-center bg-gradient-to-r from-green-400 to-cyan-400 text-navy-900 hover:opacity-95 transition-all shadow-[0_0_22px_rgba(74,222,128,0.4)] inline-flex items-center justify-center gap-2.5"
                  >
                    <svg
                      className="w-5 h-5 shrink-0"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Connect on WhatsApp
                  </a>
                </SpotlightCard>
              </div>
            </Reveal>

            {/* Enterprise Package */}
            <Reveal delay={220} className="h-full">
              <SpotlightCard
                glowColor="green"
                className="h-full glass-panel p-8 rounded-2xl border-gray-700 hover:border-green-500/50 hover:-translate-y-1.5 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  Enterprise
                </h3>
                <p className="text-gray-400 mb-5">
                  For large scale systems and mobile applications.
                </p>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-300 border border-green-500/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Custom Quote Available
                  </span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow text-gray-300">
                  <li className="flex items-center text-sm font-semibold text-white mb-2 pb-2 border-b border-gray-700">
                    Everything in Professional, plus:
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    iOS &amp; Android Mobile Apps
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    AI &amp; Machine Learning
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    Advanced Security &amp; QA
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-green-400 mr-2 shrink-0" />
                    24/7 Priority Support
                  </li>
                </ul>
                <a
                  href="https://wa.me/94781776315?text=Hi%20CodeCraft%20Solutions!%20I'm%20interested%20in%20the%20Enterprise%20package%20and%20would%20like%20to%20discuss%20my%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl font-bold text-center border border-green-400/80 text-green-400 hover:bg-green-500 hover:border-green-500 hover:text-navy-900 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all inline-flex items-center justify-center gap-2.5"
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Connect on WhatsApp
                </a>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-navy-800/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-green-400">
              Client Feedback
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Client <span className="text-green-400">Testimonials</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-cyan-400 mx-auto rounded-full" />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                text: 'අපේ online store එකයි inventory dashboard එකයි හිතුවටත් වඩා සුපිරියටම හදලා දුන්නා. Mobile එකෙන් වුණත් හරිම fast, පාවිච්චි කරන්නත් ලේසියි. වෙලාවට වැඩේ ඉවර කරලා දෙන විශ්වාසවන්ත team එකක්!',
                author: 'Kasun Perera',
                initials: 'KP',
                role: 'Founder, Ceylon Fresh Mart · Colombo',
                isSinhala: true
              },
              {
                text: 'CodeCraft Solutions built our booking and client portal from scratch. Communication was seamless, every detail we requested was handled patiently, and our online bookings doubled within the first month.',
                author: 'Nadeesha Jayawardena',
                initials: 'NJ',
                role: 'Director, Studio Aura · Kandy',
                isSinhala: false
              },
              {
                text: 'අපේ business එකට ගැළපෙනම විදිහට mobile app එකයි admin panel එකයි design කරලා දුන්නා. Launch කරාට පස්සෙත් ඕනම වෙලාවක WhatsApp එකෙන් කතා කරපු ගමන් support එක දෙන එක ගැන ඇත්තටම සතුටුයි.',
                author: 'Tharindu Rajapaksa',
                initials: 'TR',
                role: 'Co-Founder, AgroLink Lanka · Kurunegala',
                isSinhala: true
              },
              {
                text: 'Very professional service from start to finish. They modernized our outdated tracking workflow into a fast, clean web dashboard that our entire team picked up on day one.',
                author: 'Shenali Fernando',
                initials: 'SF',
                role: 'Operations Manager, Lanka Logistics Hub · Negombo',
                isSinhala: false
              },
              {
                text: 'අපේ ආයතනයේ student management system එක හදන්න CodeCraft Solutions තෝරගත්ත එක අපි ගත්ත හොඳම තීරණයක්. UI එක හරිම modern, speed එකත් උපරිම මට්ටමක තියෙනවා. Highly recommended!',
                author: 'Dinesh Wijesinghe',
                initials: 'DW',
                role: 'Director, Apex Higher Education · Maharagama',
                isSinhala: true
              },
              {
                text: 'Delivered a sleek, mobile-friendly platform for our boutique villas that looks world-class and loads instantly. Truly understands both modern UI/UX design and local business needs.',
                author: 'Amila Bandara',
                initials: 'AB',
                role: 'Managing Partner, Southern Villa Stays · Galle',
                isSinhala: false
              }
            ].map((testimonial, idx) => (
              <Reveal key={testimonial.author} delay={(idx % 3) * 100} className="h-full">
                <SpotlightCard
                  glowColor={idx % 2 === 0 ? 'green' : 'cyan'}
                  className="h-full glass-panel p-8 rounded-2xl border-gray-700/80 hover:border-green-500/50 hover:-translate-y-1.5 transition-all duration-300 justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(5)].map((_, starIdx) => (
                          <Star key={starIdx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-navy-900/80 border border-gray-700/80 text-gray-400">
                        Verified Client
                      </span>
                    </div>
                    <p
                      className={`text-gray-300 mb-6 relative z-10 leading-relaxed ${
                        testimonial.isSinhala
                          ? 'text-[15px] not-italic'
                          : 'italic text-sm sm:text-base'
                      }`}
                    >
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3.5 pt-4 border-t border-gray-800">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500/30 to-green-500/30 border border-cyan-400/30 flex items-center justify-center font-bold text-cyan-300 text-sm shrink-0">
                      {testimonial.initials}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">
                        {testimonial.author}
                      </h4>
                      <p className="text-cyan-400 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Frequently Asked <span className="text-cyan-400">Questions</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mx-auto rounded-full" />
          </Reveal>

          <div className="space-y-4">
            {faqsData.map((faq, i) => {
              const isOpen = openFaqIndex === i;
              return (
                <Reveal key={faq.q} delay={i * 75}>
                  <div
                    className={`glass-panel rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? 'border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.12)]'
                        : 'border-gray-700/80 hover:border-cyan-500/35'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        {faq.q}
                      </h4>
                      <ChevronDown
                        className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-gray-800/70 pt-4">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Footer & Contact */}
      <section
        id="contact"
        className="pt-24 pb-12 relative overflow-hidden bg-navy-800/20 border-t border-gray-800/80"
      >
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Details */}
            <Reveal direction="left">
              <div className="flex items-center gap-3 mb-6">
                <CodeCraftIcon size={52} />
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block">
                    Start a Conversation
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">
                    Let&apos;s <span className="text-cyan-400">Talk</span>
                  </h2>
                </div>
              </div>

              <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                Ready to transform your ideas into reality? Get in touch with us
                to discuss your next big project.
              </p>

              <div className="space-y-6 mb-12">
                <div className="flex items-start group">
                  <div className="w-12 h-12 bg-gray-800/90 rounded-xl flex items-center justify-center mr-4 border border-gray-700 group-hover:border-cyan-400/50 transition-colors">
                    <Mail className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                      Email Us
                    </h4>
                    <a
                      href="mailto:codecraftsolutionslk@gmail.com"
                      className="text-lg text-white hover:text-cyan-400 transition-colors"
                    >
                      hello@codecraftsolutions.lk
                    </a>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-12 h-12 bg-gray-800/90 rounded-xl flex items-center justify-center mr-4 border border-gray-700 group-hover:border-green-400/50 transition-colors">
                    <MapPin className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                      Location
                    </h4>
                    <p className="text-lg text-white">Malabe, Sri Lanka</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-4">
                  Follow Us
                </h4>
                <div className="flex space-x-4">
                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com/in/deshan-siriwardhana-591763277"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-gray-700 hover:shadow-[0_0_12px_rgba(34,211,238,0.4)] hover:-translate-y-0.5 transition-all"
                    title="LinkedIn"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                  {/* GitHub */}
                  <a
                    href="https://github.com/deshan2004"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 hover:shadow-[0_0_12px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 transition-all"
                    title="GitHub"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                  {/* Portfolio */}
                  <a
                    href="https://deshansiriwardhana.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-green-400 hover:bg-gray-700 hover:shadow-[0_0_12px_rgba(74,222,128,0.4)] hover:-translate-y-0.5 transition-all"
                    title="Portfolio"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                      />
                    </svg>
                  </a>
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/94781776315"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-green-500 hover:bg-gray-700 hover:shadow-[0_0_12px_rgba(34,197,94,0.4)] hover:-translate-y-0.5 transition-all"
                    title="WhatsApp"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal direction="right" delay={120}>
              <div className="glass-panel p-8 md:p-10 rounded-2xl border border-gray-700/80">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-400 mb-2"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-navy-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-400 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-navy-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-gray-400 mb-2"
                    >
                      Service Needed
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full bg-navy-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="Custom Software">Custom Software</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-400 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full bg-navy-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="shimmer-btn w-full bg-gradient-to-r from-cyan-400 to-emerald-400 hover:opacity-95 text-navy-900 font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.35)] hover:shadow-[0_0_28px_rgba(34,211,238,0.55)] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-center">
                      Message sent successfully! We&apos;ll get back to you
                      soon.
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 text-center">
                      Something went wrong. Please try again shortly.
                    </div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>

          {/* Footer Bottom */}
          <div className="mt-20 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
            <div className="flex items-center gap-2.5">
              <img
                src="/db.png"
                alt="CodeCraft Solutions"
                className="w-7 h-7 rounded-full object-contain"
              />
              <p>
                &copy; {new Date().getFullYear()} CodeCraft Solutions. All
                rights reserved.
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-gray-400 hover:text-cyan-400 transition-colors text-xs font-semibold"
            >
              Back to top
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Floating Animated WhatsApp Quick-Connect Button */}
      <a
        href="https://wa.me/94781776315?text=Hi%20CodeCraft%20Solutions!%20I'd%20love%20to%20discuss%20a%20new%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5"
      >
        <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full glass-panel border-green-500/40 text-xs font-bold text-green-300 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-lg">
          Chat on WhatsApp
        </span>
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 text-navy-900 flex items-center justify-center shadow-[0_0_25px_rgba(34,197,94,0.55)] group-hover:scale-110 transition-transform duration-300">
          <span className="absolute inset-0 rounded-full border-2 border-green-400 animate-pulse-ring pointer-events-none" />
          <svg
            className="w-7 h-7"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </div>
      </a>
    </div>
  );
}

export default App;
