"use client";

import { Phone } from "lucide-react";

import { BookNowButton } from "@/components/book-now-button";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site-config";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface-700">
      <div
        aria-hidden
        className="accent-glow-top pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]"
      />

      <Reveal amount={0.15}>
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-7 px-6 py-20 text-center sm:py-24">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Ready to get moving again?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Book online in a couple of taps, or call the clinic and talk it
            through first.
          </p>

          <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <BookNowButton size="lg" className="w-full sm:w-auto" />
            <a
              href={siteConfig.phoneHref}
              /* The band is the lightest surface on the page, so the hairline
                 needs an accent tint to stay legible against it. */
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent/30 px-8 py-4 text-base font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-surface-600/60 sm:w-auto"
            >
              <Phone className="size-4" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
