import styles from "./Stats.module.scss";

interface Stat {
  id: string;
  value: string;
  label: string;
}

const STATS: Stat[] = [
  { id: "years", value: "4+", label: "Years Exp." },
  { id: "projects", value: "10+", label: "Projects Shipped" },
  { id: "uptime", value: "99.9%", label: "System Uptime" },
  { id: "commits", value: "12k", label: "Commits" },
];

export default function Stats() {
  return (
    <section className={styles.section} aria-label="Key stats">
      <div className="container">
        <dl className={styles.card}>
          {STATS.map(({ id, value, label }) => (
            <div key={id} className={styles.item}>
              <dt className={styles.value}>{value}</dt>
              <dd className={styles.label}>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
