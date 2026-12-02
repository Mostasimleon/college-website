"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FocusEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { mainNav, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

const ease = [0.22, 1, 0.36, 1] as const;

function useIsActive() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/* -------------------------------------------------------------------------- */
/*  Top utility bar                                                           */
/* -------------------------------------------------------------------------- */

function TopBar() {
  const { contact } = siteConfig;
  return (
    <div className="hidden bg-navy-950 text-xs text-navy-200 md:block">
      <Container className="flex h-10 items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 transition-colors hover:text-gold-300">
            <Mail className="size-3.5 text-gold-400" aria-hidden />
            {contact.email}
          </a>
          <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 transition-colors hover:text-gold-300">
            <Phone className="size-3.5 text-gold-400" aria-hidden />
            {contact.phone}
          </a>
          <span className="hidden items-center gap-2 lg:flex">
            <MapPin className="size-3.5 text-gold-400" aria-hidden />
            {contact.address}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <Link href="/admissions/international" className="transition-colors hover:text-gold-300">
            International Students
          </Link>
          <span className="h-3 w-px bg-white/20" aria-hidden />
          <Link href="/careers" className="transition-colors hover:text-gold-300">
            Careers
          </Link>
        </div>
      </Container>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Desktop navigation                                                        */
/* -------------------------------------------------------------------------- */

function DesktopDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={handleBlur}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "relative flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors",
          active ? "text-navy-900" : "text-navy-700/80 hover:text-navy-900",
        )}
      >
        {item.label}
        <ChevronDown
          className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")}
          aria-hidden
        />
        {active && <ActiveIndicator />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease }}
            className="absolute top-full left-1/2 w-72 -translate-x-1/2 pt-3"
          >
            <ul className="overflow-hidden rounded-card border border-line bg-white p-2 shadow-elevated">
              {item.children?.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={() => setOpen(false)}
                    className="group block rounded-lg px-4 py-3 transition-colors hover:bg-navy-50"
                  >
                    <span className="flex items-center justify-between text-sm font-semibold text-navy-900">
                      {child.label}
                      <ArrowRight className="size-3.5 -translate-x-1 text-gold-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                    </span>
                    {child.description && (
                      <span className="mt-0.5 block text-xs text-muted">{child.description}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActiveIndicator() {
  return (
    <motion.span
      layoutId="nav-active-indicator"
      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

function DesktopNav() {
  const isActive = useIsActive();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
      {mainNav.map((item) =>
        item.children ? (
          <DesktopDropdown key={item.href} item={item} active={isActive(item.href)} />
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={cn(
              "relative px-3 py-2 text-sm font-medium transition-colors",
              isActive(item.href) ? "text-navy-900" : "text-navy-700/80 hover:text-navy-900",
            )}
          >
            {item.label}
            {isActive(item.href) && <ActiveIndicator />}
          </Link>
        ),
      )}
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Mobile navigation                                                         */
/* -------------------------------------------------------------------------- */

function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const isActive = useIsActive();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35, ease }}
      className="overflow-hidden border-t border-line bg-white lg:hidden"
    >
      <Container className="max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto py-4">
        <nav aria-label="Mobile">
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } } }}
            className="divide-y divide-line"
          >
            {mainNav.map((item) => (
              <motion.li
                key={item.href}
                variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.3, ease }}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={expanded === item.href}
                      onClick={() => setExpanded((value) => (value === item.href ? null : item.href))}
                      className={cn(
                        "flex w-full items-center justify-between py-3.5 text-base font-medium",
                        isActive(item.href) ? "text-gold-600" : "text-navy-900",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn("size-4 transition-transform duration-300", expanded === item.href && "rotate-180")}
                        aria-hidden
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded === item.href && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease }}
                          className="overflow-hidden"
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onNavigate}
                                className="block border-l-2 border-gold-300 py-2.5 pl-4 text-sm text-muted hover:text-navy-900"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                          <li className="h-3" aria-hidden />
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "block py-3.5 text-base font-medium",
                      isActive(item.href) ? "text-gold-600" : "text-navy-900",
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </nav>

        <div className="mt-4 flex flex-col gap-3 border-t border-line pt-5">
          <Button href={siteConfig.cta.href} variant="gold" fullWidth onClick={onNavigate} rightIcon={<ArrowRight className="size-4" />}>
            {siteConfig.cta.label}
          </Button>
          <Button href={`mailto:${siteConfig.contact.email}`} variant="outline" fullWidth leftIcon={<Mail className="size-4" />}>
            {siteConfig.contact.email}
          </Button>
        </div>
      </Container>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Navbar                                                                    */
/* -------------------------------------------------------------------------- */

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <>
      <TopBar />
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-500 ease-premium",
          scrolled || mobileOpen
            ? "bg-white/90 shadow-card backdrop-blur-xl"
            : "bg-white",
        )}
      >
        <Container
          className={cn(
            "flex items-center justify-between gap-6 transition-[height] duration-500 ease-premium",
            scrolled ? "h-16" : "h-header",
          )}
        >
          <Logo onClick={close} />
          <DesktopNav />
          <div className="flex items-center gap-2">
            <Button
              href={siteConfig.cta.href}
              variant="gold"
              size="sm"
              className="hidden sm:inline-flex"
              rightIcon={<ArrowRight className="size-3.5" />}
            >
              {siteConfig.cta.label}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((value) => !value)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                </motion.span>
              </AnimatePresence>
            </Button>
          </div>
        </Container>

        <AnimatePresence>{mobileOpen && <MobileNav onNavigate={close} />}</AnimatePresence>
        <div className="gold-rule opacity-60" aria-hidden />
      </header>
    </>
  );
}
