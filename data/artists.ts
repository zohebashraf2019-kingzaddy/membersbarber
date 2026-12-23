export type ArtistPrice = {
  /** Name exactly as the artist lists it on SQUIRE. */
  name: string;
  /** Matches an id in data/services.ts, so the services page can group artists by service. */
  serviceId: string;
  price: number;
  duration: string;
};

export type Artist = {
  id: string;
  slug: string;
  displayName: string;
  fullName: string;
  /** Used in buttons such as "Book with Roberto". */
  firstName: string;
  title: string;
  tagline: string | null;
  biography: string[] | null;
  /** File in /public. Null shows the studio monogram instead. */
  portrait: string | null;
  /** Ids from data/gallery.ts. */
  portfolio: string[];
  specialties: string[];
  film: { src: string; poster: string; title: string; credit: string } | null;
  instagramUrl: string | null;
  /** The artist's own SQUIRE booking page. Null sends clients to the studio's SQUIRE page to choose the artist there. */
  bookingUrl: string | null;
  rating: string | null;
  reviewCount: number | null;
  ratingSource: "SQUIRE" | null;
  prices: ArtistPrice[];
  /** Shown on the homepage. */
  featured: boolean;
  /** False hides the profile everywhere. */
  active: boolean;
};

const squire = (slug: string) =>
  `https://getsquire.com/booking/book/members-only-hair-studio-reno/barber/${slug}/services`;

const base = {
  title: "Members Only Artist",
  tagline: null, biography: null, portfolio: [], specialties: [], film: null,
  instagramUrl: null, bookingUrl: null, rating: null, reviewCount: null, ratingSource: null,
  prices: [], featured: false, active: true,
} satisfies Partial<Artist>;

/** Prices below were read from each artist's SQUIRE page in December 2026. */
export const pricesAsOf = "December 2026";

