"use client";

import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { photos, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <Reveal amount={0.1}>
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <a
                href="#top"
                className="group inline-flex items-center gap-3 text-lg font-semibold tracking-tight transition-colors hover:text-accent"
              >
                <Image
                  src={photos.logoDark}
                  alt=""
                  width={176}
                  height={176}
                  className="size-12 shrink-0 rounded-full object-cover ring-1 ring-white/10 transition duration-300 group-hover:ring-accent/50"
                />
                {siteConfig.practice}
              </a>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Sports chiropractic and applied kinesiology in Bluffdale, Utah.
                Root-cause care built around your nervous system, not a
                cookie-cutter plan.
              </p>
              <div className="mt-5 flex gap-3">
                <SocialLink href={siteConfig.social.instagram} label="Instagram">
                  <InstagramIcon />
                </SocialLink>
                <SocialLink href={siteConfig.social.facebook} label="Facebook">
                  <FacebookIcon />
                </SocialLink>
              </div>
            </div>

            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">
                  Explore
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {siteConfig.nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-sm text-ink transition-colors hover:text-accent"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">
                  Contact
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm text-ink">
                  <li>
                    <a
                      href={siteConfig.phoneHref}
                      className="transition-colors hover:text-accent"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.emailHref}
                      className="transition-colors hover:text-accent"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="text-ink-muted">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {siteConfig.practice}. All rights reserved.
            </p>
            <p>
              This site is for general information and is not medical advice.
            </p>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-full border border-white/12 text-ink-muted transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
    >
      {children}
    </a>
  );
}

/* lucide-react no longer ships brand marks, so these match its outline style. */
const brandIconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "size-4",
  "aria-hidden": true,
} as const;

function InstagramIcon() {
  return (
    <svg {...brandIconProps}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg {...brandIconProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
