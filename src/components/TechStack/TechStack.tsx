import type { ReactNode } from "react";
import styles from "./TechStack.module.scss";

interface TechItem {
  id: string;
  label: string;
  icon: ReactNode;
}

/* Simple stroke-based icons (24x24, currentColor) — no external icon
   library assumed. Swap for lucide-react equivalents (Terminal, Layers,
   Database, Cloud, Sparkles, Code2) if you already have it installed. */
const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const TECH_STACK: TechItem[] = [
  {
    id: "typescript",
    label: "TypeScript",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m7 10 2 2-2 2M12 14h3" />
      </svg>
    ),
  },
  {
    id: "react-next",
    label: "React / Next.js",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
        <path d="M4 16.5V7.5M20 16.5V7.5M12 21v-9" />
      </svg>
    ),
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
        <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
      </svg>
    ),
  },
  {
    id: "aws-gcp",
    label: "AWS / GCP",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.4-1.5A4 4 0 0 0 5 16.5" />
        <path d="M7 19h10.5" />
      </svg>
    ),
  },
  {
    id: "graphql",
    label: "GraphQL",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: "nodejs",
    label: "Node.js",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="m8 9-3 3 3 3M16 9l3 3-3 3" />
      </svg>
    ),
  },
];

export default function TechStack() {
  return (
    <section className={styles.section} aria-labelledby="tech-stack-heading">
      <div className="container">
        <div className={styles.heading}>
          <h2 id="tech-stack-heading" className={styles.title}>
            Technical Stack
          </h2>
          <span className={styles.underline} aria-hidden="true" />
        </div>

        <ul className={styles.grid}>
          {TECH_STACK.map(({ id, label, icon }) => (
            <li key={id} className={styles.card}>
              <span className={styles.icon}>{icon}</span>
              <span className={styles.label}>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