export const artists: Artist[] = [
  {
    ...base, id: "christian", slug: "christian-martinez", displayName: "Christian Martinez", fullName: "Christian Martinez", firstName: "Christian",
    tagline: "Most people know him as C-Mar.",
    // Quoted from the studio's own film.
    biography: [
      "“I think the most important piece of a great barber is the hospitality that you show.”",
      "Christian credits his family for that: the work ethic, the ambition, and the habit of always being there for others.",
      "“You're a servant to the community. You're a servant to whoever sits in your chair.”",
    ],
    portrait: "/artists/christian-martinez.jpg",
    film: { src: "/video/film-christian.mp4", poster: "/video/film-christian.jpg", title: "Christian on hospitality", credit: "Film by Afiftynine" },
    instagramUrl: "https://www.instagram.com/cmar_didthat/", featured: true,
  },
  {
    ...base, id: "roberto", slug: "roberto-bibriezca", displayName: "Roberto Bibriezca", fullName: "Roberto Bibriezca", firstName: "Roberto",
    tagline: "Precision. Detail. Individuality.",
    portrait: "/artists/roberto-bibriezca.jpg", instagramUrl: "https://www.instagram.com/betzcutz/", bookingUrl: squire("roberto-bibriezca"),
    rating: "5.0", reviewCount: 232, ratingSource: "SQUIRE", featured: true,
    prices: [
      { name: "Signature Haircut", serviceId: "signature-haircut", price: 70, duration: "1 hr" },
      { name: "Executive Haircut and Beard Trim", serviceId: "executive", price: 85, duration: "1 hr 15 min" },
      { name: "Father and Son Duo", serviceId: "father-son", price: 110, duration: "2 hr" },
      { name: "Young Gentleman (12 & under)", serviceId: "young-gentleman", price: 50, duration: "1 hr" },
      { name: "Squeeze Me In", serviceId: "squeeze-me-in", price: 110, duration: "1 hr" },
    ],
  },
  {
    ...base, id: "suka", slug: "suka", displayName: "Suka Baduwaila", fullName: "Suka Baduwaila", firstName: "Suka",
    // Listed as "Suka S." on SQUIRE and SukaCutz on Instagram. Confirm the preferred public name.
    tagline: "SukaCutz",
    portrait: "/artists/suka.jpg", instagramUrl: "https://www.instagram.com/sukacutz/", bookingUrl: squire("suka-singh"),
    rating: "5.0", reviewCount: 98, ratingSource: "SQUIRE", featured: true,
    prices: [
      { name: "Signature Haircut", serviceId: "signature-haircut", price: 50, duration: "1 hr" },
      { name: "Executive Haircut and Beard Trim", serviceId: "executive", price: 60, duration: "1 hr" },
      { name: "Father and Son Duo", serviceId: "father-son", price: 100, duration: "2 hr" },
      { name: "Squeeze Me In", serviceId: "squeeze-me-in", price: 100, duration: "1 hr" },
    ],
  },
  {
    ...base, id: "juan", slug: "juan-bibriezca", displayName: "Juan Bibriezca", fullName: "Juan Bibriezca", firstName: "Juan",
    portrait: "/artists/juan-bibriezca.jpg", instagramUrl: "https://www.instagram.com/juanbibriezca_/", bookingUrl: squire("juan-bibriezca"),
    rating: "5.0", reviewCount: 99, ratingSource: "SQUIRE", featured: true,
    prices: [
      { name: "Signature Haircut", serviceId: "signature-haircut", price: 50, duration: "1 hr" },
      { name: "Executive Haircut and Beard Trim", serviceId: "executive", price: 65, duration: "1 hr 15 min" },
      { name: "Beard Trim", serviceId: "beard-trim", price: 30, duration: "1 hr" },
      { name: "Father and Son Duo", serviceId: "father-son", price: 100, duration: "2 hr" },
      { name: "Kids cuts (under 12)", serviceId: "young-gentleman", price: 45, duration: "1 hr" },
      { name: "Squeeze Me In", serviceId: "squeeze-me-in", price: 100, duration: "1 hr" },
    ],
  },
  {
    ...base, id: "gerardo", slug: "gerardo-gonzalez", displayName: "Gerardo Gonzalez", fullName: "Gerardo Gonzalez", firstName: "Gerardo",
    tagline: "“Guero”",
    portrait: "/artists/gerardo-gonzalez.jpg", instagramUrl: "https://www.instagram.com/guerosgottem/", bookingUrl: squire("gerardo-gonzalez"),
    rating: "5.0", reviewCount: 48, ratingSource: "SQUIRE", featured: true,
    prices: [
      { name: "Signature Haircut", serviceId: "signature-haircut", price: 50, duration: "1 hr 15 min" },
      { name: "Executive Haircut and Beard Trim", serviceId: "executive", price: 60, duration: "1 hr 15 min" },
      { name: "Father and Son Duo", serviceId: "father-son", price: 85, duration: "2 hr 15 min" },
      { name: "Young Gentleman (12 & under)", serviceId: "young-gentleman", price: 45, duration: "1 hr" },
      { name: "Squeeze Me In", serviceId: "squeeze-me-in", price: 100, duration: "1 hr" },
    ],
  },
  {
    ...base, id: "adiel", slug: "adiel-cruz", displayName: "Adiel Cruz", fullName: "Adiel Cruz", firstName: "Adiel",
    specialties: ["Highlights and partial color", "Full color"],
    portrait: "/artists/adiel-cruz.jpg", instagramUrl: "https://www.instagram.com/adi3l_krispkutz/", bookingUrl: squire("adiel-cruz-gomez"),
    rating: "5.0", reviewCount: 28, ratingSource: "SQUIRE", featured: true,
    prices: [
      { name: "Signature Haircut", serviceId: "signature-haircut", price: 45, duration: "1 hr" },
      { name: "Executive Haircut and Beard Trim", serviceId: "executive", price: 55, duration: "1 hr" },
      { name: "Beard Trim", serviceId: "beard-trim", price: 20, duration: "30 min" },
      { name: "Young Gentlemen (12 & under)", serviceId: "young-gentleman", price: 35, duration: "45 min" },
      { name: "Highlights / partial color", serviceId: "partial-color", price: 130, duration: "3 hr" },
      { name: "Full color service", serviceId: "full-color", price: 150, duration: "5 hr" },
      { name: "Squeeze Me In", serviceId: "squeeze-me-in", price: 100, duration: "1 hr" },
    ],
  },
  {
    ...base, id: "jason", slug: "jason-fiorentino", displayName: "Jason Fiorentino", fullName: "Jason Fiorentino", firstName: "Jason",
    portrait: "/artists/jason-fiorentino.jpg", instagramUrl: "https://www.instagram.com/jasonfiorentino/",
  },
  {
    ...base, id: "diego", slug: "diego-delfin", displayName: "Diego Delfin", fullName: "Diego Delfin", firstName: "Diego",
    portrait: "/artists/diego-delfin.jpg", instagramUrl: "https://www.instagram.com/_lobosoul",
  },
  {
    ...base, id: "pablo", slug: "pablo-cardenas", displayName: "Pablo Cardenas", fullName: "Pablo Cardenas", firstName: "Pablo",
    specialties: ["Hair designs"],
    portrait: "/artists/pablo-cardenas.jpg", bookingUrl: squire("pablo-cardenas-1"),
    rating: "5.0", reviewCount: 19, ratingSource: "SQUIRE",
    prices: [
      { name: "Haircut", serviceId: "signature-haircut", price: 45, duration: "1 hr" },
      { name: "Haircut and Beard", serviceId: "executive", price: 60, duration: "1 hr 30 min" },
      { name: "Haircut and Design", serviceId: "design", price: 55, duration: "1 hr 30 min" },
      { name: "Beard Service", serviceId: "beard-trim", price: 25, duration: "30 min" },
      { name: "Father & Son (kids under 12)", serviceId: "father-son", price: 80, duration: "2 hr 15 min" },
      { name: "Before / After Hours", serviceId: "squeeze-me-in", price: 80, duration: "1 hr" },
    ],
  },
  {
    // SQUIRE lists a "Tony G." (Tony Garcia, 5.0 from 20 reviews, @tonygarcia_6, page: tony-garcia-3).
    // If the owner confirms he is the same person, set the name, rating, instagramUrl and
    // bookingUrl: squire("tony-garcia-3").
    ...base, id: "tony", slug: "tony-cardenas", displayName: "Tony Cardenas", fullName: "Tony Cardenas", firstName: "Tony",
    portrait: "/artists/tony-cardenas.jpg",
  },
  {
    // Full name, portrait, biography and Instagram still to come from the owner.
    ...base, id: "daniel", slug: "daniel-b", displayName: "Daniel B.", fullName: "Daniel B.", firstName: "Daniel",
    portrait: null, bookingUrl: squire("daniel-becerra-1"),
    prices: [
      { name: "Signature Haircut", serviceId: "signature-haircut", price: 45, duration: "1 hr" },
      { name: "Executive Haircut and Beard Trim", serviceId: "executive", price: 55, duration: "1 hr 15 min" },
      { name: "Beard Trim", serviceId: "beard-trim", price: 20, duration: "30 min" },
      { name: "Father and Son Duo", serviceId: "father-son", price: 75, duration: "1 hr 45 min" },
    ],
  },
];

export const activeArtists = artists.filter((a) => a.active);
export const getArtist = (slug: string) => activeArtists.find((a) => a.slug === slug);
export const instagramHandle = (url: string) => "@" + url.replace(/\/$/, "").split("/").pop();
