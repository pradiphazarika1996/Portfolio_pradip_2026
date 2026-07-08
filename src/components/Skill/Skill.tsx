"use client";

import { Typography } from "antd";
import styles from "./Skill.module.scss";
import SkillCard from "./SkillCard";
import { SKILLS } from "./SkillData";

const { Title, Paragraph } = Typography;

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "var(--scale-xl) 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "var(--scale-xl)" }}>
          <Title
            level={2}
            style={{
              fontFamily: "var(--font-geist)",
              color: "var(--on-surface)",
              margin: 0,
            }}
          >
            Skills &amp; Expertise
          </Title>
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: 56,
              height: 2,
              borderRadius: 999,
              background: "var(--outline-variant)",
              margin: "8px 0 12px",
            }}
          />
          <Paragraph
            style={{
              maxWidth: "46ch",
              margin: "0 auto",
              color: "var(--on-surface-variant)",
            }}
          >
            Technologies I use to design, build, and ship production software.
          </Paragraph>
        </div>

        <div className={styles.grid}>
          {SKILLS.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
