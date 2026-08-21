"use client";

import {
  Activity,
  Dumbbell,
  HeartPulse,
  ShieldCheck,
  Syringe,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const SERVICES: Service[] = [
  {
    icon: Zap,
    title: "Sports Chiropractic Adjustments",
    description:
      "Precise, low-force adjustments that restore joint motion so you can train through the season without compensating.",
  },
  {
    icon: Activity,
    title: "Soft-Tissue & Manual Therapy",
    description:
      "Instrument-assisted and hands-on release work that clears scar tissue, tight fascia and stubborn trigger points.",
  },
  {
    icon: Syringe,
    title: "Dry Needling",
    description:
      "Targeted needling to calm overactive muscles and speed up recovery between hard training blocks.",
  },
  {
    icon: HeartPulse,
    title: "Injury Rehab",
    description:
      "Structured return-to-play programs for sprains, strains, tendinopathy and the nagging issues that never fully healed.",
  },
  {
    icon: Dumbbell,
    title: "Strength & Mobility Coaching",
    description:
      "Movement screening plus a short, specific corrective program you can actually fit into your existing training.",
  },
  {
    icon: ShieldCheck,
    title: "Performance & Prevention",
    description:
      "Off-season durability work that finds the weak links before they turn into time on the sidelines.",
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What we treat"
          title="Care built around your sport"
          description="Every visit starts with a full movement assessment, then a treatment plan that gets you back to training with a clear timeline."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.title}
              delay={(index % 3) * 0.08}
              className="h-full"
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-navy-900 p-7 transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:bg-navy-850">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(30,155,255,0.16),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex size-12 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-accent-contrast">
        <Icon className="size-6" />
      </div>

      <h3 className="relative mt-6 text-lg font-semibold text-ink">{service.title}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-ink-muted">
        {service.description}
      </p>
    </article>
  );
}
