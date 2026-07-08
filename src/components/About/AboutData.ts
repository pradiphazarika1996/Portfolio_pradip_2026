export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface Strength {
  id: string;
  label: string;
}

export const ABOUT_STATS: Stat[] = [
  { id: "years", value: "4+", label: "Years Experience" },
  { id: "projects", value: "10+", label: "Projects Delivered" },
  { id: "users", value: "15K+", label: "Users Impacted" },
  { id: "stack", value: "20+", label: "Technologies" },
];

export const CORE_STRENGTHS: Strength[] = [
  { id: "problem-solving", label: "Problem Solving" },
  { id: "clean-code", label: "Clean Code" },
  { id: "collaboration", label: "Team Collaboration" },
  { id: "learning", label: "Continuous Learning" },
];
