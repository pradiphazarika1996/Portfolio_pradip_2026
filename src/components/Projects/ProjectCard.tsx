"use client";

import {
  CodeOutlined,
  ExportOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { Card, Space, Tag } from "antd";
import { LinkIcon } from "lucide-react";
import Image from "next/image";
import { Project } from "./ProjectsType";
// Maps each link's icon key to its antd icon — swap/add here if you need more.
const ICONS = {
  external: ExportOutlined,
  code: CodeOutlined,
  document: FileTextOutlined,
};

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, image, tags, links } = project;

  return (
    <Card
      style={{
        background: "transparent",
        border: "1px solid var(--glass-border)",
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
      }}
      bodyStyle={{ padding: "16px 16px 24px" }}
      cover={
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 7.6",
            background: "var(--surface-container-low)",
          }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            style={{ objectFit: "contain" }}
          />
        </div>
      }
    >
      <Space size={[8, 8]} wrap style={{ marginBottom: 12 }}>
        {tags.map((tag) => (
          <Tag
            key={tag}
            style={{
              background: "transparent",
              borderColor: "var(--outline-variant)",
              borderRadius: 999,
              color: "var(--primary)",
              fontFamily: "var(--font-mono)",
              fontSize: "var(--font-size-label-sm)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {tag}
          </Tag>
        ))}
      </Space>

      <h3
        style={{
          fontFamily: "var(--font-geist)",
          fontWeight: 700,
          fontSize: "var(--font-size-xl)",
          color: "var(--on-surface)",
          margin: "0 0 8px",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "var(--on-surface-variant)",
          fontSize: "var(--font-size-sm)",
          lineHeight: 1.5,
          margin: "0 0 16px",
        }}
      >
        {description}
      </p>

      <Space size={16} wrap>
        {/* BEFORE (find this inside your links.map(...)): */}
        {/*
{links.map(({ label, href, icon }) => (
  <a key={label} href={href} style={{ ... }}>
    {label}
    <LinkIcon icon={icon} />
  </a>
))}
*/}

        {/* AFTER — replace with this: */}
        {links.map(({ label, href, icon, target }) => {
          const resolvedTarget = target ?? "_blank";

          return (
            <a
              key={label}
              href={href}
              target={resolvedTarget}
              // required whenever target="_blank" — without it the linked page
              // can access window.opener and redirect your tab (a known
              // vulnerability, "reverse tabnabbing"), and it's a no-op harmless
              // attribute in every other case, so it's safe to always include
              // alongside a non-"_self" target.
              rel={
                resolvedTarget !== "_self" ? "noopener noreferrer" : undefined
              }
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "var(--primary)",
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-size-label-sm)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {label}
              <LinkIcon />
            </a>
          );
        })}
      </Space>
    </Card>
  );
}
