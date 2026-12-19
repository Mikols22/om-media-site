import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayfront-house-avalon-outside-interiors-navy";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayfront-house-avalon-outside-interiors-navy/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayfront-house-avalon-outside-interiors-navy.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayfront-house-avalon-outside-interiors-navy",
  title: "A Bayfront House in Navy — Avalon",
  description:
    "Interiors by Outside Interiors in a bayfront house in Avalon — navy and white, cane bistro chairs, and the design team at work on the deck.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-10-14",
      source: { system: "hdphotohub", siteId: 353488 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Brand photography", "Lifestyle photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "The house opens onto the bay, and the scheme is crisp navy and white — a navy kitchen with cane bistro stools, blue velvet in the family room, a stair photographed straight down its square well. The opening frame is the pool deck at sunset with the bay going pink, which is the house's best moment.",
    "Part of the day was shot for the firm itself, with the designers styling a table, opening wine on the deck and together on the sofa, so the studio has portraits in its own work.",
  ],

  images: [
    image("main", "01-sunset.jpg", "The pool deck at sunset over the bay"),
    image("main", "02-front.jpg", "The house from the street"),
    image("main", "03-kitchen.jpg", "The navy kitchen and its cane stools"),
    image("main", "04-dining.jpg", "The dining table facing the water"),
    image("main", "05-family-room.jpg", "The family room in blue"),
    image("main", "06-stair.jpg", "The stair from above"),
    image("main", "07-deck.jpg", "The covered deck over the bay"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-bath.jpg", "A freestanding tub"),
    image("main", "10-team.jpg", "The design team in the living room"),
  ],
};
