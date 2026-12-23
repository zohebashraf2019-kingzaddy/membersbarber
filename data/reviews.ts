export type Review = {
  id: string;
  name: string;
  quote: string;
  platform: "Google" | "SQUIRE" | "Studio website";
  /** Artist slug from data/artists.ts, when the review names one. */
  artist: string | null;
  featured: boolean;
};

/** Real client reviews, word for word. Do not edit the quotes. */
export const reviews: Review[] = [
  { id: "austin", name: "Austin Komarek", quote: "Excellent service and amazing attention to detail. The owner fit me into his lineup on short notice and gave me an awesome cut! I'm super pleased.", platform: "Studio website", artist: null, featured: true },
  { id: "nichole", name: "Nichole Baca", quote: "The service is top tier and the community of the group is all family to me.", platform: "Google", artist: null, featured: true },
  { id: "guillermo", name: "Guillermo R.", quote: "Great haircut and went above and beyond with his customer services. Would definitely recommend", platform: "SQUIRE", artist: "juan-bibriezca", featured: true },
  { id: "andrew", name: "Andrew O'Beirne", quote: "Super clean, fun and relaxed atmosphere, comfortable chairs and chill people.", platform: "Google", artist: null, featured: true },
  { id: "joseph", name: "Joseph I.", quote: "Best in the business!", platform: "SQUIRE", artist: "jason-fiorentino", featured: false },
  { id: "brandon", name: "Brandon A.", quote: "Best barber in Reno", platform: "SQUIRE", artist: "adiel-cruz", featured: false },
  { id: "santana", name: "Santana U.", quote: "Great!", platform: "SQUIRE", artist: "suka", featured: false },
];
