export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  link: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  provider: string;
  link: string;
}

export interface Award {
  title: string;
  details: string;
  year: string;
}
