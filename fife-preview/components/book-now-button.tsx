import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { isExternalLink, siteConfig } from "@/lib/site-config";

type BookNowButtonProps = {
  label?: string;
  size?: "md" | "lg";
  className?: string;
};

/**
 * The primary call to action. Sends visitors to `siteConfig.bookingUrl`, which
 * is a placeholder anchor until the real scheduling link exists.
 */
export function BookNowButton({
  label = "Book Now",
  size = "md",
  className,
}: BookNowButtonProps) {
  const external = isExternalLink(siteConfig.bookingUrl);

  return (
    <a
      href={siteConfig.bookingUrl}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full bg-accent font-semibold text-accent-contrast",
        "shadow-[0_10px_40px_-12px_var(--brand-accent)] transition duration-300 ease-out",
        "hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_18px_50px_-12px_var(--brand-accent)]",
        "active:translate-y-0",
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
        className,
      )}
    >
      {label}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}
