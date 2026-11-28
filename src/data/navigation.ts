export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

/**
 * Primary site navigation. Trailing slashes match `trailingSlash: true`.
 */
export const primaryNavigation: NavItem[] = [
  { label: "Home", href: "/", description: "Overview and featured work" },
  { label: "About", href: "/about/", description: "Career narrative and education" },
  {
    label: "Experience",
    href: "/experience/",
    description: "Employment timeline",
  },
  { label: "Skills", href: "/skills/", description: "Technical expertise" },
  {
    label: "Projects",
    href: "/projects/",
    description: "Enterprise and AI projects",
  },
  {
    label: "Architecture",
    href: "/architecture/",
    description: "Architecture diagrams",
  },
  {
    label: "AI Innovation",
    href: "/ai-innovation/",
    description: "AI application journey",
  },
  { label: "GitHub", href: "/github/", description: "Public repositories" },
  { label: "Contact", href: "/contact/", description: "Get in touch" },
];

export const footerNavigation: NavItem[] = [
  { label: "About", href: "/about/" },
  { label: "Projects", href: "/projects/" },
  { label: "Architecture", href: "/architecture/" },
  { label: "Contact", href: "/contact/" },
];
