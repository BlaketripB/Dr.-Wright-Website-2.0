/**
 * Practice details for Wasatch Wellness Chiropractic.
 *
 * Hours were provided by Dr. Fife for launch. Address, phone and booking
 * were cross-checked against the practice's listings and the NPI registry.
 */
export const siteConfig = {
  siteUrl: "https://docfife.com",
  doctor: "Dr. Colbey C. Fife, DC",
  doctorShort: "Dr. Fife",
  practice: "Wasatch Wellness Chiropractic",
  /** Used where the full name would crowd the layout, e.g. the mobile header. */
  practiceShort: "Wasatch Wellness",
  eyebrow: "Sports Medicine Chiropractic · Bluffdale, UT",

  /** Chiro Cat is the scheduler linked from the practice's listings. */
  bookingUrl: "https://chirocat.app/wasatch-wellness-chiropractic/bookings",

  phone: "(435) 557-0073",
  phoneHref: "tel:+14355570073",
  email: "dr.fife.chiro@gmail.com",
  emailHref: "mailto:dr.fife.chiro@gmail.com",

  address: {
    street: "14241 S Redwood Rd, Unit A103",
    city: "Bluffdale, UT 84065",
    /** Landmark the practice gives on its own contact page. */
    landmark: "Behind Bluffdale City Cemetery",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=14241+S+Redwood+Rd+Unit+A103+Bluffdale+UT+84065",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=14241+S+Redwood+Rd+Unit+A103,+Bluffdale,+UT+84065&output=embed",
  },

  /** Each day can hold more than one block; Tuesday splits morning and evening. */
  hours: [
    { days: "Monday", blocks: ["8:30am – 5:30pm"] },
    { days: "Tuesday", blocks: ["8:30am – 12:30pm", "8:00pm – 9:00pm"] },
    { days: "Wednesday", blocks: ["8:30am – 5:30pm"] },
    { days: "Thursday", blocks: ["8:30am – 7:00pm"] },
    { days: "Friday", blocks: ["8:30am – 2:30pm"] },
    { days: "Saturday", blocks: ["8:30am – 11:00am"] },
    { days: "Sunday", blocks: ["Closed"] },
  ],

  social: [
    {
      label: "Instagram",
      handle: "docfife.sportschiro",
      href: "https://www.instagram.com/docfife.sportschiro/",
    },
    { label: "X", handle: "doc_fife", href: "https://x.com/doc_fife" },
    {
      label: "Facebook",
      handle: "Wasatch Wellness Chiropractic",
      /* Numeric URL is the one the practice links from its own site; Facebook
         has no vanity handle for the page. */
      href: "https://www.facebook.com/profile.php?id=100089528007079",
    },
    {
      label: "YouTube",
      handle: "docfife.sportschiro",
      href: "https://www.youtube.com/@docfife.sportschiro",
    },
  ],

  nav: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Visit", href: "#contact" },
  ],
} as const;

/**
 * Photo slots.
 *
 * Both logo files are square-ish badges with an opaque background baked in
 * (they are screenshots, not cut-outs), so they are clipped to a circle where
 * they are used. `logoDark` is the version drawn for dark backgrounds and is
 * the only one that suits this layout; `logoLight` is dark artwork on white
 * and is kept here for light-background use such as email or print.
 */
export const photos = {
  hero: "/coaching-1.jpg",
  portrait: "/portrait-blue.jpg",
  logoDark: "/logo-dark.png",
  logoLight: "/logo-light.png",
  gallery: [
    {
      src: "/coaching-2.jpg",
      alt: "Dr. Fife working with an athlete during a field training session",
    },
    {
      src: "/office-pointing.jpg",
      alt: "Dr. Fife explaining a treatment plan in the clinic",
    },
  ],
} as const;

/**
 * The "WWC Performance Lab" wordmark, used as the header for the performance
 * services group. White artwork on a transparent background, so it only works
 * on a dark surface.
 *
 * Derived from the supplied IMG_4076.jpeg: cropped to the artwork (the original
 * was 58% empty padding) and the baked black background converted to real
 * transparency. Set to undefined to fall back to a text header.
 */
export const performanceLabLogo: string | undefined = "/wwc-performance-lab.png";

export function isExternalLink(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}
