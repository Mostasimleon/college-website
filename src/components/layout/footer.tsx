import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { footerColumns, siteConfig, socialLinks } from "@/config/site";
import { socialIcons, socialLabels } from "@/components/icons/social-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

/** Year is read inside a cached function so the footer can be prerendered. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="relative mt-auto overflow-hidden bg-navy-950 text-navy-200">
      {/* Decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 size-[32rem] rounded-full bg-navy-700/30 blur-3xl"
      />
      <div className="gold-rule" aria-hidden />

      <Container className="relative">
        {/* CTA strip */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-12 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Admissions Open</p>
            <p className="mt-3 font-display text-2xl text-white sm:text-3xl">
              Begin your journey with {siteConfig.shortName}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={siteConfig.cta.href} variant="gold" rightIcon={<ArrowRight className="size-4" />}>
              {siteConfig.cta.label}
            </Button>
            <Button href="/contact" variant="outline-light">
              Contact Us
            </Button>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-3">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-300">
              {siteConfig.description}
            </p>
            <ul className="mt-6 flex gap-2">
              {socialLinks.map(({ platform, href }) => {
                const Icon = socialIcons[platform];
                return (
                  <li key={platform}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[platform]}
                      className="grid size-10 place-items-center rounded-full border border-white/10 text-navy-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-300"
                    >
                      <Icon className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="lg:col-span-2">
              <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-white uppercase">
                {column.title}
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-gold-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-white uppercase">
              Get in Touch
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
                <span>{contact.address}</span>
              </li>
              <li>
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="flex gap-3 transition-colors hover:text-gold-300">
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex gap-3 break-words transition-colors hover:text-gold-300">
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold-300">Privacy</Link>
            <Link href="/terms" className="hover:text-gold-300">Terms</Link>
            <Link href="/accessibility" className="hover:text-gold-300">Accessibility</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
