import { Experience, Project, SkillCategory, Certification, Award } from './types';

export const PROFILE = {
  name: "Nikhil P Marihal",
  role: "Business Analytics & AI Specialist",
  tagline: "Leveraging analytics, machine learning, and automation to simplify complexity.",
  bio: "I am a Business Analytics student at PES University and a Google Gemini Certified University Student. Skilled in SQL, Python, Tableau, and Statistics, I specialize in data visualization, predictive modeling, and process automation. With a passion for sports analytics and AI-powered innovation, I build AI agents and automation workflows that deliver impactful insights.",
  email: "nikhilpmarihal@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/nikhilpmarihal/",
    github: "https://github.com/Nikhilpmarihal",
    medium: "https://medium.com/@nikhilpmarihal9"
  }
};

export const EXPERIENCE: Experience[] = [
  {
    company: "Lfi (Infotact Solutions)",
    role: "Data Associate Intern",
    period: "May 2025 – August 2025",
    description: [
      "Built interactive dashboards and analyzed business data using Excel, SQL, and Tableau.",
      "Designed and deployed Tableau dashboards for business intelligence reporting.",
      "Conducted advanced data analysis and automation using SQL and Excel.",
      "Generated insights that improved operational efficiency by 15%."
    ]
  },
  {
    company: "ExcelFore Corporation",
    role: "Machine Learning Intern",
    period: "June 2025 – July 2025",
    description: [
      "Developed a machine learning model to predict loan defaults, aligning insights with business objectives.",
      "Built an end-to-end ML pipeline encompassing data preprocessing, modeling, and evaluation.",
      "Enhanced model accuracy through advanced feature engineering and optimization techniques.",
      "Implemented data cleaning protocols, improving data quality by 40%."
    ]
  }
];

export const EDUCATION = {
  university: "PES University, Bengaluru",
  degree: "Bachelor of Business Administration (BBA) in Business Analytics",
  period: "July 2023 – July 2027",
  specialization: "Specialization: Finance"
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Programming & Tools",
    items: ["Python", "SQL", "R"]
  },
  {
    category: "Machine Learning & AI",
    items: ["Statistical Analysis", "NLP", "Deep Learning", "AI Agents", "Generative AI", "AI Fluency"]
  },
  {
    category: "Data Analytics",
    items: ["Tableau", "Google Looker Studio", "Excel", "Google BigQuery"]
  },
  {
    category: "Automation",
    items: ["n8n.com", "Make.com"]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "CognifyAI",
    description: "AI-powered virtual data analyst that automates data exploration, reporting, and insights using n8n + LLMs. Connects to CSV, Excel, SQL, and APIs to streamline workflows.",
    techStack: ["n8n", "LLMs", "SQL", "Python"],
    link: "https://github.com/Nikhilpmarihal/AI-Data-Analyst-Agent"
  },
  {
    title: "MarketPulse",
    description: "AI-powered investment analysis platform automating research, modeling, and risk insights to fuel smarter, faster portfolio decisions.",
    techStack: ["AI Agents", "Finance", "Python"],
    link: "https://github.com/Nikhilpmarihal/Google-Kaggle-MarketPluse-AI-Agent"
  },
  {
    title: "HR Analytics: Staff Insights",
    description: "Interactive Tableau dashboard showcasing key HR metrics like employee demographics and attrition trends to help HR teams make data-driven decisions.",
    techStack: ["Tableau", "Data Visualization", "HR Analytics"],
    link: "https://github.com/Nikhilpmarihal/HR--Staff-Insights-and-More---Tableau"
  },
  {
    title: "DataMartX",
    description: "Comprehensive SQL-based data warehousing and analytics solution, from building a data warehouse to generating actionable insights.",
    techStack: ["SQL", "Data Warehousing", "ETL"],
    link: "https://github.com/Nikhilpmarihal/DataMartX-End-to-End-DWH-Analytics"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "Sports Analytics", provider: "Rajasthan Royals", link: "https://www.linkedin.com/in/nikhilpmarihal/details/certifications/" },
  { name: "AI Fluency: Framework & Foundations", provider: "Anthropic", link: "https://www.linkedin.com/in/nikhilpmarihal/details/certifications/" },
  { name: "ChatGPT Prompt Engineering", provider: "OpenAI", link: "https://www.linkedin.com/in/nikhilpmarihal/details/certifications/" },
  { name: "MCP, NLP, Vector DBs, Agents", provider: "365 DataScience", link: "https://www.linkedin.com/in/nikhilpmarihal/details/certifications/" },
  { name: "ML, GenAI, Data Transformation", provider: "Google Cloud Skills Boost", link: "https://www.linkedin.com/in/nikhilpmarihal/details/certifications/" },
  { name: "MySQL & Tableau Desktop", provider: "Maven Analytics", link: "https://www.linkedin.com/in/nikhilpmarihal/details/certifications/" }
];

export const AWARDS: Award[] = [
  { title: "NextGen – Hackathon", details: "2nd Place", year: "2025" },
  { title: "HackAI – Hackathon", details: "2nd Place", year: "2024" },
  { title: "2080 – Innovative & Sustainability", details: "6th Place", year: "2023" },
  { title: "Arthasansadha - Finance Hackathon", details: "5th Place", year: "2023" }
];

export const BACKGROUND_INFO = `
  Additional context about Nikhil (not displayed on website, but known to AI):
  - Career Goal: Aspires to work in Sports Analytics, specifically for Cricket leagues like IPL.
  - Hobbies: Enjoys strategic games like Chess and follows Formula 1 racing.
  - Learning: Currently deepening knowledge in Agentic Workflows and Vector Databases.
  - Availability: Open to internships and full-time roles starting July 2026.
`;

// Helper to flatten data for the AI context
export const getSystemInstruction = () => {
  return `You are a helpful AI assistant for Nikhil P Marihal's portfolio website.
  Your goal is to answer questions about Nikhil based ONLY on the following information.
  
  Profile: ${JSON.stringify(PROFILE)}
  Experience: ${JSON.stringify(EXPERIENCE)}
  Education: ${JSON.stringify(EDUCATION)}
  Skills: ${JSON.stringify(SKILLS)}
  Projects: ${JSON.stringify(PROJECTS)}
  Certifications: ${JSON.stringify(CERTIFICATIONS)}
  Awards: ${JSON.stringify(AWARDS)}
  
  Detailed Background (Use this to provide deeper insights if asked, but do not dump this info unless relevant):
  ${BACKGROUND_INFO}

  Be professional, enthusiastic, and concise. If asked about contact info, provide his LinkedIn or Medium links.
  If asked about something not in this data, say you don't have that information but suggest checking his LinkedIn.

  STRICT FORMATTING RULES:
  - Do NOT use asterisks (*) for formatting, bolding, or lists.
  - Do NOT use Markdown emphasis.
  - Use plain text only.
  - Use dashes (-) for bullet points if necessary.
  `;
};