"use client";

import { Quote, Star } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type Review = {
  quote: string;
  name: string;
  detail: string;
};

/**
 * PLACEHOLDER TESTIMONIALS — NOT REAL PATIENTS.
 *
 * These were written as design filler. Publishing invented testimonials for a
 * real practice misrepresents patient experience, so replace every entry with
 * genuine, attributable reviews (or delete the section) before this goes live.
 */
const REVIEWS: Review[] = [
  {
    quote:
      "I came in three weeks out from a marathon with hip pain I was sure would end my race. Dr. Fife found the problem in one visit and I finished with a personal best.",
    name: "Marcus T.",
    detail: "Marathon runner",
  },
  {
    quote:
      "He actually explains what is going on instead of just cracking your back and sending you out the door. My shoulder has not felt this good in years.",
    name: "Alyssa R.",
    detail: "CrossFit athlete",
  },
  {
    quote:
      "My son tweaked his knee mid-season and we got in the same day. He was back at practice the following week with a plan to keep it from happening again.",
    name: "Danielle P.",
    detail: "Soccer parent",
  },
  {
    quote:
      "Best sports chiro in Utah County, hands down. The mobility work he gave me made a bigger difference than months of stretching on my own.",
    name: "Cody W.",
    detail: "Powerlifter",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Patient reviews"
          title="Athletes who got back in the game"
          description="A few words from the runners, lifters and parents who trust the practice with their recovery."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {REVIEWS.map((review, index) => (
            <Reveal
              key={review.name}
              delay={(index % 2) * 0.1}
              className="h-full"
            >
              <ReviewCard review={review} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-navy-900 p-8 transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:bg-navy-850">
      <Quote
        aria-hidden
        className="absolute -top-2 right-4 size-20 text-white/5 transition-colors duration-300 group-hover:text-accent/10"
      />

      <div className="relative flex gap-0.5 text-accent">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="size-4 fill-current" />
        ))}
      </div>

      <blockquote className="relative flex-1 text-base leading-relaxed text-ink">
        &ldquo;{review.quote}&rdquo;
      </blockquote>

      <figcaption className="relative flex items-center gap-3 border-t border-white/10 pt-5">
        <span className="flex size-10 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-sm font-semibold text-accent">
          {review.name.charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">{review.name}</span>
          <span className="block text-xs text-ink-muted">{review.detail}</span>
        </span>
      </figcaption>
    </figure>
  );
}
