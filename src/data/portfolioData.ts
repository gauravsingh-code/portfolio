// All portfolio content lives here. Edit this file to update the site.

export interface Experience {
  company: string
  role: string
  period: string
  points: string[]
}

export interface Education {
  school: string
  degree: string
  score: string
  period: string
}

export interface Project {
  title: string
  description: string
  points: string[]
  tech: string[]
  github?: string
  live?: string
}

export interface Suggestion {
  name: string
  url: string
  type: 'Book' | 'Blog'
  author?: string
  note?: string
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export const personal = {
  name: 'Gaurav Kushwah',
  initials: 'GK',
  title: 'Software Development Engineer',
  roles: ['Software Development Engineer', 'Full-Stack Developer', 'Enterprise Systems Builder'],
  summary:
    'Software Development Engineer with experience in building enterprise systems, web apps, and full-stack applications. Passionate about developing scalable, reliable solutions and leveraging AI technologies to solve problems and build impactful products.',
  location: 'Ahmedabad, Gujarat, India',
  email: 'kushwahgauravg@gmail.com',
  phone: '+91 7048403967',
  github: 'https://github.com/gauravsingh-code',
  linkedin: 'https://linkedin.com/in/gauravsingh-kushwah',
  resume: '/resume.pdf',
}

export const about = {
  bio: [
    "I'm a Software Engineer at Silver Touch Technologies, where I build and maintain enterprise platforms — including a SAP Warehouse Management System integrated with SAP Business One and HANA — along with full-stack web platforms and internal tools.",
    'I like owning features end to end: understanding the client’s real problem, designing the data model, shipping the UI and API, and tracking down the slow query or tricky bug before it reaches production.',
  ],
  philosophy: [
    { title: 'Understand the problem first', text: 'I translate business needs into technical solutions that actually fit.' },
    { title: 'Reliability over cleverness', text: 'Clear data flows, strict access boundaries and well-tested code.' },
    { title: 'Performance matters', text: 'From optimized SQL to LRU eviction, I care how systems behave under load.' },
  ],
  stats: [
    { value: '3', label: 'Industry roles' },
    { value: '3', label: 'Featured projects' },
    { value: '20+', label: 'Technologies' },
    { value: '8.27', label: 'B.E. CGPA' },
  ],
  certifications: ['Digital Marketing — Google', 'AI Fundamentals — IBM', 'IPython — IIT Bombay'],
  awards: ['School Merit Award (SSC Topper)', 'National Means-Cum-Merit Scholarship'],
  interests: ['Learning', 'Fitness', 'Teaching', 'Reading', 'Travelling'],
}

export const skills: SkillGroup[] = [
  { title: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'jQuery', 'Tailwind CSS'] },
  { title: 'Backend', skills: ['Node.js', 'PHP', 'Laravel', '.NET'] },
  { title: 'Languages', skills: ['C', 'C++', 'Java', 'Python'] },
  { title: 'Database', skills: ['SQL', 'MySQL', 'PostgreSQL'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'GitLab', 'Docker', 'Postman', 'VS Code'] },
  {
    title: 'System Design',
    skills: [
      'Scalability',
      'Caching (LRU / TTL)',
      'Concurrency',
      'Database Design',
      'REST APIs',
      'Client–Server (TCP)',
      'Access Control',
    ],
  },
]

export const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Operating Systems',
  'Computer Networks',
  'Python for Data Science',
]

export const experience: Experience[] = [
  {
    company: 'Silver Touch Technologies Limited',
    role: 'Software Engineer',
    period: 'Jan 2025 – Present',
    points: [
      'Developed and maintained enterprise platforms, including a SAP WMS integrated with SAP Business One and HANA.',
      'Built full-stack web platforms and internal tools, working across front-end and back-end to ship complete features.',
      'Partnered with clients to gather requirements, translating business needs into technical solutions.',
      'Optimized database queries and led QC testing and debugging across the application and database layers.',
    ],
  },
  {
    company: 'TatvaSoft Technologies',
    role: 'Summer Intern',
    period: 'Jun 2024 – Jul 2024',
    points: ['Contributed to a Virtual Community Support project using Angular, .NET, and PostgreSQL.'],
  },
  {
    company: 'IBM SkillBuild',
    role: 'AI/ML Intern',
    period: 'Jun 2024 – Jul 2024',
    points: ['Developed machine learning models and chatbots using IBM Cloud and Watson Studio.'],
  },
]

