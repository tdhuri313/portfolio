// Site-wide links. Bracketed values are placeholders: fill them in before launch.
export const navItems = [
  { label: "work", href: "/#work" },
  { label: "playground", href: "/playground" },
  { label: "about", href: "/about" },
  { label: "say hi", href: "#say-hi" },
] as const;

export const contactLinks = {
  email: "mailto:tanvidhuri5@gmail.com",
  linkedin: "[linkedin url]",
  github: "[github url]",
  resume: "/[resume].pdf",
} as const;
