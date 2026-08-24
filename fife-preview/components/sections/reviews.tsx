"use client";

import { Quote } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

/**
 * Real reviews published on the practice's website, quoted verbatim.
 * They arrived without attribution, so each is credited only as a patient
 * review — do not add names, roles or star ratings that were not supplied.
 */
const REVIEWS: string[] = [
  "Dr. Fife is the best of the best. This man released my TMJ and my neck pain for the first time in decades. He seems to have the touch with backs and all of the other joints.",
  "I have had shoulder problems for years. Dr. Fife is the first doctor that is actually taking the time each appointment to make sure we get to the root of the problem instead of just a temporary solution.",
  "I came in with pregnancy discomfort and was hesitant. Dr. Fife took the time to walk me through everything, and he changed my life. This pregnancy is less scary and far more comfortable.",
  "Walked in and I could not move my neck and was unable to sleep for a week. Walked out feeling great.",
];

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 border-y border-line/60 bg-surface-900 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Patient reviews"
          title="In their own words"
          description="Reviews published on the practice's website."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {REVIEWS.map((quote, index) => (
            <Reveal key={quote} delay={(index % 2) * 0.1} className="h-full">
              <ReviewCard quote={quote} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ quote }: { quote: string }) {
  return (
    <figure className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl border border-line bg-surface-800 p-8 transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:bg-surface-700">
      <Quote
        aria-hidden
        className="absolute -top-2 right-4 size-20 text-surface-600/50 transition-colors duration-300 group-hover:text-accent/15"
      />

      <blockquote className="relative flex-1 text-base leading-relaxed text-ink">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <figcaption className="relative flex items-center gap-3 border-t border-line pt-5">
        <span aria-hidden className="h-px w-6 bg-accent" />
        <span className="text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">
          Patient Review
        </span>
      </figcaption>
    </figure>
  );
}
