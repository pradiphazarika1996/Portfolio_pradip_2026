"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Header.module.scss";
import MobileMenu from "./MobileMenu";
import { NAV_LINKS } from "./navlink";
import ThemeToggle from "./ThemeToggle";

/** Offset for the IntersectionObserver so a section counts as "active" right
 *  as it clears the sticky header, not only once centered in the viewport. */
const SCROLLSPY_OFFSET = 88;

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(NAV_LINKS[0].id);

  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  // Sticky header gets a shadow once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy — highlights the nav item for whichever section is in view.
  // Assumes each NAV_LINKS.id matches a section id, e.g. <section id="home">.
  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (mostVisible?.target.id) setActiveId(mostVisible.target.id);
      },
      {
        rootMargin: `-${SCROLLSPY_OFFSET}px 0px -55% 0px`,
        threshold: [0.1, 0.5, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    menuToggleRef.current?.focus();
  }, []);

  // Lock background scroll while the menu is open, close on Escape,
  // and move focus to the first link for keyboard users.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (!isMenuOpen) return;

    firstMobileLinkRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, closeMenu]);

  // Close the mobile menu automatically if the viewport grows back to
  // desktop size while it's open (e.g. rotating a tablet).
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mql.matches) setIsMenuOpen(false);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.headerElevated : ""}`}
    >
      <div className={`${styles.inner} container`}>
        <Link href="/" className={styles.logo} aria-label="Go to homepage">
          <span className={styles.logoIcon} aria-hidden="true">
            PH
          </span>
          <span className={styles.logoText}>
            <span className={styles.logoStrong}>Pradip Hazarika</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`${styles.navLink} label-mono ${
                    activeId === id ? styles.navLinkActive : ""
                  }`}
                  aria-current={activeId === id ? "true" : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />

          <a href="#contact" className={`${styles.cta} ${styles.ctaDesktop}`}>
            Hire Me
          </a>

          <button
            type="button"
            ref={menuToggleRef}
            className={styles.menuToggle}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span
              className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerOpen : ""}`}
            >
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        activeId={activeId}
        onLinkClick={closeMenu}
        firstLinkRef={firstMobileLinkRef}
      />
    </header>
  );
}
