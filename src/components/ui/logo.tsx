import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
};

export function Logo({ tone = "dark", className, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name}, home`}
      className={cn("group flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "grid size-11 place-items-center rounded-xl ring-1 transition-transform duration-500 ease-premium group-hover:-rotate-6",
          tone === "dark"
            ? "bg-navy-900 text-gold-400 ring-navy-900"
            : "bg-white/10 text-gold-300 ring-white/20",
        )}
      >
        <GraduationCap className="size-6" strokeWidth={1.75} aria-hidden />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-semibold tracking-tight",
            tone === "dark" ? "text-navy-900" : "text-white",
          )}
        >
          {siteConfig.shortName}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.625rem] font-semibold tracking-[0.22em] uppercase",
            tone === "dark" ? "text-gold-600" : "text-gold-300",
          )}
        >
          International College
        </span>
      </span>
    </Link>
  );
}
