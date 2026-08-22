import type { MetadataRoute } from "next";

/**
 * PREVIEW ONLY — DELETE THIS FILE AT LAUNCH.
 *
 * Blocks all crawlers while the site lives on a public preview URL. Pairs with
 * the `robots: { index: false }` metadata in `app/layout.tsx`; both need to go
 * before the site can be indexed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
