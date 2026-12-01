export type Theme = "light" | "dark";

export interface NavItem {
  label: string;
  glyph?: string;
  target: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
