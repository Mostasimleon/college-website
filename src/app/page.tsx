import { ArrowRight, BookOpen } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

/**
 * Temporary placeholder. Homepage sections are built in Phase 2; this page only
 * shows that the layout, design tokens and shared components work together.
 */
export default function Home() {
  return (
    <section className="flex flex-1 items-center bg-surface-alt py-24 sm:py-32">
      <Container size="narrow" className="text-center">
        <Reveal>
          <p className="eyebrow justify-center">{siteConfig.tagline}</p>
          <h1 className="mt-6 text-display">{siteConfig.name}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            The foundation is ready. The homepage sections will appear here in the
            next phase.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button href={siteConfig.cta.href} variant="gold" size="lg" rightIcon={<ArrowRight className="size-4" />}>
            {siteConfig.cta.label}
          </Button>
          <Button href="/academics" variant="outline" size="lg" leftIcon={<BookOpen className="size-4" />}>
            Explore Programmes
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
