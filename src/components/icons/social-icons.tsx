import type { SVGProps } from "react";
import type { SocialPlatform } from "@/types";

/*
 * Lucide 1.x no longer ships brand logos, so these simple social glyphs are
 * drawn inline. They follow Lucide's 24×24 grid and inherit `currentColor`.
 */

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  width: 24,
  height: 24,
  "aria-hidden": true,
} as const;

function Facebook(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.6 1.6-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4v3.2h2.8v8z" />
    </svg>
  );
}

function Instagram(props: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function Linkedin(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <circle cx="5.25" cy="5.25" r="1.9" />
      <rect x="3.6" y="8.75" width="3.3" height="11.5" rx="0.4" />
      <path d="M9.6 8.75h3.15v1.6c.5-.9 1.7-1.85 3.5-1.85 3.3 0 4.15 2.1 4.15 5v6.75h-3.3v-6c0-1.45-.35-2.7-1.85-2.7-1.6 0-2.3 1.15-2.3 2.75v5.95H9.6z" />
    </svg>
  );
}

function Youtube(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8M10 15V9l5.2 3z"
      />
    </svg>
  );
}

function X(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M17.6 3.5h3l-6.6 7.5 7.7 10.2h-6l-4.7-6.2-5.4 6.2h-3l7-8L2.2 3.5h6.2l4.3 5.7zm-1 15.9h1.7L7.5 5.2H5.7z" />
    </svg>
  );
}

export const socialIcons: Record<SocialPlatform, (props: IconProps) => React.JSX.Element> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
  x: X,
};

export const socialLabels: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  x: "X (Twitter)",
};
