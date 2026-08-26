"use client";

import Image from "next/image";
import {
  AudioWaveform,
  Bandage,
  Brain,
  CircleDot,
  Droplets,
  Dumbbell,
  Gauge,
  Move3d,
  Scale,
  StretchHorizontal,
  Syringe,
  Thermometer,
  Timer,
  Users,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { performanceLabLogo } from "@/lib/site-config";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type ServiceGroup = {
  label: string;
  blurb: string;
  /** Renders the label as the Performance Lab wordmark on a dark panel. */
  branded?: boolean;
  services: Service[];
};

const GROUPS: ServiceGroup[] = [
  {
    label: "Treatment",
    blurb: "Hands-on and instrument work to settle the injury down.",
    services: [
      {
        icon: Zap,
        title: "Chiropractic Adjustments",
        description:
          "Precise adjustments that restore joint motion and take pressure off the nervous system.",
      },
      {
        icon: Syringe,
        title: "Dry Needling",
        description:
          "Targeted needling to release overactive muscle and trigger points that keep pulling things out of position.",
      },
      {
        icon: CircleDot,
        title: "Cupping",
        description:
          "Decompression of tight fascia and sore tissue to get blood flow back into a restricted area.",
      },
      {
        icon: Waves,
        title: "Shockwave",
        description:
          "Acoustic pulses directed at stubborn tendon and soft-tissue problems that have stopped responding.",
      },
      {
        icon: AudioWaveform,
        title: "Therapeutic Ultrasound",
        description:
          "Deep sound-wave therapy used to warm tissue and calm inflammation before hands-on work.",
      },
      {
        icon: Droplets,
        title: "PRP & Ozone Injections",
        description:
          "Regenerative injections for joints and tendons that need more than manual therapy alone.",
      },
      {
        icon: Bandage,
        title: "Dynamic Taping",
        description:
          "Elastic taping that supports a healing structure while still letting you train and compete.",
      },
    ],
  },
  {
    label: "WWC Performance Lab",
    blurb: "Testing, coaching and recovery built to make the fix hold.",
    branded: true,
    services: [
      {
        icon: Timer,
        title: "Quickness & Get-Off Step",
        description:
          "Reaction and first-step work, correcting the get-off step that decides most short-distance matchups.",
      },
      {
        icon: Gauge,
        title: "Muscle Tension Testing",
        description:
          "Measured testing that finds asymmetries in how hard each side is working before they become pain.",
      },
      {
        icon: Dumbbell,
        title: "Rehab Exercises",
        description:
          "Loaded, progressive work that rebuilds strength through the range you lost after an injury.",
      },
      {
        icon: StretchHorizontal,
        title: "Rehab Stretches",
        description:
          "Prescribed mobility work aimed at the restrictions most likely to cause your next injury.",
      },
      {
        icon: Move3d,
        title: "Lifting Form & Movement Coaching",
        description:
          "Coaching on how you actually move under load, so training builds you up instead of grinding you down.",
      },
      {
        icon: Scale,
        title: "Muscle Balancing",
        description:
          "Sports kinesiology to even out the side-to-side and front-to-back imbalances that drive overuse.",
      },
      {
        icon: Thermometer,
        title: "Compression Boots",
        description:
          "Iced and heated compression to flush the legs out between hard sessions and after competition.",
      },
      {
        icon: Users,
        title: "Integrated Movement Classes",
        description:
          "Small-group sessions that put the corrective work into full movement patterns.",
      },
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-base-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="A full sports medicine toolkit"
          description="Assessment comes first. What follows is the treatment and the training that actually fits the finding."
        />

        <Reveal className="mt-16">
          <PnkCard />
        </Reveal>

        {GROUPS.map((group) => (
          <div key={group.label} className="mt-16">
            <Reveal>
              {group.branded ? <BrandedGroupHeader group={group} /> : <GroupHeader group={group} />}
            </Reveal>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.services.map((service, index) => (
                <Reveal key={service.title} delay={(index % 3) * 0.07} className="h-full">
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function GroupHeader({ group }: { group: ServiceGroup }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <h3 className="text-sm font-semibold tracking-[0.18em] text-ink uppercase">
        {group.label}
      </h3>
      <span aria-hidden className="hidden h-px flex-1 bg-line sm:block" />
      <p className="text-sm text-ink-muted">{group.blurb}</p>
    </div>
  );
}

/**
 * The Performance Lab is its own sub-brand, so its header is the wordmark on a
 * dark panel. The artwork is white on transparent and would disappear on any
 * lighter surface.
 */
function BrandedGroupHeader({ group }: { group: ServiceGroup }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-line bg-base-900 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8">
      {performanceLabLogo ? (
        /* Stacked lockup, so it needs real height for "PERFORMANCE LAB" to read. */
        <Image
          src={performanceLabLogo}
          alt={group.label}
          width={851}
          height={684}
          className="h-24 w-auto sm:h-28"
        />
      ) : (
        <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {group.label}
        </h3>
      )}
      <p className="max-w-sm text-sm text-ink-muted sm:text-right">{group.blurb}</p>
    </div>
  );
}

/**
 * PNK is Dr. Fife's own technique, so it gets its own card. Hierarchy comes
 * from the lighter surface and the accent border rather than a glow.
 */
function PnkCard() {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-accent/40 bg-surface-700 p-8 sm:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-accent/40 bg-accent/15 text-accent">
          <Brain className="size-8" />
        </div>

        <div className="flex flex-col gap-3">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
            Signature technique
          </span>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            PNK — Positional Neuro-Kinesiology
          </h3>
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
            A technique Dr. Fife developed himself. PNK reads how position, the
            nervous system and movement interact, so treatment starts from the
            actual source of the complaint rather than the spot that hurts.
          </p>
        </div>
      </div>
    </article>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="group h-full rounded-2xl border border-line bg-surface-800 p-7 transition-colors duration-200 hover:border-accent/40 hover:bg-surface-700">
      <div className="flex size-12 items-center justify-center rounded-xl border border-secondary-light/80 bg-secondary/25 text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-contrast">
        <Icon className="size-6" />
      </div>

      <h3 className="mt-6 text-lg font-semibold text-ink">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{service.description}</p>
    </article>
  );
}
