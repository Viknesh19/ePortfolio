// Resume content. One base + three overlays (dev / it / data). Edit here, then `npm run cv`.
// Keep every claim consistent with src/data/profile.ts; bullets are written as outcomes.

export const base = {
  name: 'Vikneshwaran Murugaian',
  location: 'Johor Bahru, Malaysia',
  email: 'viknesh1119@gmail.com',
  phone: '', // add when ready, e.g. '+60 12-345 6789'
  links: [
    { label: 'viknesh19.github.io/ePortfolio', href: 'https://viknesh19.github.io/ePortfolio/' },
    { label: 'github.com/Viknesh19', href: 'https://github.com/Viknesh19' },
    {
      label: 'linkedin.com/in/vikneshwaran-murugaian-62281a359',
      href: 'https://www.linkedin.com/in/vikneshwaran-murugaian-62281a359/',
    },
  ],
  education: [
    {
      title: 'Bachelor of Information Technology',
      org: 'Raffles University',
      period: 'Sept 2022 - Aug 2025',
      note: 'Software development, data analytics and web technologies with project-based delivery across the full stack.',
    },
    {
      title: 'STPM',
      org: 'Maktab Sultan Abu Bakar (English College), Johor Bahru',
      period: '2020 - 2022',
    },
  ],
  awards: [
    {
      title: 'Silver Medal, ICE-CInno 2024 (CarTip)',
      org: 'International Competition & Exhibition on Computing Innovation',
      note: '',
    },
  ],
  languages: 'English, Malay, Tamil',
}

// Experience entries with per-variant bullet sets.
export const experience = {
  pne: {
    role: 'IT Developer Intern',
    org: 'PNE Electric Sdn. Bhd.',
    period: '2024',
    bullets: {
      dev: [
        'Built a C# / .NET auto-label system that reads live weight-sensor data and prints validated labels, with safeguards for out-of-range values.',
        'Developed a web-based helpdesk ticketing system (HTML, CSS, PHP, SQL) and refreshed the internal product summary pages.',
        'Provided day-to-day IT support: account setup, troubleshooting and written documentation for staff.',
      ],
      it: [
        'Provided first-line IT support for staff: account setup, onboarding, troubleshooting and written documentation.',
        'Developed a web-based helpdesk ticketing system with refined ticket categories and response templates, reducing repeat questions.',
        'Built a C# / .NET auto-label system that integrates weight sensors with label printing for warehouse operations.',
      ],
      data: [
        'Built a C# / .NET system that captures live weight-sensor readings, validates them against expected ranges and prints labels, improving labelling accuracy.',
        'Developed a SQL-backed helpdesk ticketing system that gave the team trackable records of every request.',
        'Refreshed product summary pages with clearer specifications and layouts.',
      ],
    },
  },
  freelance: {
    role: 'Freelance Developer',
    org: 'Independent',
    period: '2023 - Present',
    bullets: {
      dev: [
        'Delivered web and mobile applications end to end, from interface design to backend, APIs and deployment.',
        'Designed REST APIs and integrated third-party and LLM APIs into client and coursework projects.',
        'Built Python OCR pipelines that turn scanned documents into structured, queryable data.',
      ],
      it: [
        'Automated repetitive business workflows with Microsoft Power Automate and Power Apps: approvals, notifications and SharePoint data sync.',
        'Built Python OCR pipelines that replace manual data entry from scanned documents and invoices.',
        'Integrated REST and AI/LLM APIs into existing systems and documented the setups for hand-over.',
      ],
      data: [
        'Cleaned and merged datasets in Python (Pandas) and built dashboards and visual reports that surfaced trends for decision-makers.',
        'Built OCR pipelines that extract structured fields from invoices and documents, with validation rules that flag low-confidence values.',
        'Automated reporting and data-sync workflows with Microsoft Power Platform.',
      ],
    },
  },
  tutor: {
    role: 'Home Tuition Tutor',
    org: 'Part-time',
    period: '2024',
    bullets: {
      it: [
        'Planned and delivered structured lessons adapted to each student, building confidence through clear, patient explanation.',
      ],
    },
  },
}

