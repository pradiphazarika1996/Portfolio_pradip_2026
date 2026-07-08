export interface ProjectLink {
  label: string;
  href: string;
  icon?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  tags: string[];
  links: ProjectLink[];
  icon?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "ipms",
    title: "Integrated Project Management System (iPMS)",
    description:
      "A project lifecycle management platform built for a government power distribution client (APTDCL), featuring district-level dashboards, KPI analytics, and role-based access across 100+ active infrastructure projects.",
    image: {
      src: "/assets/aptdcl.png",
      alt: "iPMS dashboard preview",
    },
    tags: ["Next.js", "TypeScript", "MongoDB", "Shadcn UI"],
    links: [
      { label: "Project Link", href: "https://aptdcl.in/", icon: "document" },
    ],
  },
  {
    id: "mac-scholarship-portal",
    title: "MAC Scholarship Portal — Admin Panel",
    description:
      "A full-featured admin panel for the Mising Autonomous Council government scholarship portal, supporting application review and status management for 5,000+ student applications.",
    image: {
      src: "/assets/mac.png",

      alt: "MAC Scholarship Portal admin panel preview",
    },
    tags: ["Next.js", "Express.js", "Sequelize", "MySQL"],
    links: [
      {
        label: "Project Link",
        href: "https://macasp.org/",
        icon: "document",
        target: "_blank",
      },
    ],
  },
  {
    id: "teacher-rationalization-system",
    title: "Teacher Rationalization System (TRS)",
    description:
      "A government platform for teacher registration, Aadhaar verification, and rationalization workflows across Assam, with cascading location data supporting accurate assignment across 1,000+ schools.",
    image: {
      src: "/assets/ttms.png",

      alt: "Teacher Rationalization System preview",
    },
    tags: ["Next.js", "TypeScript", "Ant Design", "PostgreSQL"],
    links: [
      {
        label: "Project Link",
        href: "https://hrmsassam.in/",
        icon: "document",
      },
    ],
  },
  {
    id: "provincialisation-management-system",
    title: "Provincialisation Management System (PMS)",
    description:
      "A government portal for the Assam Education Department that digitized the teacher provincialisation process, replacing manual workflows for 10,000+ school administrators.",
    image: {
      src: "/assets/pms.png",

      alt: "Provincialisation Management System preview",
    },
    tags: ["Next.js", "Express.js", "PostgreSQL", "Sequelize"],
    links: [
      {
        label: "Project Link",
        href: "https://pmsportal.org/",
        icon: "document",
      },
    ],
  },
];
