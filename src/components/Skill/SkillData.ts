import type { SkillIconKey } from "./SkillIcon";

export interface Skill {
  id: string;
  name: string;
  icon: SkillIconKey;
}

/* Flat list, matching the reference layout exactly (icon + name, no
   category grouping, no proficiency bars). Icon colors cycle
   automatically, nothing else to update when adding more. */
export const SKILLS: Skill[] = [
  { id: "typescript", name: "TypeScript", icon: "terminal" },
  { id: "react-next", name: "React/Next.js", icon: "layers" },
  { id: "javascript", name: "JavaScript (ES6+)", icon: "bracket" },
  { id: "nodejs", name: "Node.js", icon: "cpu" },
  { id: "expressjs", name: "Express.js", icon: "hexagon" },
  { id: "redux-toolkit", name: "Redux Toolkit / RTK Query", icon: "atom" },
  { id: "mongodb", name: "MongoDB", icon: "leaf" },
  { id: "postgresql", name: "PostgreSQL", icon: "database" },
  { id: "mysql", name: "MySQL", icon: "database" },
  { id: "sequelize", name: "Sequelize ORM", icon: "wrench" },
  { id: "tailwind", name: "Tailwind CSS", icon: "wave" },
  { id: "antd", name: "Ant Design", icon: "palette" },
  { id: "git-github", name: "Git & GitHub", icon: "gitBranch" },
  { id: "postman", name: "Postman", icon: "send" },
  { id: "aws-gcp", name: "AWS / GCP", icon: "cloud" },
  { id: "authjs", name: "Auth.js", icon: "shield" },
  { id: "docker", name: "Docker", icon: "compass" },
];
