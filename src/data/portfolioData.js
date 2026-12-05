import { BarChart3, BrainCircuit, Code2, Cpu, Database } from 'lucide-react'

export const PROFILE = {
  initials: 'ED',
  name: 'Eshanth Donikena',
  role: 'B.Tech CS & AI · Data Analytics',
  location: 'BASED IN INDIA',
  email: 'eshanthdonikena230@gmail.com',
  github: 'https://github.com/Eshanth1727',
  linkedin: 'https://www.linkedin.com/in/eshanth-donikena-28ba1a349/',
  resumeUrl: '/assets/Eshanth_Donikena_Resume.pdf',
  portraitUrl: '/assets/eshanth-portrait.jpeg',
}

export const NAV_LINKS = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
]

export const FOCUS_AREAS = [
  'Data Analytics',
  'Python & Pandas',
  'SQL & Modeling',
  'Applied AI',
  'Interactive BI',
]

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Analytical mindset',
    detail: 'Breaking noisy datasets into clear patterns, trends, and testable questions.',
  },
  {
    index: '02',
    title: 'Hands-on projects',
    detail: 'Learning through end-to-end builds across dashboards, SQL exploration, and ML.',
  },
  {
    index: '03',
    title: 'Always learning',
    detail: 'Continuously sharpening foundations in statistics, databases, and applied AI.',
  },
]

export const PROJECTS = [
  {
    number: '01',
    artType: 'sales',
    title: 'Sales Data Analysis Dashboard',
    type: 'DATA ANALYTICS',
    description:
      'An interactive view of sales performance designed to turn raw business data into clear trends and actionable insights.',
    summary:
      'Built to explore revenue patterns, product performance, and regional breakdowns through structured data preparation in Python/Pandas and interactive visual storytelling in Power BI.',
    highlights: [
      'Cleaned and transformed raw transactional tables using Python and Pandas for consistent reporting.',
      'Designed interactive Power BI views to surface seasonal trends, category mix, and performance drivers.',
      'Structured visual KPIs so stakeholders can quickly move from high-level summaries to granular slices.',
    ],
    stack: ['Python', 'Pandas', 'Power BI', 'Data Visualization'],
    href: 'https://github.com/Eshanth1727/sales-data-analysis-dashboard',
    icon: BarChart3,
  },
  {
    number: '02',
    artType: 'student',
    title: 'Student Performance Prediction',
    type: 'MACHINE LEARNING',
    description:
      'A predictive system that applies machine-learning techniques to student data to estimate academic performance.',
    summary:
      'An applied machine learning workflow that examines academic and behavioral indicators to model student outcomes, paired with a clean web interface for interactive input.',
    highlights: [
      'Prepared and analyzed student attributes with Pandas to identify key features influencing scores.',
      'Trained and evaluated regression/classification pipelines using supervised ML workflows in Python.',
      'Connected predictions to a lightweight HTML/CSS interface for accessible input and result display.',
    ],
    stack: ['Python', 'Machine Learning', 'Pandas', 'HTML / CSS'],
    href: 'https://github.com/Eshanth1727/student-performance-prediction',
    icon: BrainCircuit,
  },
  {
    number: '03',
    artType: 'loan',
    title: 'Bank Loan Risk Analysis',
    type: 'BUSINESS ANALYTICS',
    description:
      'An analysis project focused on understanding loan applicant data and exploring patterns relevant to credit risk.',
    summary:
      'A structured credit-risk exploration combining SQL querying and Python analysis to examine applicant profiles, repayment indicators, and risk segmentation.',
    highlights: [
      'Queried and aggregated applicant records with SQL to uncover default-related distributions.',
      'Analyzed credit attributes in Python to compare borrower segments and risk factors.',
      'Visualized risk profiles to communicate lending insights clearly for decision support.',
    ],
    stack: ['SQL', 'Python', 'Data Analysis', 'Visualization'],
    href: 'https://github.com/Eshanth1727/bank-loan-risk-analysis',
    icon: Database,
  },
]

export const SKILLS = [
  {
    index: '01',
    title: 'Data & Analytics',
    subtitle: 'Turning raw records into clear narratives',
    icon: BarChart3,
    items: ['SQL', 'Excel', 'Power BI', 'Statistics', 'Data Cleaning'],
  },
  {
    index: '02',
    title: 'Programming',
    subtitle: 'Wrangling data and building clean interfaces',
    icon: Code2,
    items: ['Python', 'Pandas', 'NumPy', 'HTML', 'CSS'],
  },
  {
    index: '03',
    title: 'Tools & Foundations',
    subtitle: 'Core systems, storage, and intelligent models',
    icon: Cpu,
    items: ['MySQL', 'SQLite', 'Git', 'GitHub', 'DBMS', 'Machine Learning'],
  },
]

export const TIMELINE = [
  {
    date: '2023 — 2027 · EXPECTED',
    title: 'B.Tech · Computer Science & AI',
    org: 'Parul University · Vadodara, Gujarat',
    detail:
      'Building foundations in computer science, artificial intelligence, databases and software development.',
    kind: 'education',
  },
  {
    date: 'HACKATHON',
    title: 'National-level finalist',
    org: 'Innova Hack · Team Lead',
    detail:
      'Led a project team and collaborated through the competition journey to reach the finals.',
    kind: 'award',
  },
]

export const CERTIFICATIONS = [
  {
    num: '01',
    name: 'SQL Basic',
    issuer: 'HackerRank',
    href: '/assets/hackerrank-sql-certificate.png',
  },
  {
    num: '02',
    name: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    href: '/assets/deloitte-data-analytics.pdf',
  },
  {
    num: '03',
    name: 'AWS Cloud Practitioner Foundation',
    issuer: 'ScholarHat',
    href: '/assets/aws-cloud-practitioner.pdf',
  },
  {
    num: '04',
    name: 'Introduction to Internet of Things',
    issuer: 'NPTEL · IIT Kharagpur',
    href: '/assets/nptel-iot-certificate.png',
  },
]
