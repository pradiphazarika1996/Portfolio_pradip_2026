"use client";

import { RefObject } from "react";
import styles from "./Header.module.scss";
import { NAV_LINKS } from "./navlink";

interface MobileMenuProps {
  isOpen: boolean;
  activeId: string;
  onLinkClick: () => void;
  firstLinkRef: RefObject<HTMLAnchorElement>;
}

export default function MobileMenu({
  isOpen,
  activeId,
  onLinkClick,
  firstLinkRef,
}: MobileMenuProps) {
  return (
    <div
      id="mobile-nav"
      className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ""}`}
      aria-hidden={!isOpen}
    >
      <div className={styles.mobileMenuContent}>
        <nav aria-label="Mobile primary">
          <ul className={styles.mobileNavList}>
            {NAV_LINKS.map(({ id, label }, index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  ref={index === 0 ? firstLinkRef : undefined}
                  className={`${styles.mobileNavLink} label-mono ${
                    activeId === id ? styles.navLinkActive : ""
                  }`}
                  aria-current={activeId === id ? "true" : undefined}
                  onClick={onLinkClick}
                  tabIndex={isOpen ? 0 : -1}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className={`${styles.cta} ${styles.mobileCta}`}
          onClick={onLinkClick}
          tabIndex={isOpen ? 0 : -1}
        >
          Hire Me
        </a>
      </div>
    </div>
  );
}
