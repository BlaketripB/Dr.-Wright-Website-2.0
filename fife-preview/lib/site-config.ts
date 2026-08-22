/**
 * Practice details for Wasatch Wellness Chiropractic.
 *
 * Sourced from the practice's own site (wasatchwellnessut.com/contact) and
 * cross-checked against the NPI registry. Third-party directories list
 * conflicting hours, so the hours below follow the official contact page and
 * should be confirmed with Dr. Fife before launch.
 */
export const siteConfig = {
  doctor: "Dr. Colbey C. Fife, DC",
  doctorShort: "Dr. Fife",
  practice: "Wasatch Wellness Chiropractic",
  /** Used where the full name would crowd the layout, e.g. the mobile header. */
  practiceShort: "Wasatch Wellness",
  eyebrow: "Sports Chiropractic · Bluffdale, UT",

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

  hours: [
    { days: "Mon / Tue / Thu", time: "8:00am – 12:30pm · 1:30pm – 4:00pm" },
    { days: "Wednesday", time: "1:15pm – 6:15pm" },
    { days: "Friday", time: "8:00am – 12:00pm · 12:30pm – 3:00pm" },
    { days: "Sat / Sun", time: "Closed" },
  ],

  // TODO: confirm the real profile URLs with Dr. Fife.
  social: {
    instagram: "#",
    facebook: "#",
  },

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
 * the only one that suits this navy layout; `logoLight` is dark artwork on
 * white and is kept here for light-background use such as email or print.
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

export function isExternalLink(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}
