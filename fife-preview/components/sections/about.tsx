"use client";

import { CheckCircle2 } from "lucide-react";

import { PhotoFrame } from "@/components/photo-frame";
import { Reveal } from "@/components/reveal";
import { BookNowButton } from "@/components/book-now-button";
import { photos, siteConfig } from "@/lib/site-config";

/** Completed and awarded. Safe to display without qualification. */
const EARNED = [
  "Doctorate of Chiropractic",
  "Master's in Neuroscience",
  "Bachelor's in Kinesiology",
  "Bachelor's in Anatomy",
  "Certified in dry needling, cupping, dynamic taping and Applied Kinesiology",
];

/**
 * NOT YET AWARDED. These must never appear alongside the earned credentials or
 * without the "in progress" framing — listing them as held would misrepresent
 * his qualifications.
 */
const IN_PROGRESS = [
  { abbr: "DACBSP", name: "Diplomate, American Chiropractic Board of Sports Physicians" },
  { abbr: "CCSP", name: "Certified Chiropractic Sports Physician" },
  { abbr: "CPSS", name: "Certified Physical Preparation Specialist" },
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-line/60 bg-surface-900 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal direction="right">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl"
            />
            <PhotoFrame
              alt={`Portrait of ${siteConfig.doctor}`}
              aspect="4/5"
              src={photos.portrait}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="relative"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              Meet your doctor
            </span>
          </Reveal>

          <Reveal direction="left" delay={0.08}>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {siteConfig.doctor}
            </h2>
          </Reveal>

          <Reveal direction="left" delay={0.14}>
            <div className="space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                {siteConfig.doctorShort} founded Wasatch Wellness Chiropractic
                to build the kind of patient-centered clinic he had only seen
                pieces of elsewhere. The practice works through the nervous
                system to find the root cause of each case rather than chasing
                symptoms, and there is no cookie-cutter plan, because no two
                patients present the same way.
              </p>
              <p>
                His background is built for sports medicine: a Doctorate of
                Chiropractic on top of a Master&rsquo;s in Neuroscience and
                degrees in Kinesiology and Anatomy. That shapes how he works
                with athletes — test the system, find the weak link, treat it,
                then train it until it holds. He is currently pursuing his
                diplomate in sports medicine.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.2}>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">
                  Education &amp; certifications
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {EARNED.map((credential) => (
                    <li
                      key={credential}
                      className="flex items-start gap-3 text-sm text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-micro/40 bg-surface-800/70 p-5">
                <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-ink uppercase">
                  <span aria-hidden className="size-2 rounded-full bg-micro" />
                  In progress — not yet awarded
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {IN_PROGRESS.map((item) => (
                    <li key={item.abbr} className="text-sm text-ink-muted">
                      <span className="font-semibold text-ink">{item.abbr}</span>
                      {" — "}
                      {item.name}
                      <span className="text-ink-muted"> (candidate)</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.26}>
            <BookNowButton label="Book a visit" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
