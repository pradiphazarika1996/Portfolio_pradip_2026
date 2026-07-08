"use client";

import { Tag } from "antd";
import styles from "./Experience.module.scss";
import { EXPERIENCE } from "./ExperienceType";

export default function Experience() {
  return (
    <section
      id="experience"
      className={styles.section}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className={styles.heading}>
          <h2 id="experience-heading" className={styles.title}>
            Professional Experience
          </h2>
          <span className={styles.underline} aria-hidden="true" />
          <p className={styles.subtitle}>
            A track record of building scalable systems and shipping production
            software.
          </p>
        </div>

        <ol className={styles.timeline}>
          {EXPERIENCE.map((item) => (
            <li key={item.id} className={styles.item}>
              <span
                className={`${styles.dot} ${item.current ? styles.dotCurrent : ""}`}
                aria-hidden="true"
              />

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>{item.role}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>

                  <div className={styles.meta}>
                    <span className={styles.duration}>
                      {item.duration}
                      {item.current && (
                        <span className={styles.currentTag}>Current</span>
                      )}
                    </span>
                    {item.location && (
                      <span className={styles.location}>{item.location}</span>
                    )}
                  </div>
                </div>

                <ul className={styles.achievements}>
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>

                <div className={styles.techList}>
                  {item.tech.map((tech) => (
                    <Tag key={tech} className={styles.techTag}>
                      {tech}
                    </Tag>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
