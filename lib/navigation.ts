/**
 * Main navigation for every page.
 * Network Pentesting is included because the site spec lists six tabs.
 * The current Home screenshot only shows the other five.
 */
export const navItems = [
  { label: "Home", href: "/" },
  { label: "Web App Pentesting", href: "/web-app-pentesting" },
  { label: "API Pentesting", href: "/api-pentesting" },
  { label: "Network Pentesting", href: "/network-pentesting" },
  { label: "About Us", href: "/about-us" },
  { label: "Why Choose Haxzen", href: "/why-choose-haxzen" },
] as const;

export type NavItem = (typeof navItems)[number];
