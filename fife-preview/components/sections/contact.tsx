"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { BookNowButton } from "@/components/book-now-button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site-config";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line/60 bg-base-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Visit the clinic"
          title="Easy to find, easy to get into"
          description="Same-week appointments for new patients and same-day slots for acute injuries."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal direction="right">
            <div className="flex flex-col gap-6 rounded-2xl border border-line bg-surface-800 p-8">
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
                <span className="mt-1 block text-ink-muted">
                  {siteConfig.address.landmark}
                </span>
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
                <ul className="flex flex-col gap-2 sm:gap-1.5">
                  {siteConfig.hours.map((entry) => (
                    <li
                      key={entry.days}
                      className="flex flex-col sm:flex-row sm:justify-between sm:gap-6"
                    >
                      <span className="whitespace-nowrap">{entry.days}</span>
                      <span className="text-ink-muted sm:text-right">
                        {entry.blocks.map((block) => (
                          <span key={block} className="block whitespace-nowrap">
                            {block}
                          </span>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </ContactRow>

              <BookNowButton size="lg" className="mt-2 w-full" />
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <MapEmbed />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MapEmbed() {
  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-line bg-surface-800">
      <iframe
        title={`Map to ${siteConfig.practice}`}
        src={siteConfig.address.mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 size-full border-0"
      />
    </div>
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