export const projects = {
  cartip: {
    name: 'CarTip: Virtual Car Customizer & Maintenance Tracker',
    meta: 'Final Year Project · Flutter, Supabase, Firebase, LLM chatbot · 2024 - 2025',
    line: 'Flutter app with a 3D vehicle customization preview, a service-history tracker with reminders and an integrated AI chatbot. Designed the UX and built the app end to end, with Supabase for data and Firebase for auth and notifications. Silver Medal, ICE-CInno 2024.',
  },
  ocr: {
    name: 'OCR Document & Invoice Extraction',
    meta: 'Python, OpenCV, Tesseract, REST API · 2025',
    line: 'Pre-processing and OCR pipeline that pulls key fields from scanned invoices, scores confidence, flags out-of-range values and serves the results through a REST API for downstream systems.',
  },
  power: {
    name: 'Power Platform Automation Suite',
    meta: 'Power Automate, Power Apps, SharePoint · 2024',
    line: 'Approval, notification and data-sync flows plus custom Power Apps forms wired to SharePoint, replacing manual, error-prone handling of daily tasks.',
  },
  dataviz: {
    name: 'Data Analysis & Visualization',
    meta: 'Python, Pandas, Matplotlib, Seaborn · 2025',
    line: 'Exploratory analysis that cleans and merges datasets, then builds dashboards and concise insight summaries highlighting trends and anomalies for decision-makers.',
  },
  autolabel: {
    name: 'PNE Auto Label System',
    meta: 'C#, .NET, hardware I/O, SQL · 2024',
    line: 'Desktop system that reads weight sensors in real time and prints labels, with out-of-range safeguards and a streamlined UI for quick operator training.',
  },
  ticketing: {
    name: 'PNE Internal Web Systems',
    meta: 'HTML, CSS, PHP, SQL · 2024',
    line: 'Helpdesk ticketing system and product summary pages built during the internship, alongside documentation and onboarding for new team members.',
  },
  vkos: {
    name: 'VK//OS Portfolio (viknesh19.github.io/ePortfolio)',
    meta: 'React, TypeScript, Three.js, Framer Motion, Tailwind, GitHub Actions · 2026',
    line: 'Scroll-driven 3D portfolio with a persistent WebGL scene, command palette, light and dark themes, reduced-motion fallbacks and a Playwright screenshot harness; deployed through CI to GitHub Pages.',
  },
}

export const variants = {
  dev: {
    file: 'Vikneshwaran-Murugaian-CV-Software-Developer',
    headline: 'Full-Stack & Mobile Developer',
    summary:
      'Information Technology graduate who builds web and mobile products end to end: React and Flutter front-ends, Python and C# back-ends, REST APIs, OCR document pipelines and Microsoft Power Platform automation. Silver medallist at ICE-CInno 2024 for a Flutter app with a 3D customizer and AI chatbot. Open to full-stack, mobile and backend roles.',
    skills: [
      ['Languages', 'Python, JavaScript / TypeScript, C#, Dart, Java, C / C++, SQL'],
      ['Frontend', 'React, Tailwind CSS, Framer Motion, Three.js, HTML / CSS, responsive UI'],
      ['Backend & APIs', 'Flask, .NET, PHP, REST API design, JWT auth, MySQL, SQL Server, SQLite'],
      ['Mobile', 'Flutter, Ionic, Supabase / Firebase, local notifications'],
      ['Tools', 'Git, GitHub Actions, Vite, Playwright, OCR (OpenCV, Tesseract), Power Automate, Power Apps'],
    ],
    experience: [
      ['pne', 'dev'],
      ['freelance', 'dev'],
    ],
    projects: ['cartip', 'ocr', 'autolabel', 'vkos'],
  },
  it: {
    file: 'Vikneshwaran-Murugaian-CV-IT-Executive',
    headline: 'IT Executive · Systems, Support & Automation',
    summary:
      'Information Technology graduate with hands-on experience supporting users and building the internal systems they rely on: helpdesk ticketing, account setup and documentation, Microsoft Power Platform automation and SharePoint flows, plus integrations with business hardware and OCR document processing. Comfortable with Windows, SQL databases and scripting. Open to IT executive, support and systems roles.',
    skills: [
      ['Support & systems', 'Helpdesk & ticketing, onboarding & account setup, troubleshooting, documentation, Windows'],
      ['Microsoft 365', 'Power Automate, Power Apps, SharePoint, Excel, approval & notification flows'],
      ['Databases & data', 'SQL (MySQL, SQL Server, SQLite), data cleaning, reporting'],
      ['Scripting & dev', 'Python, C# / .NET, PHP, HTML / CSS / JavaScript, REST APIs'],
      ['Automation', 'OCR document pipelines, process automation, hardware integration (sensors, label printers)'],
    ],
    experience: [
      ['pne', 'it'],
      ['freelance', 'it'],
    ],
    projects: ['ticketing', 'power', 'autolabel', 'ocr'],
  },
  data: {
    file: 'Vikneshwaran-Murugaian-CV-Data-Analyst',
    headline: 'Data Analyst · Python, SQL & Dashboards',
    summary:
      'Information Technology graduate who turns raw, messy data into decision-ready insight: cleaning and merging datasets in Python, writing analytics SQL, building dashboards and visual reports, and extracting structured data from documents with OCR. Automates reporting workflows with Microsoft Power Platform. Open to data analyst and junior BI roles.',
    skills: [
      ['Analysis', 'Python (Pandas, NumPy), data cleaning & merging, exploratory analysis, validation rules'],
      ['Visualization & reporting', 'Matplotlib, Seaborn, dashboards, insight summaries, Excel'],
      ['Databases', 'SQL (MySQL, SQL Server, SQLite): joins, aggregations, reporting queries'],
      ['Automation', 'OCR data extraction (OpenCV, Tesseract), Power Automate, Power Apps, SharePoint'],
      ['Programming', 'Python, C#, JavaScript, REST APIs, Git'],
    ],
    experience: [
      ['freelance', 'data'],
      ['pne', 'data'],
    ],
    projects: ['dataviz', 'ocr', 'power', 'cartip'],
  },
}
