import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-w-old-gulph-rd-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-w-old-gulph-rd-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-w-old-gulph-rd-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-w-old-gulph-rd-gladwyne",
  title: "26 W Old Gulph Rd, Gladwyne",
  description:
    "A stone Normandy-style manor in Gladwyne behind its own gates — turrets, a glass-roofed great room, a library gallery and a spiral stair.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-16",
      source: { system: "hdphotohub", siteId: 2962787 },
    },
  ],

  address: "26 W Old Gulph Rd, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Houses like this are photographed for the drama they already have: the courtyard at dusk with every window lit, a great room under a glass roof, a library gallery, a spiral stair seen from above. The interiors are full of colour and collections, so each room is framed to read as one strong idea rather than a busy one.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at dusk from the courtyard"),
    image("main", "02-gates.jpg", "The entrance gates"),
    image("main", "03-front.jpg", "The stone front and its turrets"),
    image("main", "04-great-room.jpg", "The great room under a glass roof"),
    image("main", "05-music-room.jpg", "A music room behind arched windows"),
    image("main", "06-dining.jpg", "The dining room in red and green"),
    image("main", "07-kitchen.jpg", "The kitchen and island"),
    image("main", "08-family-room.jpg", "The family room"),
    image("main", "09-billiards.jpg", "The billiards room"),
    image("main", "10-cinema.jpg", "The home theater"),
    image("main", "11-spiral-stair.jpg", "A spiral stair from above"),
    image("main", "12-library.jpg", "The library gallery"),
  ],
};
