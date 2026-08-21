import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type PhotoAspect = "16/9" | "3/2" | "4/5" | "1/1";

const ASPECT_CLASS: Record<PhotoAspect, string> = {
  "16/9": "aspect-[16/9]",
  "3/2": "aspect-[3/2]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
};

type PhotoFrameProps = {
  alt: string;
  /** Locks the slot's shape so a real photo drops in without reflowing the page. */
  aspect?: PhotoAspect;
  /** Leave undefined to render the placeholder. Set to a real path to go live. */
  src?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * A fixed-ratio image slot. Until a real photo is supplied it renders a
 * branded placeholder labelled with the aspect ratio the photo should be shot at.
 */
export function PhotoFrame({
  alt,
  aspect = "4/5",
  src,
  sizes = "(min-width: 1024px) 45vw, 100vw",
  priority = false,
  className,
}: PhotoFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-navy-850",
        ASPECT_CLASS[aspect],
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <PlaceholderArt label={alt} aspect={aspect} />
      )}
    </div>
  );
}

function PlaceholderArt({ label, aspect }: { label: string; aspect: PhotoAspect }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,rgba(30,155,255,0.22),transparent_60%),linear-gradient(160deg,#0e2039_0%,#06101f_100%)] p-6 text-center"
    >
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="relative flex size-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
        <ImageIcon className="size-5" />
      </div>
      <p className="relative max-w-[24ch] text-sm font-medium text-ink-muted">{label}</p>
      <span className="relative rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-wide text-ink-muted/80">
        {aspect}
      </span>
    </div>
  );
}
