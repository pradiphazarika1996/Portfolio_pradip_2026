export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location?: string;
  current?: boolean;
  achievements: string[];
  tech: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "gratia-technology",
    role: "Full Stack Developer",
    company: "Gratia Technology Pvt. Ltd.",
    duration: "July 2025 — Present",
    location: "Guwahati, Assam",
    current: true,
    achievements: [
      "Spearheaded end-to-end development of a government Integrated Project Management System (iPMS), delivering a multi-role dashboard with secure authentication and fine-grained access control across three user roles (Admin, Manager, Field Officer), improving project tracking efficiency for 100+ active government projects.",
      "Engineered a multi-layer authentication system using JWT cookies and role-based route guards, eliminating unauthorized access attempts across all protected resources.",
      "Designed and integrated 15+ RESTful API endpoints using Express.js and MongoDB, enabling seamless data flow and reducing average response latency by ~25%.",
      "Built reusable, TypeScript-typed UI components with Shadcn UI, reducing component development time by ~30% and improving cross-team consistency.",
      "Optimized application performance through code-splitting, lazy loading, and memoization, cutting initial page load time by ~35% and improving Core Web Vitals scores.",
    ],
    tech: [
      "Next.js",
      "Node.js",
      "Express.js",
      "Redux Toolkit",
      "TypeScript",
      "Shadcn UI",
      "MongoDB",
    ],
  },
  {
    id: "kareng-technologies",
    role: "Frontend Developer",
    company: "Kareng Technologies",
    duration: "May 2022 — November 2024",
    location: "Guwahati, Assam",
    achievements: [
      "Designed and maintained scalable, role-based web dashboards for project management and government auditing workflows, supporting 3+ state-level government clients and 500+ concurrent users.",
      "Built proposal submission and tender management modules, automating manual government procurement workflows and reducing processing time by ~40%.",
      "Implemented RTK Query for server-state synchronization, eliminating redundant API calls by ~50% and improving data freshness across the application.",
      "Delivered 7+ fully responsive websites using WordPress and Elementor, achieving 100% cross-browser compatibility and mobile-first layouts.",
      "Collaborated with backend teams to design RESTful API contracts and integrated them with optimized state management workflows using Redux Toolkit, reducing state-related bugs by ~20%.",
    ],
    tech: [
      "Next.js",
      "Node.js",
      "Express.js",
      "Redux Toolkit",
      "RTK Query",
      "MySQL",
    ],
  },
  {
    id: "innovation-technologies",
    role: "React Developer",
    company: "Innovation Technologies",
    duration: "January 2020 — March 2021",
    location: "Guwahati, Assam",
    achievements: [
      "Developed key e-commerce platform features including product listing, shopping cart, checkout flow, and an admin management panel, contributing to a live commercial product serving 1,000+ daily users.",
      "Built 10+ responsive, reusable React components adhering to component-driven architecture, improving code reusability by ~25% across the application.",
      "Managed global application state with Redux Toolkit, ensuring predictable data flow and reducing state-related bugs by ~15% via standardized, slice-based patterns.",
    ],
    tech: ["React.js", "Redux Toolkit", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
];
