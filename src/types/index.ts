export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "youtube" | "x";

export type SocialLink = {
  platform: SocialPlatform;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: NavItem[];
};
