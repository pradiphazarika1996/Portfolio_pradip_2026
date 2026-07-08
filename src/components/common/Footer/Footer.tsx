"use client";

import { Space, Typography } from "antd";
import styles from "./Footer.module.scss";

const { Text } = Typography;

const FOOTER_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/pradiphazarika1996",
    target: "_blank",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pradip-hazarika-19a982294/",
    target: "_blank",
  },
  { label: "Resume", href: "/assets/resume.pdf", target: "_blank" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--surface-container-low)",
        borderTop: "1px solid var(--outline-variant)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--scale-md)",
          paddingBlock: "var(--scale-lg)",
        }}
      >
        <div>
          <Text
            style={{
              display: "block",
              fontFamily: "var(--font-mono)",
              fontSize: "var(--font-size-label-sm)",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "var(--on-surface-variant)",
            }}
          >
            © {year} Pradip Hazarika. Made with ❤️ In India. All rights
            reserved.
          </Text>
        </div>

        <Space size={20} wrap>
          {FOOTER_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={styles.link}>
              {label}
            </a>
          ))}
        </Space>
      </div>
    </footer>
  );
}
