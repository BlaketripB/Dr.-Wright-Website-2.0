"use client";

import {
  GraduationCap,
  Handshake,
  Medal,
  Megaphone,
  Trophy,
  Users,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const STATS = [
  { value: "NFL", label: "Players currently treated", icon: Trophy },
  { value: "Olympian", label: "Currently in care", icon: Medal },
  { value: "30+", label: "Collegiate athletes", icon: GraduationCap },
  { value: "100+", label: "High school athletes", icon: Users },
];

const SPORTS = [
  "Football",
  "Basketball",
  "Baseball",
  "Softball",
  "Soccer",
  "Lacrosse",
  "Rugby",
  "Wrestling",
  "Track",
  "Cheer",
  "Dance",
  "Ballet",
];

export function Athletes() {
  return (
    <section
      id="athletes"
      className="scroll-mt-24 border-b border-line/60 bg-base-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Who he treats"
          title="From little league to the pros"
          description="Sports medicine care that meets athletes where they are — youth leagues, high school, college, and the professional ranks."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={(index % 4) * 0.07} className="h-full">
                <article className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface-800 p-6">
                  <Icon className="size-5 text-accent" />
                  <p className="text-2xl font-semibold tracking-tight text-ink">
                    {stat.value}
                  </p>
                  <p className="text-sm text-ink-muted">{stat.label}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm font-semibold tracking-[0.16em] text-ink-muted uppercase">
            Sports in the clinic
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {SPORTS.map((sport) => (
              <li
                key={sport}
                className="rounded-full border border-line bg-surface-800 px-3.5 py-1.5 text-sm text-ink"
              >
                {sport}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="flex h-full gap-4 rounded-2xl border border-line bg-surface-800 p-7">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-secondary-light/80 bg-secondary/25 text-accent">
                <Megaphone className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  Talks for teams and parents
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Rehab and recovery talks for teams and parent groups — how
                  to keep athletes healthy through a season, and what to do
                  when something goes wrong.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full gap-4 rounded-2xl border border-line bg-surface-800 p-7">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-secondary-light/80 bg-secondary/25 text-accent">
                <Handshake className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  A path to the next level
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Relationships with specialty coaches, recruiters, scouts, and
                  NIL agents to help athletes advance to the college level.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
