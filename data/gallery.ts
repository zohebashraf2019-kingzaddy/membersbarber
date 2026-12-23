export const galleryCategories = [
  { id: "fades", name: "Precision Fades" },
  { id: "haircuts", name: "Signature Haircuts" },
  { id: "beard", name: "Beard Grooming" },
  { id: "designs", name: "Hair Designs" },
  { id: "color", name: "Color" },
  { id: "studio", name: "The Studio" },
  { id: "behind", name: "Behind the Scenes" },
  { id: "artists", name: "Our Artists" },
] as const;

export type GalleryCategory = (typeof galleryCategories)[number]["id"];

export type GalleryItem = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  category: GalleryCategory;
  /** Set for video reels. `src` is then the cover image. */
  video?: string;
  caption?: string;
};

const photo = (id: string, category: GalleryCategory, alt: string, width: number, height: number, caption?: string): GalleryItem =>
  ({ id, src: `/gallery/${id}.jpg`, width, height, alt, category, caption });
const reel = (id: string, category: GalleryCategory, alt: string, caption: string): GalleryItem =>
  ({ id, src: `/video/${id}.jpg`, width: 720, height: 1280, alt, category, video: `/video/${id}.mp4`, caption });

/** A category only appears as a filter once it has at least one item. */
export const gallery: GalleryItem[] = [
  photo("chair-side", "studio", "Barber cutting hair beside a backlit arched mirror", 720, 920),
  photo("slick-back-side", "fades", "Slick back haircut with a low taper, side view", 720, 1000, "Slick back with a low taper"),
  reel("reel-in-the-chair", "behind", "Split screen of a cut in progress at the studio", "In the chair"),
  photo("neck-taper", "fades", "Clippers tapering the neckline of curly hair", 720, 920),
  photo("cape", "studio", "Barber shaking out a cape under triangle lights", 720, 920),
  photo("highlights-finish", "color", "Curly mullet with blonde highlights, finished", 720, 1100, "Cool ash blonde highlights"),
  photo("scissor-work", "haircuts", "Scissor work on dark textured hair", 720, 920),
  reel("reel-slick-back", "haircuts", "Slick back with low taper from every angle", "Slick back with a low taper, by Jay Santos"),
  photo("beard-line", "beard", "Beard being lined up with a trimmer", 720, 402),
  photo("door-monogram", "studio", "Members Only monogram on the studio door", 720, 920),
  photo("clipper-over-ear", "fades", "Clipper fade in progress over the ear", 720, 402),
  photo("mirror-reveal", "behind", "Client checking the finished cut in a mirror", 720, 920),
  reel("reel-cut-and-color", "color", "Cut and highlights from start to finish", "Cut and color, start to finish"),
  photo("slick-back-front", "haircuts", "Slick back haircut, front view by the window", 720, 1000, "Slick back with a low taper"),
  photo("beard-chair", "beard", "Client having his sideburns and beard detailed", 720, 920),
  photo("scissor-over-comb", "haircuts", "Scissor over comb cut", 720, 920),
  photo("wall-sign", "studio", "Members Only sign on the painted brick exterior", 720, 920),
  photo("finished-buzz", "fades", "Finished buzz fade", 720, 432),
  photo("highlights-profile", "color", "Highlighted textured top with a taper", 720, 1100, "Cool ash blonde highlights"),
  photo("focus", "artists", "Barber working on the back of a cut", 720, 920),
  photo("gold-trimmer", "fades", "Gold trimmer edging a buzz cut", 720, 400),
  photo("crown-detail", "artists", "Barber detailing the crown", 720, 920),
  photo("chair-tilt", "beard", "Client reclined for beard work", 720, 432),
  photo("christian-studio", "artists", "Christian Martinez in the studio", 720, 920, "Christian Martinez"),
  photo("arch-mirror", "studio", "Client in the chair in front of an arched mirror", 720, 432),
  photo("clipper-line", "fades", "Clipper work around the ear", 720, 920),
  photo("build-out", "behind", "The Midtown space during construction", 720, 900, "Midtown, during the build"),
  photo("studio-floor", "studio", "Studio floor with triangle lights and arched mirrors", 720, 920),
];
