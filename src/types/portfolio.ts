export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface Contact {
  email: string
  linkedin: string
  github: string
  location: string
}

export interface Skill {
  category: string
  items: string[]
}

export interface Experience {
  company: string
  role: string
  period: string
  responsibilities: string[]
  achievements?: string[]
}

export interface Project {
  title: string
  category: string
  description: string
  responsibilities?: string[]
  techStack: string[]
  featured?: boolean
}

export interface Education {
  degree: string
  institution: string
  period: string
}

export interface Certification {
  title: string
  issuer: string
  date: string
  url?: string
}

export interface PhilosophyItem {
  title: string
  description: string
  icon: string
}

export interface PortfolioData {
  name: string
  title: string
  summary: string
  heroDescription: string
  aboutDescription: string
  contact: Contact
  socialLinks: SocialLink[]
  skills: Skill[]
  selectedTechnologies: string[]
  experiences: Experience[]
  projects: Project[]
  education: Education[]
  certifications: Certification[]
  strengths: string[]
  philosophy: PhilosophyItem[]
  currentlyExploring: string[]
}
