import type { PortfolioData } from '@/types/portfolio'

export const portfolioData: PortfolioData = {
  name: 'Pouya Bakhshi',
  title: 'Front-End Developer',
  summary:
    'Front-End Developer with 4+ years of experience delivering production-grade web applications across diverse domains, including blockchain custody platforms, GIS-based government systems, and large-scale governance, risk, and compliance dashboards.',
  heroDescription:
    'Building scalable, high-performance web applications with React.js, Next.js, and TypeScript. Experienced in enterprise platforms, blockchain solutions, GIS systems, and compliance management applications.',
  aboutDescription:
    "I'm a Front-End Developer with 4+ years of experience building enterprise-grade web applications across blockchain, government, GIS, and compliance domains. My expertise lies in creating scalable frontend architectures using React.js, Next.js, and TypeScript while maintaining performance, maintainability, and excellent user experiences. I enjoy transforming complex business requirements into intuitive and efficient interfaces through reusable component systems, clean architecture, and modern frontend practices.",

  contact: {
    email: 'pouyabakhshiinfo@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pouya-bakhshi-a19285223',
    github: 'https://github.com/ipouya79',
    location: 'Tehran, Iran',
  },

  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/ipouya79', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pouya-bakhshi-a19285223', icon: 'linkedin' },
    { name: 'Email', url: 'mailto:pouyabakhshiinfo@gmail.com', icon: 'mail' },
  ],

  strengths: [
    'Frontend Architecture',
    'React Ecosystem',
    'TypeScript Development',
    'Performance Optimization',
    'Reusable Design Systems',
    'Enterprise Applications',
    'API Integration',
    'CI/CD Workflows',
    'Responsive Design',
    'Code Review & Collaboration',
  ],

  skills: [
    { category: 'Frontend Technologies', items: ['React.js', 'Next.js', 'JavaScript', 'TypeScript'] },
    { category: 'UI & Styling', items: ['Tailwind CSS', 'ShadCN UI', 'Ant Design', 'Bootstrap', 'Sass', 'HTML5', 'CSS3'] },
    { category: 'State Management', items: ['Redux', 'Redux Toolkit', 'TanStack Query'] },
    { category: 'Forms & Validation', items: ['React Hook Form', 'Formik'] },
    { category: 'Tools & DevOps', items: ['Git', 'Docker', 'CI/CD'] },
    {
      category: 'Development Practices',
      items: ['Code Review', 'Performance Optimization', 'Bundle Size Optimization', 'Responsive Design', 'REST API Integration', 'SSR', 'SSG', 'ISR'],
    },
  ],

  selectedTechnologies: [
    'React.js', 'Next.js', 'TypeScript', 'JavaScript',
    'Tailwind CSS', 'Redux', 'TanStack Query', 'Framer Motion',
    'Git', 'Docker', 'REST APIs', 'Node.js',
  ],

  experiences: [
    {
      company: 'KUKNOS',
      role: 'Front-End Developer',
      period: '2024 – Present',
      responsibilities: [
        'Develop enterprise-scale web applications using React.js, Next.js, and TypeScript',
        'Design reusable UI components and contribute to architecture decisions',
        'Conduct code reviews and mentor junior developers',
        'Optimize performance using lazy loading and code splitting techniques',
        'Collaborate with designers, backend developers, and product teams',
        'Contribute to CI/CD implementation and deployment pipelines',
      ],
      achievements: [
        'Designed a reusable component library adopted across multiple product teams',
        'Optimized application performance through code splitting and lazy loading',
        'Contributed to frontend architecture decisions and established coding standards',
      ],
    },
    {
      company: 'KandaIdea',
      role: 'Front-End Developer',
      period: '2022 – 2024',
      responsibilities: [
        'Developed enterprise and government platforms with React.js',
        'Built responsive interfaces and integrated REST APIs',
        'Implemented complex business workflows and GIS-based systems',
        'Improved maintainability through reusable component architecture',
        'Collaborated across the full software development lifecycle',
      ],
      achievements: [
        'Built a GIS dashboard processing 100K+ data points',
        'Reduced development time by 30% with reusable components',
        'Implemented real-time data synchronization for municipal systems',
      ],
    },
  ],

  projects: [
    {
      title: 'Ganjin | Custody Wallet Platform',
      category: 'Blockchain / FinTech',
      description: 'Blockchain-based custody platform for tokenized real-world assets including gold, real estate, diamonds, and commodities.',
      responsibilities: [
        'Developed frontend modules and implemented asset management workflows',
        'Integrated backend APIs and built reusable UI components',
        'Optimized performance for complex financial data visualizations',
      ],
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      featured: true,
    },
    {
      title: 'GRC Pro | Governance Risk & Compliance Platform',
      category: 'Enterprise SaaS',
      description: 'Integrated Governance, Risk, and Compliance platform helping organizations manage compliance, risk assessment, governance processes, and internal controls.',
      responsibilities: [
        'Developed dashboards and risk management modules',
        'Created scalable frontend architecture with efficient state management',
        'Improved performance through code splitting and lazy loading',
      ],
      techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'ShadCN UI', 'TanStack Query'],
      featured: true,
    },
    {
      title: 'Kanoon 2020',
      category: 'Government Platform',
      description: 'National platform for Official Judiciary Experts of Iran, serving thousands of users across the country.',
      responsibilities: [
        'Developed expert and administrative modules with complex business workflows',
        'Built dynamic forms and integrated REST APIs',
        'Improved user experience through intuitive interface design',
      ],
      techStack: ['React.js', 'TypeScript', 'Ant Design'],
      featured: true,
    },
    {
      title: 'IMIDRO Integrated Spatial Information System (IMSIIS)',
      category: 'GIS Platform',
      description: 'Spatial information system for mining and industrial projects, enabling geospatial data management and analysis.',
      responsibilities: [
        'Built spatial data interfaces and project management modules',
        'Integrated large-scale datasets with efficient rendering',
        'Improved accessibility and usability for diverse user groups',
      ],
      techStack: ['React.js', 'JavaScript', 'GIS Technologies', 'Bootstrap'],
    },
    {
      title: 'Isfahan Municipality Contract Management System',
      category: 'GIS Platform',
      description: 'Location-aware contract management and contractor monitoring system for municipal operations.',
      responsibilities: [
        'Developed reporting modules and management dashboards',
        'Built inspection workflows with geospatial data integration',
        'Integrated REST APIs for real-time data synchronization',
      ],
      techStack: ['React.js', 'JavaScript', 'GIS Technologies', 'Bootstrap'],
    },
    {
      title: 'KandaIdea Corporate Website',
      category: 'Corporate Website',
      description: 'Corporate website presenting company services, projects, and capabilities to potential clients.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap'],
    },
  ],

  education: [
    {
      degree: "Bachelor's Degree in Information Technology Engineering",
      institution: 'Shahid Shamsipour Technical and Vocational University',
      period: '2021 – 2023',
    },
    {
      degree: "Associate's Degree in Software Engineering",
      institution: 'Enghelab Eslami Technical and Vocational University',
      period: '2019 – 2021',
    },
  ],

  certifications: [],

  philosophy: [
    {
      title: 'Clean Code',
      description: 'Write code for humans first, computers second. Meaningful names, small functions, and clear patterns make systems maintainable.',
      icon: 'code',
    },
    {
      title: 'Reusability',
      description: 'Build once, reuse everywhere. Component-driven architectures reduce duplication and accelerate development across teams.',
      icon: 'layers',
    },
    {
      title: 'Scalability',
      description: 'Design systems that grow with the business. Clean abstractions and modular architectures prevent technical debt from accumulating.',
      icon: 'trending-up',
    },
    {
      title: 'Performance',
      description: 'Every millisecond matters. Optimize bundle size, leverage caching, and implement lazy loading to deliver instant experiences.',
      icon: 'zap',
    },
    {
      title: 'User Experience',
      description: 'Great software feels invisible. Intuitive interfaces, thoughtful micro-interactions, and accessibility create products people love.',
      icon: 'heart',
    },
  ],

  currentlyExploring: [
    'Advanced React Patterns',
    'Frontend Architecture',
    'Performance Engineering',
    'AI-assisted Development',
  ],
}
