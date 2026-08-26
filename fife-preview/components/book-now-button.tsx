import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { isExternalLink, siteConfig } from "@/lib/site-config";

type BookNowButtonProps = {
  label?: string;
  size?: "md" | "lg";
  className?: string;
};

/**
 * The primary call to action. Flat by design — hover shifts the background
 * only. No shadow or glow.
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
        "transition-colors duration-200 ease-out hover:bg-accent-hover active:bg-accent",
        size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm",
        className,
      )}
    >
      {label}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}
