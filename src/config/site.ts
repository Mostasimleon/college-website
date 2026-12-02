import type { FooterColumn, NavItem, SocialLink } from "@/types";

/**
 * Single source of truth for college identity, navigation and contact details.
 * Placeholder values: replace with the college's real details.
 */
export const siteConfig = {
  name: "Northbridge International College",
  shortName: "Northbridge",
  tagline: "Excellence in Education, Global in Vision",
  description:
    "Northbridge International College offers internationally recognised programmes, world-class faculty and a vibrant campus community preparing students for global careers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_US",
  keywords: [
    "international college",
    "higher education",
    "undergraduate programmes",
    "postgraduate programmes",
    "admissions",
    "scholarships",
    "campus life",
  ],
  contact: {
    email: "info@northbridge.edu",
    phone: "+1 (555) 010-2030",
    address: "100 College Avenue, Northbridge City",
  },
  cta: { label: "Apply Now", href: "/admissions" },
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Undergraduate", href: "/academics/undergraduate", description: "Bachelor's degree programmes" },
      { label: "Postgraduate", href: "/academics/postgraduate", description: "Master's and research degrees" },
      { label: "Faculties", href: "/academics/faculties", description: "Schools and departments" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Campus Life", href: "/campus-life" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Academics", href: "/academics" },
      { label: "Campus Life", href: "/campus-life" },
      { label: "News & Events", href: "/news" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "How to Apply", href: "/admissions" },
      { label: "Scholarships", href: "/admissions/scholarships" },
      { label: "International Students", href: "/admissions/international" },
      { label: "Tuition & Fees", href: "/admissions/fees" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Library", href: "/library" },
      { label: "Careers", href: "/careers" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { platform: "facebook", href: "https://facebook.com" },
  { platform: "instagram", href: "https://instagram.com" },
  { platform: "linkedin", href: "https://linkedin.com" },
  { platform: "youtube", href: "https://youtube.com" },
  { platform: "x", href: "https://x.com" },
];