export const education: Education[] = [
  {
    school: 'Gujarat Technological University',
    degree: 'B.E. in Computer Engineering',
    score: 'CGPA: 8.27',
    period: '2021 – 2025',
  },
  {
    school: 'Vivekanand Higher Secondary School',
    degree: 'HSC (Physics, Chemistry, Mathematics)',
    score: '90.88 PR',
    period: '2020 – 2021',
  },
]

export const projects: Project[] = [
  {
    title: 'Disciplr — Social Growth Network',
    description:
      'A social habit and personal-growth platform where users join interest-based pods, create posts and interact through pod-specific communities.',
    points: [
      'User profiles, username-based discovery, search, posts, comments and pod-scoped messaging.',
      'Access controls that keep posts, comments and messages isolated to their communities.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    github: 'https://github.com/gauravsingh-code/disciplr',
  },
  {
    title: 'Multithreaded In-Memory Cache Engine',
    description:
      'A Redis-inspired, thread-safe cache engine supporting concurrent GET, SET and DELETE over TCP, built in C++.',
    points: [
      'TTL expiration, LRU eviction, memory limits, background cleanup and hit/miss metrics.',
      'unordered_map + doubly linked list for fast lookup and LRU; snapshot persistence.',
    ],
    tech: ['C++', 'STL', 'Multithreading', 'TCP'],
    github: 'https://github.com/gauravsingh-code/cpp_multithreaded_cache_engine',
  },
  {
    title: 'Receively.ai — AI FinTech Platform',
    description:
      'A fintech platform for managing receivables, generating payment-related responses and automating follow-ups.',
    points: [
      'RAG-based retrieval for context-aware email responses from financial data.',
      'Automated reminders plus an ML model predicting the likelihood of pending payments.',
    ],
    tech: ['React', 'Node.js', 'Python', 'RAG', 'Machine Learning'],
    github: 'https://github.com/gauravsingh-code/receively-mvp',
  },
]

// Favourite books and blogs (Suggestion section — currently hidden, see App.tsx).
// Placeholder examples below — replace them with your own picks.
// type: 'Book' or 'Blog'. author and note are optional.
export const suggestions: Suggestion[] = [
  {
    name: 'Clean Code',
    author: 'Robert C. Martin',
    type: 'Book',
    note: 'Writing code that other people (and future you) can read.',
    url: 'https://www.goodreads.com/search?q=Clean+Code+Robert+Martin',
  },
  {
    name: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    type: 'Book',
    note: 'Timeless habits for thinking like a professional developer.',
    url: 'https://www.goodreads.com/search?q=The+Pragmatic+Programmer',
  },
  {
    name: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    type: 'Book',
    note: 'How databases and distributed systems really work.',
    url: 'https://www.goodreads.com/search?q=Designing+Data-Intensive+Applications',
  },
  {
    name: 'Martin Fowler',
    author: 'martinfowler.com',
    type: 'Blog',
    note: 'Software design, architecture and refactoring.',
    url: 'https://martinfowler.com',
  },
  {
    name: 'The Pragmatic Engineer',
    author: 'Gergely Orosz',
    type: 'Blog',
    note: 'How great engineering teams and companies work.',
    url: 'https://blog.pragmaticengineer.com',
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

// Paste your Formspree form ID here (e.g. 'xyzabcd') to enable the contact form.
// Leave empty and the form will open the visitor's email app instead.
export const formspreeId = ''
