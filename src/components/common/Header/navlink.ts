export interface NavItem {
  /** Must match the `id` of the corresponding <section> for scrollspy + anchor scrolling. */
  id: string;
  label: string;
}

export const NAV_LINKS: NavItem[] = [
  // { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
