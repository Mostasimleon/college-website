import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-navy-900 text-white shadow-card hover:bg-navy-800 hover:shadow-elevated",
  gold: "bg-gold-500 text-navy-950 shadow-card hover:bg-gold-400 hover:shadow-elevated",
  outline:
    "border border-navy-900/15 bg-transparent text-navy-900 hover:border-navy-900 hover:bg-navy-50",
  ghost: "bg-transparent text-navy-900 hover:bg-navy-50",
  light: "bg-white text-navy-900 shadow-card hover:bg-gold-50",
  "outline-light":
    "border border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10",
} as const;

const sizes = {
  sm: "h-9 gap-1.5 px-4 text-sm",
  md: "h-11 gap-2 px-6 text-sm",
  lg: "h-13 gap-2.5 px-8 text-base",
  icon: "size-11",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
};

type ButtonAsButton = BaseProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: Pick<BaseProps, "variant" | "size" | "fullWidth"> & { className?: string } = {}) {
  return cn(
    "group/button inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-wide whitespace-nowrap",
    "transition-all duration-300 ease-premium active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}

/**
 * Renders a Next.js <Link> when `href` is given, otherwise a <button>.
 * External links (http, mailto, tel) open safely in place or a new tab.
 */
export function Button(props: ButtonProps) {
  const {
    variant,
    size,
    leftIcon,
    rightIcon,
    loading = false,
    fullWidth,
    className,
    children,
    ...rest
  } = props;

  const classes = buttonClasses({ variant, size, fullWidth, className });
  const content = (
    <>
      {loading ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden />
      ) : (
        leftIcon
      )}
      {children}
      {rightIcon && (
        <span className="transition-transform duration-300 ease-premium group-hover/button:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...linkProps } = rest as ButtonAsLink;
    const isExternal = /^https?:\/\//.test(href);
    return (
      <Link
        href={href}
        className={classes}
        aria-disabled={loading || undefined}
        {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
        {...linkProps}
      >
        {content}
      </Link>
    );
  }

  const { type = "button", disabled, ...buttonProps } = rest as ButtonAsButton;
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
