"use client";

import {
  Apple,
  Brain,
  Dumbbell,
  Hand,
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
    title: "Chiropractic Adjustments",
    description:
      "Precise adjustments that restore joint motion and take pressure off the nervous system so the body can settle back into alignment.",
  },
  {
    icon: Brain,
    title: "Applied Kinesiology",
    description:
      "Muscle testing and neurological analysis to trace a complaint back to its source instead of treating whatever hurts loudest.",
  },
  {
    icon: Dumbbell,
    title: "Sports Injury Prevention & Rehab",
    description:
      "Physiotherapy and corrective exercise that rebuilds the weak link, then keeps it from becoming an injury again.",
  },
  {
    icon: Syringe,
    title: "Dry Needling",
    description:
      "Targeted needling to release overactive muscles and speed up recovery between hard training blocks.",
  },
  {
    icon: Hand,
    title: "Cupping, Myofascial & Taping",
    description:
      "Deep-tissue myofascial work, cupping and dynamic taping to clear restricted tissue and support it while it heals.",
  },
  {
    icon: Apple,
    title: "Functional Nutrition",
    description:
      "Nutritional guidance built around what your recovery actually needs, so the work done in the clinic holds between visits.",
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-base-950 py-24 sm:py-32">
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
    <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-forest-800 p-7 transition duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:bg-forest-700">
      <div
        aria-hidden
        className="accent-glow-top pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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
