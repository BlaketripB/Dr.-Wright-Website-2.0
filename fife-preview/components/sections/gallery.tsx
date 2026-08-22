"use client";

import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { photos } from "@/lib/site-config";

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Inside the practice"
          title="On the field and in the clinic"
          description="Care that follows you from the training session to the treatment table."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {photos.gallery.map((photo, index) => (
            <Reveal key={photo.src} delay={index * 0.1}>
              <figure className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-navy-850 transition duration-300 ease-out hover:border-accent/40">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
