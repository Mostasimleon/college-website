import type { Metadata } from "next";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center py-24 sm:py-32">
      <Container size="narrow" className="text-center">
        <p className="font-display text-7xl font-semibold text-gold-500 sm:text-8xl">404</p>
        <h1 className="mt-6 text-3xl sm:text-4xl">This page is still being written.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you are looking for does not exist yet or has moved. Head back home
          or get in touch with our admissions team.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" leftIcon={<ArrowLeft className="size-4" />}>
            Back to Home
          </Button>
          <Button href="/contact" variant="outline" leftIcon={<Mail className="size-4" />}>
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
