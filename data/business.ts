/** Studio details used everywhere on the site. Change them here once. */
export const business = {
  name: "Members Only Hair Studio",
  tagline: "Precision. Culture. Confidence.",
  phone: "(775) 742-5567",
  phoneHref: "tel:+17757425567",
  email: "info@membersonlyhairstudio.com",
  address: { street: "973 S. Center Street", suite: "Suite 115", city: "Reno", region: "NV", postalCode: "89502" },
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=973+S+Center+St+Suite+115+Reno+NV+89502",
  mapEmbedUrl: "https://www.google.com/maps?q=973+S+Center+St+Suite+115,+Reno,+NV+89502&z=16&output=embed",
  /** From the studio's current website. Set `opens` to null for a closed day. */
  hours: [
    { day: "Monday", opens: null, closes: null },
    { day: "Tuesday", opens: "09:00", closes: "18:00" },
    { day: "Wednesday", opens: "09:00", closes: "18:00" },
    { day: "Thursday", opens: "09:00", closes: "18:00" },
    { day: "Friday", opens: "09:00", closes: "18:00" },
    { day: "Saturday", opens: "09:00", closes: "18:00" },
    { day: "Sunday", opens: null, closes: null },
  ] as { day: string; opens: string | null; closes: string | null }[],
  booking: {
    /** General SQUIRE booking page. */
    primary: "https://web.getsquire.com/book/members-only-hair-studio-reno",
    /** SQUIRE page listing the barbers. */
    discover: "https://getsquire.com/discover/barbershop/members-only-hair-studio-reno",
  },
  /** Reference figures, not live counts. Update them by hand. */
  ratings: {
    google: { score: "4.9", count: 271 },
    squire: { score: "5.0", count: 941 },
    asOf: "December 2026",
  },
  /** Footer credit. Set to false if the client prefers no credit. */
  showDeveloperCredit: true,
};
