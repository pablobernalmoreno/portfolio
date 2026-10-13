export const profile = {
  name: "Pablo Bernal Moreno",
  tagline: "Fullstack Software Developer building high-performance web applications with Next.js, React and .NET 8.",
  location: "Medellín, Colombia",
  email: "pbm1998@hotmail.com",
  linkedin: "https://www.linkedin.com/in/pablo-bernal-moreno",
  about:
    "Fullstack Software Developer with a Master’s in Software Development and 5+ years of experience building high-performance, scalable web applications with Next.js, React and .NET 8. Proven track record of optimizing deployment pipelines by 70% and architecting complex fintech and insurance dashboards, known for an autonomous, solution-oriented approach.",
};

export type Job = {
  company: string;
  role: string;
  period: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "Perficient",
    role: "Fullstack Developer (Next.js & .NET 8)",
    period: "2025 – Present",
    highlights: [
      "Architected and delivered a high-performance insurance broker MVP with Next.js and .NET 8, translating complex domain workflows end-to-end.",
      "Optimized API communication by implementing a Backend-for-Frontend (BFF) in .NET, reducing frontend data processing overhead and improving security.",
      "Accelerated time-to-market by 40% with AI-assisted development (GitHub Copilot), standardizing UI component libraries across teams.",
      "Engineered scalable microservices to support complex insurance workflows, ensuring high availability and clean, maintainable architecture.",
    ],
  },
  {
    company: "Perficient",
    role: "Fullstack Developer",
    period: "2023 – 2025",
    highlights: [
      "Engineered a real-time fintech solution with live data synchronization, driving a 25% increase in user engagement and financial decision-making.",
      "Streamlined release autonomy with automated CI/CD pipelines, slashing manual deployment overhead by 70% while ensuring high code stability.",
      "Scaled backend services in .NET to support high-concurrency user traffic, maintaining 99.9% uptime during peak financial trading periods.",
    ],
  },
  {
    company: "Perficient",
    role: "ReactJS Developer",
    period: "2020 – 2023",
    highlights: [
      "Led the frontend development of a high-performance e-commerce platform for a global car manufacturer, focusing on SEO optimization and mobile-first responsiveness.",
      "Achieved 70% code coverage by establishing a comprehensive testing suite with Jest and React Testing Library, significantly reducing production bugs.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js (Page/App Router)", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  { group: "Backend & DB", items: [".NET 8", "C#", "RESTful APIs", "Backend-for-Frontend (BFF)", "SQL Server", "Microservices"] },
  { group: "Tools & DevOps", items: ["Git", "GitHub Copilot", "CI/CD Pipelines", "Jest", "React Testing Library", "Jira"] },
  { group: "Methodologies", items: ["MVP Prototyping", "Clean Architecture", "Agile/Scrum", "Web Accessibility (WCAG)"] },
  { group: "Languages", items: ["Spanish (Native)", "English (C1)", "German (A1)"] },
];

export const education = [
  { school: "Universidad EAFIT", degree: "MS in Software Development", year: "2020" },
  { school: "Universidad EAFIT", degree: "BS in Software Engineering", year: "2017" },
];
