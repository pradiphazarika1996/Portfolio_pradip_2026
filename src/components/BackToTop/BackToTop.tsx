"use client";

import { useCallback, useEffect, useState } from "react";
import { FloatButton } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import styles from "./BackToTop.module.scss";

const VISIBILITY_THRESHOLD = 350;

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > VISIBILITY_THRESHOLD);
    onScroll(); // correct on mount if the page loads already scrolled (e.g. hash link)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, []);

  return (
    <FloatButton
      icon={<ArrowUpOutlined />}
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`${styles.button} ${isVisible ? styles.visible : styles.hidden}`}
      style={{
        width: 48,
        height: 48,
        insetInlineEnd: 24,
        bottom: 24,
        background: "var(--primary)",
        color: "var(--on-primary)",
        boxShadow: "var(--shadow-ambient-md)",
      }}
    />
  );
}
