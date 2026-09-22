import {
  Code2,
  Server,
  Smartphone,
  BarChart3,
  Workflow,
  ScanText,
  Github,
  Linkedin,
  Instagram,
  Mail,
  type LucideIcon,
} from 'lucide-react'

export type Social = { label: string; href: string; icon: LucideIcon }
export type Skill = { name: string; level: number }
export type SkillGroup = { title: string; icon: LucideIcon; blurb: string; skills: Skill[] }
export type Stat = { value: number; suffix?: string; label: string }
export type ExperienceItem = {
  role: string
  org: string
  period: string
  summary: string
  points: string[]
  tags: string[]
}
export type Project = {
  id: string
  title: string
  category: string
  year: string
  role: string
  description: string
  image?: string
  icon?: LucideIcon
  tags: string[]
  highlights: string[]
  impact?: string
  links?: { github?: string; live?: string }
  featured?: boolean
}
export type EducationItem = {
  title: string
  org: string
  period: string
  description: string
  icon: LucideIcon
  badge?: string
  image?: string
}

export const profile = {
  name: 'Vikneshwaran Murugaian',
  short: 'Viknesh',
  roles: [
    'Full-Stack Developer',
    'Mobile App Developer',
    'Data & Automation Engineer',
    'API & Integration Developer',
  ],
  tagline:
    'I build web and mobile products end to end - from clean front-ends and REST APIs to data dashboards, OCR pipelines, and Microsoft Power Platform automations.',
  location: 'Johor Bahru, Malaysia',
  email: 'viknesh1119@gmail.com',
  available: true,
  socials: [
    { label: 'GitHub', href: 'https://github.com/Viknesh19', icon: Github },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vikneshwaran-murugaian-62281a359/',
      icon: Linkedin,
    },
    { label: 'Instagram', href: 'https://www.instagram.com/viknesh_02_/', icon: Instagram },
    { label: 'Email', href: 'mailto:viknesh1119@gmail.com', icon: Mail },
  ] as Social[],
}

export const stats: Stat[] = [
  { value: 8, suffix: '+', label: 'Projects delivered' },
  { value: 6, suffix: '', label: 'Languages coded' },
  { value: 1, suffix: '', label: 'Silver medal (ICE-CInno)' },
  { value: 3, suffix: '', label: 'Languages spoken' },
]

