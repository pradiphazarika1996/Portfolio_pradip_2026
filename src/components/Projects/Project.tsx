"use client";

import { Typography, Row, Col } from "antd";
import { ExportOutlined } from "@ant-design/icons";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "./ProjectsType";

const { Title } = Typography;

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "var(--scale-xl) 0" }}>
      <div className="container">
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: "var(--scale-lg)",
          }}
        >
          <Title
            level={2}
            style={{
              fontFamily: "var(--font-geist)",
              color: "var(--on-surface)",
              margin: 0,
            }}
          >
            Selected Projects
          </Title>

          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "var(--primary)",
              fontFamily: "var(--font-mono)",
              fontSize: "var(--font-size-label-sm)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              flexShrink: 0,
            }}
          >
            View Archive
            <ExportOutlined />
          </a>
        </div>

        <Row gutter={[32, 32]}>
          {PROJECTS.map((project) => (
            <Col key={project.id} xs={24} md={12}>
              <ProjectCard project={project} />
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}
