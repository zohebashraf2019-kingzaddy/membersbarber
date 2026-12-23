export type AnnouncementStatus = "coming-soon" | "opening-soon" | "now-open";

/**
 * Midtown announcement: the bar at the top of the site and the homepage section.
 * Change `status` to "coming-soon", "opening-soon" or "now-open". Set `enabled` to false to hide the bar.
 */
export const announcement = {
  enabled: true,
  status: "now-open" as AnnouncementStatus,
  bar: {
    "coming-soon": "Coming soon: our new space in Midtown Reno",
    "opening-soon": "Opening soon: our new space in Midtown Reno",
    "now-open": "Now open: our new space in Midtown Reno",
  } satisfies Record<AnnouncementStatus, string>,
  label: {
    "coming-soon": "Coming soon",
    "opening-soon": "Opening soon",
    "now-open": "Now open",
  } satisfies Record<AnnouncementStatus, string>,
  headline: ["A new space.", "A new chapter.", "The same standard."],
  body: [
    "Members Only Hair Studio is entering an exciting new chapter in Midtown Reno. Our new space represents more than a location. It reflects our commitment to our clients, our artists and the community that continues to support us.",
    "To everyone who has sat in our chairs, referred a friend and believed in our vision, thank you.",
  ],
  closing: "The best is yet to come.",
};
