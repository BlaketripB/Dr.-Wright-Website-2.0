"use client";

import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { photos, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-base-950">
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
                  className="size-12 shrink-0 rounded-full object-cover ring-1 ring-line transition duration-300 group-hover:ring-accent/50"
                />
                {siteConfig.practice}
              </a>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Sports medicine chiropractic in Bluffdale, Utah. Test, treat,
                train — for athletes and for everyone else.
              </p>
              <ul className="mt-5 flex gap-3">
                {siteConfig.social.map((account) => (
                  <li key={account.label}>
                    <a
                      href={account.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${account.label} — ${account.handle}`}
                      className="flex size-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors duration-200 hover:border-accent/50 hover:bg-surface-800 hover:text-accent"
                    >
                      <SocialIcon label={account.label} />
                    </a>
                  </li>
                ))}
              </ul>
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

          <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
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

/* lucide-react does not ship brand marks, so these are drawn in its style. */
const iconProps = {
  viewBox: "0 0 24 24",
  className: "size-4",
  "aria-hidden": true,
} as const;

const strokeProps = {
  ...iconProps,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case "Instagram":
      return (
        <svg {...strokeProps}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
    case "X":
      return (
        <svg {...iconProps} fill="currentColor">
          <path d="M17.53 3h3.2l-6.99 7.99L22 21h-6.19l-4.85-6.34L5.4 21H2.2l7.29-8.33L2 3h6.35l4.53 5.99L17.53 3Zm-1.12 16.05h1.77L7.68 4.86H5.78l10.63 14.19Z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg {...strokeProps}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...strokeProps}>
          <path d="M2.5 12c0-2.1.2-3.6.4-4.5a2.6 2.6 0 0 1 1.9-1.9C6.3 5.3 9 5.2 12 5.2s5.7.1 7.2.4a2.6 2.6 0 0 1 1.9 1.9c.2.9.4 2.4.4 4.5s-.2 3.6-.4 4.5a2.6 2.6 0 0 1-1.9 1.9c-1.5.3-4.2.4-7.2.4s-5.7-.1-7.2-.4a2.6 2.6 0 0 1-1.9-1.9c-.2-.9-.4-2.4-.4-4.5Z" />
          <path d="m10.2 9.3 4.6 2.7-4.6 2.7V9.3Z" />
        </svg>
      );
    default:
      return null;
  }
}

