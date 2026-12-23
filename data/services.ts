export type ServiceCategoryId = "haircuts" | "beard" | "luxury" | "young" | "specialty";

export const serviceCategories: { id: ServiceCategoryId; name: string; short: string; blurb: string }[] = [
  { id: "haircuts", name: "Signature Haircuts", short: "Haircuts", blurb: "A tailored cut, or a clean up between them." },
  { id: "beard", name: "Beard & Grooming", short: "Grooming", blurb: "Sculpting, shaping and hot towel work." },
  { id: "luxury", name: "Luxury Experiences", short: "Luxury", blurb: "The full treatment, or a chair outside regular hours." },
  { id: "young", name: "Young Gentlemen", short: "Family", blurb: "Cuts for ages 8 to 14, and father and son visits." },
  { id: "specialty", name: "Specialty Services", short: "Specialty", blurb: "Color and hair designs from selected artists." },
];

export type Service = {
  id: string;
  name: string;
  category: ServiceCategoryId;
  description: string;
  /** Extra detail shown when the row is opened. */
  details: string;
  /** Price on the studio's own menu. Null when it is only listed by individual artists on SQUIRE. */
  referencePrice: number | null;
  /** Lowest and highest price across artists on SQUIRE. */
  minimumPrice: number | null;
  maximumPrice: number | null;
  /** As listed on SQUIRE. */
  duration: string | null;
  bookingUrl: string | null;
  featured: boolean;
  active: boolean;
};

export const services: Service[] = [
  {
    id: "signature-haircut", name: "Signature Haircut", category: "haircuts",
    description: "A tailored haircut, relaxing wash, therapeutic scalp massage, blow-dry and style.",
    details: "Starts with a consultation. Shampoo, conditioner and premium styling products are part of the service.",
    referencePrice: 60, minimumPrice: 45, maximumPrice: 80, duration: "60 min", bookingUrl: null, featured: true, active: true,
  },
  {
    id: "clean-up", name: "Clean Up", category: "haircuts",
    description: "Stay looking sharp between regular haircuts.",
    details: "A quick visit to keep your lines crisp until the next full cut.",
    referencePrice: 40, minimumPrice: null, maximumPrice: null, duration: null, bookingUrl: null, featured: false, active: true,
  },
  {
    id: "executive", name: "Executive Haircut & Beard Trim", category: "beard",
    description: "Our signature haircut paired with full beard grooming, detailing and an infused hot towel treatment.",
    details: "Everything in the Signature Haircut, then the beard is shaped, detailed and finished with the hot towel.",
    referencePrice: 75, minimumPrice: 55, maximumPrice: 95, duration: "60–75 min", bookingUrl: null, featured: true, active: true,
  },
  {
    id: "beard-trim", name: "Beard Trim", category: "beard",
    description: "Professional beard sculpting, shaping and detailing.",
    details: "Book it alone, or choose the Executive to pair it with a haircut.",
    referencePrice: 40, minimumPrice: 20, maximumPrice: 40, duration: "30 min", bookingUrl: null, featured: false, active: true,
  },
  {
    id: "members-only-experience", name: "The Members Only Experience", category: "luxury",
    description: "The ultimate grooming experience featuring a haircut, wash, style and the option of a traditional hot towel shave or luxury facial.",
    details: "Tell your artist which you prefer, the hot towel shave or the facial. Not every artist lists this one on SQUIRE, so call the studio if you don't see it.",
    referencePrice: 90, minimumPrice: null, maximumPrice: null, duration: null, bookingUrl: null, featured: true, active: true,
  },
  {
    id: "squeeze-me-in", name: "Squeeze Me In", category: "luxury",
    description: "Premium appointments scheduled before or after regular business hours.",
    details: "For early starts, late finishes and full calendars. Times depend on the artist.",
    referencePrice: 100, minimumPrice: 80, maximumPrice: 120, duration: "60 min", bookingUrl: null, featured: false, active: true,
  },
  {
    id: "father-son", name: "Father & Son Duo", category: "young",
    description: "A shared grooming experience designed for fathers and sons to enjoy quality time together.",
    details: "One booking covers both cuts. Age ranges vary by artist, so check the listing on SQUIRE.",
    referencePrice: 80, minimumPrice: 75, maximumPrice: 120, duration: "105–120 min", bookingUrl: null, featured: true, active: true,
  },
  {
    id: "young-gentleman", name: "Young Gentleman Haircut", category: "young",
    description: "Signature haircut and styling for young gentlemen ages 8–14.",
    details: "Several artists also list cuts for younger boys on SQUIRE, from $35 to $60.",
    referencePrice: 40, minimumPrice: 35, maximumPrice: 60, duration: "45 min", bookingUrl: null, featured: false, active: true,
  },
  {
    id: "design", name: "Haircut and Design", category: "specialty",
    description: "A haircut with a custom hair design.",
    details: "Bring a reference photo if you have one.",
    referencePrice: null, minimumPrice: 55, maximumPrice: 55, duration: "90 min", bookingUrl: null, featured: false, active: true,
  },
  {
    id: "partial-color", name: "Highlights & Partial Color", category: "specialty",
    description: "Highlights or partial color. Price may vary with your hair.",
    details: "The artist asks for a short consultation by direct message before you book.",
    referencePrice: null, minimumPrice: 130, maximumPrice: 130, duration: "3 hr", bookingUrl: null, featured: false, active: true,
  },
  {
    id: "full-color", name: "Full Color", category: "specialty",
    description: "A full color service. Price may vary with your hair.",
    details: "The artist asks for a short consultation by direct message before you book.",
    referencePrice: null, minimumPrice: 150, maximumPrice: 150, duration: "5 hr", bookingUrl: null, featured: false, active: true,
  },
];

export const activeServices = services.filter((s) => s.active);

export const pricingNotice =
  "Service pricing, duration and availability may vary depending on your selected artist. Please visit our booking platform for current pricing and appointment availability.";

export function priceLabel(s: Service) {
  if (s.referencePrice !== null) return `$${s.referencePrice}`;
  if (s.minimumPrice === null) return "Ask";
  return s.minimumPrice === s.maximumPrice ? `$${s.minimumPrice}` : `$${s.minimumPrice}–$${s.maximumPrice}`;
}
