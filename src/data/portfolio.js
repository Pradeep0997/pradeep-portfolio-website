import portraitImg from '../assets/portrait.webp';
import melodiaImg from '../assets/melodia.webp';
import rideshareImg from '../assets/rideshare.webp';
import instituteImg from '../assets/institute.webp';
import hallManagementImg from '../assets/hall-management.webp';
import courseSimplifierImg from '../assets/course-simplifier.webp';
import wastezeroImg from '../assets/wastezero.webp';
import finmantraImg from '../assets/finmantra.webp';
import studentCrmImg from '../assets/student-crm.webp';
import servicenowLoanerImg from '../assets/servicenow-loaner.webp';
import carbonTrackerImg from '../assets/carbon-tracker.webp';

export const PROFILE = {
  name: 'Pradeep Reddy Settipalle',
  shortName: 'Pradeep Reddy',
  initials: 'PR',
  role: 'Java Developer | Backend & Full-Stack Engineer',
  headline: 'Building resilient backend systems & clean web applications.',
  status: 'Java Developer · YuppTV',
  summary:
    'Results-driven Java Developer and Backend Engineer specializing in resilient, microservice-ready systems using Java, Spring Boot, Python, PostgreSQL, and RESTful APIs. Experienced in production OTT subscriber management, payment workflows, and JVM concurrency with Scala and the Akka actor model.',
  summarySecondary:
    'Backed by a strong algorithmic foundation (500+ LeetCode solved, GATE 2026 AIR 7,514), with demonstrated strengths in automated testing, edge-case and failure-mode detection, structured debugging, and clear technical documentation across Agile engineering workflows.',
  location: 'Madhapur, Hyderabad, India',
  email: 'pradeepreddysettipalle@gmail.com',
  phone: '+91 70937 50310',
  phoneHref: 'tel:+917093750310',
  resumeUrl:
    'https://drive.google.com/file/d/1uxGsinSY6BGLsB8PvD-D1LvJ9z0cye8t/view?usp=sharing',
  portrait: portraitImg,
  socials: {
    linkedin: 'https://www.linkedin.com/in/settipalle-pradeep-reddy-7aa659230',
    github: 'https://github.com/Pradeep0997',
    leetcode: 'https://leetcode.com/u/pradeepreddysettipalle/',
  },
  languages: [
    { name: 'English', level: 'Professional Proficiency' },
    { name: 'Telugu', level: 'Native' },
  ],
};

export const HIGHLIGHTS = [
  { value: '500+', label: 'LeetCode Problems Solved' },
  { value: 'AIR 7,514', label: 'GATE 2026 (CS & Engg.)' },
  { value: '9.2 / 10', label: 'B.Tech CGPA (RGUKT)' },
  { value: '10', label: 'Shipped & Showcase Projects' },
];

export const PILLARS = [
  {
    id: 'backend',
    title: 'Backend & API Engineering',
    description:
      'Production RESTful APIs, subscriber entitlements, billing and renewal state machines with Java, Spring Boot, and PostgreSQL.',
  },
  {
    id: 'concurrency',
    title: 'JVM Concurrency & Data',
    description:
      'Non-blocking concurrent components with Scala and the Akka actor model, plus asynchronous Slick ORM data access.',
  },
  {
    id: 'quality',
    title: 'Reliability & Testing',
    description:
      'Unit, integration, and role-based testing focused on edge-case discovery, root-cause debugging, and clear technical docs.',
  },
];

