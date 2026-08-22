"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

import { BookNowButton } from "@/components/book-now-button";
import { cn } from "@/lib/utils";
import { photos, siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-white/10 bg-navy-950/85 backdrop-blur-lg"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:gap-6">
        <a href="#top" aria-label={`${siteConfig.practice} — back to top`} className="shrink-0">
          <Image
            src={photos.logoDark}
            alt={siteConfig.practice}
            width={176}
            height={176}
            priority
            /* The badge ships with an opaque background, so clip it to the
               circle to keep it from reading as a box on the navy header. */
            className="size-11 rounded-full object-cover ring-1 ring-white/10 transition duration-300 hover:ring-accent/50"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-ink-muted transition-colors duration-300 hover:text-ink after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <BookNowButton className="shrink-0" />
      </div>
    </motion.header>
  );
}
