export type Section = "home" | "about" | "skills" | "projects" | "contact";

export const sectionOrder: Section[] = [
  "home",
  "about",
  "skills",
  "projects",
  "contact",
];

export const sectionMeta: Record<Section, { label: string }> = {
  home: { label: "Home" },
  about: { label: "About" },
  skills: { label: "Skills" },
  projects: { label: "Work" },
  contact: { label: "Contact" },
};

export function scrollToSection(id: Section) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