export const EXPERIENCE = [
  {
    id: 'yupptv-java',
    role: 'Java Developer',
    company: 'YuppTV',
    location: 'Hyderabad',
    period: 'Aug 2026 – Present',
    current: true,
    type: 'Full-Time',
    highlights: [
      'Converted to full-time Java Developer working on the Subscriber Management Service, supporting high-volume OTT customer lifecycles, subscription entitlements, and payment-related workflows.',
      'Design and maintain resilient backend services and RESTful APIs, identifying edge cases and failure modes in billing, renewals, and transaction states to improve system reliability.',
      'Author service-layer tests, conduct root-cause debugging, and maintain clear technical documentation to support cross-team collaboration and knowledge transfer.',
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'Payments', 'Service Testing'],
  },
  {
    id: 'yupptv-scala',
    role: 'Scala Developer Intern',
    company: 'YuppTV',
    location: 'Hyderabad',
    period: 'Feb 2026 – Jul 2026',
    current: false,
    type: 'Internship',
    highlights: [
      'Developed JVM-based backend components using Scala, the Akka actor model, and Slick ORM, applying functional programming principles to build non-blocking, concurrent service logic.',
      'Implemented asynchronous database interactions with Slick to support production-grade data-access patterns across subscription services, payment workflows, refunds, and CRM administration.',
    ],
    stack: ['Scala', 'Akka Actor Model', 'Slick ORM', 'Functional Programming', 'Async SQL'],
  },
  {
    id: 'infosys-springboard',
    role: 'Software Developer Intern',
    company: 'Infosys Springboard',
    location: 'Remote',
    period: 'Aug 2025 – Oct 2025',
    current: false,
    type: 'Internship',
    highlights: [
      'Architected and delivered a full-stack ride-sharing platform using Spring Boot and React.js, exposing secure RESTful APIs with Spring Security, JWT authentication, and role-based access control (RBAC).',
      'Integrated Razorpay payment gateway and OpenRouteService routing API end-to-end, handling authentication, webhooks, error-state management, and response parsing.',
      'Authored unit, integration, and role-based tests alongside structured debugging sessions to expose edge cases, validate data integrity, and maintain API documentation in Agile sprints.',
    ],
    stack: ['Spring Boot', 'React.js', 'Spring Security', 'JWT / RBAC', 'Razorpay', 'OpenRouteService'],
  },
  {
    id: 'future-core',
    role: 'Frontend Developer Intern',
    company: 'Future Core Innovations',
    location: 'Remote',
    period: 'Sep 2024 – Dec 2024',
    current: false,
    type: 'Internship',
    highlights: [
      'Delivered UI features for Capstone Live Projects using HTML5, CSS3, and JavaScript frameworks within collaborative Agile teams, strengthening frontend-to-backend API error-handling patterns.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'REST Integration', 'Agile'],
  },
];

export const PROJECTS = [
  {
    id: 'audio-streaming',
    title: 'Full-Stack Audio Streaming Platform',
    subtitle: 'Melodia — MERN Stack, Socket.io & AI Playlists',
    category: 'Full-Stack',
    metric: '95% Lighthouse Score',
    description:
      'Engineered an audio-streaming web application with JWT authentication, Razorpay tipping transactions, real-time Socket.io listening rooms, and an AI-driven playlist generator.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Razorpay', 'JWT'],
    image: melodiaImg,
    imageAlt: 'Melodia audio streaming web application dashboard screenshot',
    githubUrl: 'https://github.com/Pradeep0997/Melodia-Music-Streaming-spotify',
  },
  {
    id: 'ride-sharing',
    title: 'Full-Stack Ride-Sharing Platform',
    subtitle: 'Infosys Springboard — Spring Boot & React.js',
    category: 'Backend & Java',
    metric: 'JWT + RBAC + Webhooks',
    description:
      'Architected a secure ride-booking platform with Spring Security, role-based access control, Razorpay payment webhooks, OpenRouteService routing, and unit/integration test coverage.',
    stack: ['Java', 'Spring Boot', 'Spring Security', 'React.js', 'Razorpay', 'OpenRouteService'],
    image: rideshareImg,
    imageAlt: 'RideShare web application search and direct ride matches screenshot',
    githubUrl: 'https://github.com/Pradeep0997/rideShare',
  },
  {
    id: 'wastezero',
    title: 'WasteZero — Smart Waste & Recycling',
    subtitle: 'FOSS Hack 2026 · MIT Licensed Platform',
    category: 'Full-Stack',
    metric: 'FOSS Hack 2026',
    description:
      'Unified digital ecosystem connecting citizens, NGOs, and municipal bodies with location-tagged pickup requests, real-time Socket.io chat, an NGO cleanup marketplace, admin analytics, and RBAC.',
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'Socket.io', 'MongoDB Atlas', 'JWT'],
    image: wastezeroImg,
    imageAlt: 'WasteZero smart waste pickup and recycling platform landing page screenshot',
    githubUrl: 'https://github.com/Pradeep0997/wastezero-platform',
    liveUrl: 'https://wastezero-platform.vercel.app',
  },
  {
    id: 'finmantra',
    title: 'FinMantra — AI Financial Literacy Coach',
    subtitle: 'Build the Future Showcase (Nov–Dec 2025)',
    category: 'AI & Web',
    metric: 'Gemini 1.5 + Fallback KB',
    description:
      'Empathetic AI investing coach for Indian beginners using analogy-driven Gemini 1.5 prompting, an interactive SIP/Compound Lab & Panic Simulator, risk assessment quiz, and a resilient fallback knowledge base.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Gemini API', 'React Router'],
    image: finmantraImg,
    imageAlt: 'FinMantra Compound Lab interactive SIP wealth simulator screenshot',
    githubUrl: 'https://github.com/Pradeep0997/Financial-literacy-coach-AI',
    liveUrl: 'https://financial-literacy-coach-ai.vercel.app',
  },
  {
    id: 'institute-activity',
    title: 'Institute Activity Management System',
    subtitle: 'Academic Activity Tracker with RBAC',
    category: 'Full-Stack',
    metric: '500+ Users · 40% Faster',
    description:
      'Built an academic activity tracker serving 500+ students and faculty with role-based access control (Admin, Faculty, Student) and real-time alerts, improving event-tracking efficiency by 40% over manual processes.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'RBAC', 'Real-Time Alerts'],
    image: instituteImg,
    imageAlt: 'Institute Activity Management System landing page screenshot',
    githubUrl: 'https://github.com/Pradeep0997/InstituteProjectInnovate',
  },
  {
    id: 'hall-management',
    title: 'Hall Management Centre System',
    subtitle: 'Centralized Java & SQL Student Records',
    category: 'Backend & Java',
    metric: '~50% Faster Retrieval',
    description:
      'Centralized student records using Java Servlets, Spring MVC, JSP, and JDBC with optimized indexed SQL queries and full CRUD operations, reducing average record-retrieval time by an estimated 50%.',
    stack: ['Java', 'Spring MVC', 'JSP', 'Servlets', 'JDBC', 'Indexed SQL'],
    image: hallManagementImg,
    imageAlt: 'Hall Management Centre System dashboard preview',
    githubUrl: null,
  },
  {
    id: 'carbon-tracker',
    title: 'Gamified Carbon Footprint Tracker',
    subtitle: '1M1B Climate Impact Challenge',
    category: 'AI & Web',
    metric: 'CO₂ Charts & Badges',
    description:
      'Daily sustainability logger converting eco-habits into CO₂ savings with interactive Chart.js weekly visualizations, streak tracking, earned achievement badges, and personal/collective impact dashboards.',
    stack: ['React 19', 'Chart.js', 'react-chartjs-2', 'Tailwind CSS', 'Lucide React'],
    image: carbonTrackerImg,
    imageAlt: 'Gamified Carbon Footprint Tracker Climate Impact Challenge screenshot',
    githubUrl: 'https://github.com/Pradeep0997/carbon-footprint-tracker-1m1b',
    liveUrl: 'https://carbon-footprint-tracker-1m1b.vercel.app',
  },
  {
    id: 'servicenow-loaner',
    title: 'Enterprise IT Asset & Loaner System',
    subtitle: 'ServiceNow Custom App & Workflow Automation',
    category: 'Mobile & Enterprise',
    metric: 'CMDB + Flow Designer',
    description:
      'Custom ServiceNow application extending the core Task table to automate hardware reservations via Service Portal record producers, dynamic UI Policies, Flow Designer approval routing, notifications, and CMDB asset tracking.',
    stack: ['ServiceNow', 'Task Table', 'Flow Designer', 'UI Policies', 'Service Portal', 'CMDB'],
    image: servicenowLoanerImg,
    imageAlt: 'ServiceNow Loaner Request custom table extending Task architecture screenshot',
    githubUrl: 'https://github.com/Pradeep0997/servicenow-loaner-asset-management',
  },
  {
    id: 'student-crm',
    title: 'Student Lead Management (Mini CRM)',
    subtitle: 'React Native (Expo) Mobile App',
    category: 'Mobile & Enterprise',
    metric: 'Offline AsyncStorage',
    description:
      'Cross-platform mobile CRM for creating, viewing, and deleting student leads with strict input validation, auto-generated avatars, modal course dropdown, stack navigation, and persistent AsyncStorage.',
    stack: ['React Native', 'Expo', 'React Navigation', 'AsyncStorage', 'Ionicons', 'JavaScript'],
    image: studentCrmImg,
    imageAlt: 'Student Lead Management React Native mobile app list screen screenshot',
    containImage: true,
    githubUrl: 'https://github.com/Pradeep0997/student-lead-management-react-native',
  },
  {
    id: 'course-simplifier',
    title: 'Course Content Simplifier',
    subtitle: 'AI Text Simplification with IBM NLU & Cloudant',
    category: 'AI & Web',
    metric: 'IBM Cloud & NLU',
    description:
      'Web application that breaks down complex course material into concise, readable summaries using IBM Natural Language Understanding and Cloudant storage with a Node.js & EJS backend.',
    stack: ['Node.js', 'Express.js', 'EJS', 'IBM NLU', 'IBM Cloudant'],
    image: courseSimplifierImg,
    imageAlt: 'Course Content Simplifier web application screenshot',
    githubUrl: 'https://github.com/Pradeep0997/course-simplifier',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['Java', 'Python', 'Scala', 'JavaScript (ES6+)', 'C', 'SQL'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    skills: [
      'Spring Boot',
      'Spring Framework',
      'Spring Security',
      'Akka (Actor Model)',
      'Slick ORM',
      'Node.js',
      'React.js',
      'React Native (Expo)',
      'Express.js',
      'Tailwind CSS',
      'Framer Motion',
      'Socket.io',
      'Chart.js',
    ],
  },
  {
    id: 'apis',
    title: 'Testing, Quality & APIs',
    skills: [
      'Unit & Integration Testing',
      'Edge-Case & Failure-Mode Debugging',
      'RESTful API Design',
      'JWT & Bcrypt',
      'OAuth 2.0',
      'RBAC',
      'Razorpay Webhooks',
      'JSON',
      'HTTP/HTTPS',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB Atlas',
      'Redis',
      'IBM Cloudant',
      'AsyncStorage',
      'JDBC',
      'SQL Query Optimization',
    ],
  },
  {
    id: 'tools',
    title: 'Tools, Cloud & Platforms',
    skills: [
      'Git & GitHub',
      'Maven',
      'Vite',
      'Postman',
      'API Testing',
      'ServiceNow (Flow Designer, CMDB, UI Policies)',
      'Vercel & Render',
      'Agile Sprint Workflows',
      'Technical Documentation',
    ],
  },
  {
    id: 'foundations',
    title: 'Core CS & AI Foundations',
    skills: [
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'Design Patterns',
      'Google Gemini API',
      'Prompt Engineering',
      'IBM NLU',
      'Deep Learning & LLM Fundamentals',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology — Computer Science & Engineering',
  institution: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley',
  score: 'CGPA: 9.2 / 10.0',
  highlights: [
    {
      title: 'GATE 2026 — Computer Science & Engineering',
      detail: 'All India Rank 7,514',
    },
    {
      title: 'Algorithmic Problem Solving',
      detail: '500+ problems solved on LeetCode',
    },
  ],
};

export const CERTIFICATIONS = [
  {
    title: 'Introduction to Large Language Models',
    issuer: 'NPTEL',
    meta: 'Score: 80%',
  },
  {
    title: 'Deep Learning',
    issuer: 'NPTEL',
    meta: 'Score: 76%',
  },
  {
    title: 'Prompt Design in Vertex AI',
    issuer: 'Google Cloud Skill Badge',
    meta: 'Cloud & GenAI',
  },
  {
    title: 'AI & IBM Cloud',
    issuer: 'IBM SkillsBuild',
    meta: 'Verified Credential',
  },
  {
    title: 'MongoDB Developer Toolkit',
    issuer: 'MongoDB',
    meta: 'Database Engineering',
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
