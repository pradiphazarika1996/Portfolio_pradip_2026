"use client";

import {
  DownloadOutlined,
  GithubOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import { Button, Space, Tag, Typography } from "antd";
import Image from "next/image";
import styles from "./About.module.scss";
import { ABOUT_STATS, CORE_STRENGTHS } from "./AboutData";
const { Title, Paragraph, Text } = Typography;

export default function About() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <div className={`container ${styles.grid}`}>
        {/* ---------- Left: profile image ---------- */}
        <div className={styles.imageCol}>
          <div className={styles.imageFrame}>
            {/*
              High-quality placeholder — swap `src` for your real headshot
              (e.g. "/profile.jpg") whenever it's ready. The frame's size,
              border, and glow stay exactly the same either way.
            */}
            <Image
              src="/assets/profile.jpeg"
              alt="Pradip Hazarika"
              fill
              sizes="(max-width: 900px) 80vw, 450px"
              className={styles.profileImage}
              priority
            />
          </div>

          <Space size={12} className={styles.socialRow}>
            <a
              href="https://github.com/pradiphazarika1996"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={styles.socialLink}
            >
              <GithubOutlined />
            </a>
          </Space>
        </div>

        {/* ---------- Right: content ---------- */}
        <div>
          <Text className={styles.eyebrow}>About Me</Text>
          <Title id="about-heading" level={2} className={styles.title}>
            Full Stack Developer turning complex problems into clean, scalable
            code.
          </Title>

          <Paragraph className={styles.bio}>
            I&apos;m Pradip, a Full Stack Developer with 4+ years of experience
            building production-grade web applications with the MERN stack,
            Next.js, and TypeScript. I specialize in mission-critical,
            role-based systems — project management platforms, scholarship
            portals, and compliance tools — that hold up under real-world scale
            for thousands of users.
          </Paragraph>

          <Paragraph className={styles.bio}>
            My focus is scalable RESTful APIs, secure multi-layer authentication
            with JWT and role-based access control, and interfaces that are as
            fast as they are pixel-perfect. I care about clean, maintainable
            code as much as shipping on time — and I&apos;m always expanding
            into new territory, currently NestJS, TypeORM, and modern full-stack
            architecture.
          </Paragraph>

          <Paragraph className={styles.bio}>
            Whether it&apos;s aligning on an API contract with a backend team or
            chasing down a tricky state bug, I bring the same approach:
            understand the problem fully, build the simplest solution that
            scales, and keep learning. If you need someone who can take a
            project from architecture to production, let&apos;s talk.
          </Paragraph>

          <div className={styles.stats}>
            {ABOUT_STATS.map((stat) => (
              <div key={stat.id} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.strengths}>
            {CORE_STRENGTHS.map((strength) => (
              <Tag key={strength.id} className={styles.strengthTag}>
                {strength.label}
              </Tag>
            ))}
          </div>

          <Space size={12} wrap className={styles.actions}>
            <Button
              type="primary"
              size="large"
              href="/assets/resume.pdf"
              download
              icon={<DownloadOutlined />}
              className={styles.primaryBtn}
            >
              Download Resume
            </Button>
            <Button
              size="large"
              href="#contact"
              icon={<MessageOutlined />}
              className={styles.secondaryBtn}
            >
              Let&apos;s Talk
            </Button>
          </Space>
        </div>
      </div>
    </section>
  );
}
