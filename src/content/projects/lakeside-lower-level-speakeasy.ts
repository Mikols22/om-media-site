import type { Project } from "@/content/projects/types";

/**
 * Facts and prose here come from the published Journal post on the same
 * shoot — Oscar's own account of the day. Nothing is invented: no date (the
 * post date is a publication date, not when we shot), no outcome claims.
 */
const BLOG = "/images/blog/a-speakeasy-downstairs-lakeside-custom-homes-renovation";

export const project: Project = {
  slug: "lakeside-lower-level-speakeasy",
  title: "Doylestown Lower-Level Speakeasy — Lakeside Custom Homes",
  description:
    "A Doylestown lower level remodeled into a speakeasy-style lounge — stone waterfall bar, linear fireplace, and a homeowner testimonial filmed on site for Lakeside Custom Homes.",
  type: "Commercial",
  // Built by hand from the Journal post, before the importer existed.
  shoots: [{ id: "build", source: { system: "manual" } }],
  locality: "Doylestown, PA",
  industries: ["interior-design", "commercial"],
  services: ["Interior photography", "Testimonial video"],
  credits: [
    {
      name: "Lakeside Custom Homes & Renovations",
      role: "Builder",
    },
  ],
  intro: [
    "A lower level in Doylestown, Pennsylvania, remodeled into something closer to a private club than a basement. We spent a day in the finished space photographing it and filming the homeowners talking about the renovation.",
    "The wet bar anchors the room, built around a stone waterfall island where the slab turns the corner and runs to the floor. Glass-front cabinetry keeps the glassware on display — a decision that only works if the millwork and the lighting are both right.",
    "The finishes are where the character lives: paneled walls, warm wood tones, and a moody palette throughout. Most lower levels get fought with, lit as brightly as possible to pretend they aren't below grade. This one leans into it instead.",
  ],
  images: [
    {
      src: `${BLOG}/01-Screenshot-2026-11-14-at-9.53.48-AM.jpg`,
      alt: "Lower-level wet bar with a stone waterfall island and glass-front cabinetry in a Doylestown, PA home",
    },
    {
      src: `${BLOG}/02-Screenshot-2026-11-14-at-9.55.09-AM.jpg`,
      alt: "Custom built-ins framing a linear fireplace in the finished lower level",
    },
    {
      src: `${BLOG}/03-Screenshot-2026-11-14-at-9.57.38-AM.jpg`,
      alt: "Paneled walls and warm wood tones in the speakeasy-inspired lower level",
    },
  ],
  videos: [
    {
      title: "Luxury lower level remodel — wine room, music room and more",
      youTubeId: "E_bpmg51j4A",
      orientation: "landscape",
    },
    {
      title: "Homeowners share their lower level remodel experience",
      youTubeId: "1DIrcJxS430",
      orientation: "landscape",
    },
  ],
  featured: true,
};
