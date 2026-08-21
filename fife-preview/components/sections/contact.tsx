"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { BookNowButton } from "@/components/book-now-button";
import { PhotoFrame } from "@/components/photo-frame";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site-config";

/** Swap for a clinic exterior shot, or replace the frame with a map embed. */
const CLINIC_PHOTO: string | undefined = undefined;

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/5 bg-navy-900 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Visit the clinic"
          title="Easy to find, easy to get into"
          description="Same-week appointments for new patients and same-day slots for acute injuries."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal direction="right">
            <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-navy-850 p-8">
              <ContactRow icon={MapPin} label="Address">
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}
                </a>
              </ContactRow>

              <ContactRow icon={Phone} label="Phone">
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-accent"
                >
                  {siteConfig.phone}
                </a>
              </ContactRow>

              <ContactRow icon={Mail} label="Email">
                <a
                  href={siteConfig.emailHref}
                  className="transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </ContactRow>

              <ContactRow icon={Clock} label="Hours">
                <ul className="flex flex-col gap-1.5">
                  {siteConfig.hours.map((entry) => (
                    <li key={entry.days} className="flex justify-between gap-6">
                      <span>{entry.days}</span>
                      <span className="text-ink-muted">{entry.time}</span>
                    </li>
                  ))}
                </ul>
              </ContactRow>

              <BookNowButton size="lg" className="mt-2 w-full" />
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <PhotoFrame
              alt="Clinic location map"
              aspect="3/2"
              src={CLINIC_PHOTO}
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type ContactRowProps = {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
};

function ContactRow({ icon: Icon, label, children }: ContactRowProps) {
  return (
    <div className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
        <Icon className="size-5" />
      </span>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">
          {label}
        </span>
        <div className="text-sm leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}
