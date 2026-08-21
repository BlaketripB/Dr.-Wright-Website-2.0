/**
 * Shared practice details. Every value below is placeholder copy that can be
 * swapped for the real thing without touching component code.
 */
export const siteConfig = {
  doctor: "Dr. Colbey Fife, DC",
  doctorShort: "Dr. Fife",
  practice: "Fife Sports Chiropractic",
  eyebrow: "Sports Chiropractic · Utah",

  /**
   * Point this at the real scheduling link (Jane, Acuity, Square, etc.).
   * External URLs automatically open in a new tab.
   */
  bookingUrl: "#contact",

  phone: "(801) 555-0142",
  phoneHref: "tel:+18015550142",
  email: "hello@fifesportschiro.com",
  emailHref: "mailto:hello@fifesportschiro.com",

  address: {
    street: "1234 N Main Street, Suite 200",
    city: "Lehi, UT 84043",
    mapsUrl: "https://maps.google.com/?q=Lehi+UT",
  },

  hours: [
    { days: "Monday – Thursday", time: "7:00am – 6:00pm" },
    { days: "Friday", time: "7:00am – 1:00pm" },
    { days: "Saturday", time: "By appointment" },
    { days: "Sunday", time: "Closed" },
  ],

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

export function isExternalLink(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}