export const about = {
  paragraphs: [
    'I am an Information Technology graduate and a hands-on developer who enjoys owning a product across the whole stack - designing the interface, wiring the backend and APIs, and shipping it to web or mobile.',
    'My work spans web and Flutter apps, Python and C# backends, REST API design and integration, data visualization, OCR document processing, and Microsoft Power Platform automation. I like turning messy, manual workflows into clean, reliable software.',
  ],
  highlights: [
    'Web & mobile - end to end',
    'REST APIs - build & integrate',
    'Data visualization',
    'OCR & document automation',
    'Power Automate & Power Apps',
    'AI chatbots & LLM APIs',
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: Code2,
    blurb: 'Responsive, accessible interfaces with modern tooling.',
    skills: [
      { name: 'HTML, CSS & JavaScript', level: 90 },
      { name: 'React & Tailwind', level: 80 },
      { name: 'Responsive UI / UX', level: 88 },
      { name: 'Framer Motion', level: 75 },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: Server,
    blurb: 'Building and integrating REST APIs and data layers.',
    skills: [
      { name: 'Python & Flask', level: 85 },
      { name: 'REST API design', level: 85 },
      { name: 'C# / .NET', level: 78 },
      { name: 'SQL databases', level: 85 },
    ],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    blurb: 'Cross-platform apps with clean user journeys.',
    skills: [
      { name: 'Flutter & Dart', level: 82 },
      { name: 'Ionic', level: 70 },
      { name: 'Firebase', level: 76 },
      { name: 'Mobile UI/UX', level: 80 },
    ],
  },
  {
    title: 'Data & Visualization',
    icon: BarChart3,
    blurb: 'Turning raw data into clear, decision-ready insight.',
    skills: [
      { name: 'Pandas & NumPy', level: 82 },
      { name: 'Matplotlib / Seaborn', level: 80 },
      { name: 'Dashboards', level: 82 },
      { name: 'Data cleaning', level: 86 },
    ],
  },
  {
    title: 'Power Platform',
    icon: Workflow,
    blurb: 'Low-code automation for real business workflows.',
    skills: [
      { name: 'Power Automate', level: 82 },
      { name: 'Power Apps', level: 78 },
      { name: 'SharePoint & flows', level: 74 },
      { name: 'Process automation', level: 84 },
    ],
  },
  {
    title: 'AI, OCR & Automation',
    icon: ScanText,
    blurb: 'OCR pipelines, LLM APIs, and scripted automation.',
    skills: [
      { name: 'OCR pipelines', level: 80 },
      { name: 'AI chatbots / LLM APIs', level: 78 },
      { name: 'API integration', level: 86 },
      { name: 'Scripting & automation', level: 85 },
    ],
  },
]

export const toolbelt: string[] = [
  'Python',
  'JavaScript',
  'C#',
  'Java',
  'C / C++',
  'Dart',
  'Flutter',
  'Flask',
  'SQL',
  'Pandas',
  'Power Automate',
  'Power Apps',
  'Firebase',
  'Git',
  'REST APIs',
  'OCR',
]

export const experience: ExperienceItem[] = [
  {
    role: 'IT Developer Intern',
    org: 'PNE Electric Sdn. Bhd.',
    period: '2024',
    summary:
      'Built and improved internal tools and provided day-to-day IT support for the team.',
    points: [
      'Developed a web-based ticketing system and refreshed product summary pages.',
      'Built a C# auto-label system that reads weight sensors and prints accurate labels.',
      'Handled account setup, troubleshooting, and documentation for staff.',
    ],
    tags: ['C#', '.NET', 'Web', 'SQL', 'IT Support'],
  },
  {
    role: 'Freelance Developer & Data Projects',
    org: 'Independent',
    period: '2023 - Present',
    summary:
      'Delivered web/mobile apps, API integrations, OCR automation, and data dashboards for coursework and personal clients.',
    points: [
      'Designed REST APIs and integrated third-party and AI/LLM APIs.',
      'Built OCR pipelines to extract structured data from documents.',
      'Automated repetitive workflows with Microsoft Power Platform.',
    ],
    tags: ['Flutter', 'Python', 'REST APIs', 'OCR', 'Power Platform'],
  },
  {
    role: 'Home Tuition Tutor',
    org: 'Part-time',
    period: '2024',
    summary: 'Mentored students with structured lessons tailored to their needs.',
    points: [
      'Built confidence through clear, patient explanation and practice.',
      'Adapted teaching pace and materials per student.',
    ],
    tags: ['Mentoring', 'Communication'],
  },
  {
    role: 'Event Volunteer - Usher Crew',
    org: 'Live Music Concerts',
    period: '2023 - 2024',
    summary: 'Coordinated audience flow and guest services for large live events.',
    points: [
      'Managed check-in, seating, and crowd flow for big venues.',
      'Coordinated in real time with stage and security teams.',
    ],
    tags: ['Event Ops', 'Teamwork'],
  },
]

export const projects: Project[] = [
  {
    id: 'cartip',
    title: 'CarTip - Virtual Car Customizer & Maintenance Tracker',
    category: 'Final Year Project',
    year: '2025',
    role: 'Mobile Developer & UI/UX Designer',
    description:
      'A Flutter mobile app that lets users preview vehicle customization in 3D, track maintenance and service history, and ask questions through an integrated AI chatbot.',
    image: 'img/projects/cartip.png',
    tags: ['Flutter', '3D Preview', 'AI Chatbot', 'Firebase'],
    highlights: [
      '3D vehicle preview flow for exploring customization options.',
      'Maintenance tracker for service records and reminders.',
      'AI chatbot for vehicle and app support questions.',
    ],
    impact: 'Silver Medal at ICE-CInno 2024 with a ready-to-demo capstone prototype.',
    links: { github: 'https://github.com/Viknesh19' },
    featured: true,
  },
  {
    id: 'ocr',
    title: 'OCR Document & Invoice Extraction',
    category: 'AI / Automation',
    year: '2025',
    role: 'Developer',
    icon: ScanText,
    description:
      'A Python OCR pipeline that reads scanned documents and invoices, extracts structured fields, and exposes the results through a REST API for downstream systems.',
    tags: ['Python', 'OCR', 'REST API', 'Automation'],
    highlights: [
      'Pre-processing and OCR to pull key fields from documents.',
      'Validation rules to flag low-confidence or out-of-range values.',
      'Clean REST API so other apps can fetch the extracted data.',
    ],
    impact: 'Cut manual data entry by turning documents into structured, queryable data.',
  },
  {
    id: 'power-platform',
    title: 'Power Platform Automation Suite',
    category: 'Microsoft Power Platform',
    year: '2024',
    role: 'Low-code Developer',
    icon: Workflow,
    description:
      'Automations built with Power Automate and Power Apps to replace manual, repetitive business workflows with reliable, trackable processes.',
    tags: ['Power Automate', 'Power Apps', 'SharePoint'],
    highlights: [
      'Automated approvals, notifications, and data sync flows.',
      'Custom Power Apps forms wired to SharePoint data.',
      'Reduced manual handling and human error in daily tasks.',
    ],
    impact: 'Freed up time by automating routine, error-prone workflows.',
  },
  {
    id: 'data-viz',
    title: 'Data Analysis & Visualization',
    category: 'Data',
    year: '2025',
    role: 'Data Analyst',
    description:
      'Exploratory data analysis in Python that cleans and merges datasets, then builds clear dashboards and visual stories to surface trends for decision-makers.',
    image: 'img/projects/dashboard.png',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    highlights: [
      'Cleaned and merged datasets for consistent metrics.',
      'Built dashboards highlighting trends and anomalies.',
      'Delivered concise insight summaries for quick decisions.',
    ],
    impact: 'Helped prioritize high-impact initiatives from surfaced trends.',
  },
  {
    id: 'auto-label',
    title: 'PNE Auto Label System',
    category: 'Automation',
    year: '2024',
    role: 'Developer',
    description:
      'A C# desktop system that reads weight-sensor data in real time and prints accurate labels, ensuring reliable output for warehouse operations.',
    image: 'img/projects/pne-label.png',
    tags: ['C#', '.NET', 'Hardware IO', 'SQL'],
    highlights: [
      'Integrated weight sensors for real-time measurement.',
      'Auto-generated labels with safeguards for out-of-range values.',
      'Streamlined UI for quick operator training.',
    ],
    impact: 'Improved labeling accuracy and reduced manual double-checks.',
  },
  {
    id: 'pne-systems',
    title: 'PNE Internal Web Systems',
    category: 'Web / Internship',
    year: '2024',
    role: 'IT Intern',
    description:
      'Improved internal tools during my internship - a web-based ticketing system and clearer product summary pages - alongside daily IT support.',
    image: 'img/projects/pne-it.png',
    tags: ['HTML', 'CSS', 'PHP', 'Helpdesk'],
    highlights: [
      'Refined ticket categories and response templates.',
      'Updated product pages with clearer specs and layout.',
      'Onboarded new team members and set up accounts.',
    ],
    impact: 'Reduced repeat helpdesk questions and improved documentation clarity.',
  },
  {
    id: 'lily',
    title: "Lily's Adventure - Web Game",
    category: 'Interactive',
    year: '2024',
    role: 'Designer & Developer',
    description:
      'An educational browser game blending storytelling with quick challenges, built with core game logic and responsive UI for smooth keyboard play.',
    image: 'img/projects/lily.png',
    tags: ['JavaScript', 'HTML', 'CSS', 'Canvas'],
    highlights: [
      'Core gameplay loop with score, levels, and obstacles.',
      'Custom UI for instructions, pause, and level completion.',
      'Responsive layout for desktop and tablet.',
    ],
    impact: 'Boosted demo-day engagement with players clearing multiple levels.',
  },
  {
    id: 'leadership',
    title: 'Leadership & Community',
    category: 'Service',
    year: '2023 - Present',
    role: 'Tutor & Volunteer',
    description:
      'Balanced part-time tutoring with volunteer event operations - supporting student growth while coordinating guest services for large venues.',
    image: 'img/projects/parttime.png',
    tags: ['Mentorship', 'Event Ops', 'Teamwork'],
    highlights: [
      'Structured lesson plans tailored to each student.',
      'Front-of-house support for check-in and seating.',
      'Real-time coordination with stage and security teams.',
    ],
    impact: 'Helped students grow while keeping live events running smoothly.',
  },
]

export const education: EducationItem[] = [
  {
    title: 'Bachelor of Information Technology',
    org: 'Raffles University',
    period: 'Sept 2022 - Aug 2025',
    description:
      'Focused on software development, data analytics, and web technologies with project-based delivery across the full stack.',
    icon: Code2,
    image: 'img/edu/uni.jpg',
  },
  {
    title: 'ICE-CInno 2024 - Silver Medal',
    org: 'Intl. Competition & Exhibition on Computing Innovation',
    period: '2024',
    description:
      'Awarded Silver for the CarTip virtual car customizer & maintenance tracker with 3D preview and an AI chatbot.',
    icon: BarChart3,
    badge: 'Award',
    image: 'img/edu/ice-cinno.png',
  },
  {
    title: 'Secondary Education (STPM)',
    org: 'Maktab Sultan Abu Bakar / English College',
    period: '2020 - 2022',
    description:
      'Completed STPM with a focus on analytical thinking and academic discipline.',
    icon: Server,
    image: 'img/edu/secondary.jpg',
  },
  {
    title: 'Primary Education',
    org: 'SJK(T) Taman Tun Aminah',
    period: 'Foundation years',
    description:
      'Built a strong foundation in core subjects, discipline, and teamwork.',
    icon: Smartphone,
    image: 'img/edu/primary.jpg',
  },
]

// Primary nav (desktop dock). The command palette lists every section.
// Desktop bar. `wide` links only appear once there is room for them (xl+);
// below that the burger menu still lists every section from `allSections`.
export const navLinks = [
  { id: 'about', label: 'Identity' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'systems', label: 'Systems' },
  { id: 'codelab', label: 'Code Lab', wide: true },
  { id: 'mobile', label: 'Mobile', wide: true },
  { id: 'education', label: 'Education', wide: true },
  { id: 'contact', label: 'Contact' },
]

export const allSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Identity' },
  { id: 'skills', label: 'Skill Matrix' },
  { id: 'projects', label: 'Mission Archive' },
  { id: 'timeline', label: 'Runtime Log' },
  { id: 'systems', label: 'Data & API Ops' },
  { id: 'codelab', label: 'Code Lab' },
  { id: 'mobile', label: 'Mobile Deck' },
  { id: 'education', label: 'Training Records' },
  { id: 'contact', label: 'Comm Portal' },
]
