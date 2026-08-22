"use client";

import { CheckCircle2 } from "lucide-react";

import { PhotoFrame } from "@/components/photo-frame";
import { Reveal } from "@/components/reveal";
import { BookNowButton } from "@/components/book-now-button";
import { photos, siteConfig } from "@/lib/site-config";

const CREDENTIALS = [
  "Doctor of Chiropractic, Parker University",
  "MS in Neuroscience, Parker University",
  "BS in Kinesiology, University of Utah",
  "Certified in Applied Kinesiology, dry needling, cupping and dynamic taping",
  "Founder of Wasatch Wellness Chiropractic",
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-line/60 bg-forest-900 py-24 sm:py-32"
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
                Alongside his Doctorate in Chiropractic he holds a Master&rsquo;s
                in Neuroscience and certification in Applied Kinesiology, which
                shapes how he assesses athletes: test the system, find the weak
                link, then treat it. Care plans are designed to taper, starting
                more frequent and stepping down as you improve.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.2}>
            <ul className="flex flex-col gap-3">
              {CREDENTIALS.map((credential) => (
                <li key={credential} className="flex items-start gap-3 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span>{credential}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal direction="left" delay={0.26}>
            <BookNowButton label="Book a visit" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
