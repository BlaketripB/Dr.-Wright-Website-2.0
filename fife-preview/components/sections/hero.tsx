"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";

import { BookNowButton } from "@/components/book-now-button";
import { siteConfig } from "@/lib/site-config";

/** Drop a real hero photo here (shot wide, roughly 16:9) to replace the gradient. */
const HERO_PHOTO: string | undefined = undefined;

const STATS = [
  { value: "12+", label: "Years in practice" },
  { value: "4,000+", label: "Athletes treated" },
  { value: "Same day", label: "Injury appointments" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Pixel offsets, not percentages: each layer sizes differently, so percentages
  // would resolve against different heights and scramble the depth order.
  // The further back a layer sits, the more it lags the page.
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950 pt-28 pb-20"
    >
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { y: backgroundY }}
        className="absolute inset-0 -top-[15%] h-[130%]"
      >
        {HERO_PHOTO ? (
          <Image
            src={HERO_PHOTO}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(150deg,#06101f_0%,#0a172b_45%,#030913_100%)]" />
        <div className="grid-lines absolute inset-0 opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-navy-950" />
      </motion.div>

      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { y: glowY }}
        className="pointer-events-none absolute -top-32 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]"
      />

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-6xl px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-3xl flex-col items-start gap-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase backdrop-blur">
            <span className="size-1.5 rounded-full bg-accent" />
            {siteConfig.eyebrow}
          </span>

          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Move fast.
            <br />
            Recover <span className="text-accent">faster</span>.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ink-muted">
            Sports chiropractic care in Utah for athletes and weekend warriors
            who refuse to slow down. Get a plan built around your sport, not a
            one-size-fits-all adjustment.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <BookNowButton size="lg" className="w-full sm:w-auto" />
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-4 text-base font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/5 sm:w-auto"
            >
              Explore services
            </a>
          </div>

          <div className="flex items-center gap-3 text-sm text-ink-muted">
            <span className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </span>
            <span>Rated 5.0 by Utah athletes</span>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-navy-900/80 px-6 py-5 backdrop-blur">
              <dt className="text-2xl font-semibold text-ink">{stat.value}</dt>
              <dd className="mt-1 text-sm text-ink-muted">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-ink-muted transition-colors hover:text-accent md:block"
      >
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown className="size-6" />
        </motion.span>
      </motion.a>
    </section>
  );
}
