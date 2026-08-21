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
 * Photo slots. Drop a file into `public/` and uncomment the matching line.
 * While a slot is unset it renders a labelled placeholder locked to the right
 * aspect ratio, so filling it in never reflows the page.
 */
export const photos: { hero?: string; portrait?: string } = {
  // hero: "/coaching-1.jpg",        // wide, used full-bleed behind the hero
  // portrait: "/portrait-blue.jpg", // 4:5 portrait for the about section
};

export function isExternalLink(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}
