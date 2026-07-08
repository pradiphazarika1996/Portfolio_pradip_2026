import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      {/* Ambient top-left glow — decorative only */}
      <div className={styles.glow} aria-hidden="true" />

      <div className={`${styles.content} container`}>
        <span className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          Available for new opportunities
        </span>

        <h1 className={styles.headline}>
          Pradip Hazarika <br />
          <span className={styles.gradientText}>Full Stack Developer</span>
        </h1>

        <p className={styles.subtext}>
          Full Stack Engineer with 4+ years of expertise in architecting
          high-performance web applications. Specialized in TypeScript, React,
          and Distributed Systems.
        </p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.primaryBtn}>
            View My Work
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.arrowIcon}
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          <a href="/assets/resume.pdf" download className={styles.secondaryBtn}>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
