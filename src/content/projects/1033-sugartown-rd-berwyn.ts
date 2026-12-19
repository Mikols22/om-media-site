import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1033-sugartown-rd-berwyn";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1033-sugartown-rd-berwyn/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1033-sugartown-rd-berwyn.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1033-sugartown-rd-berwyn",
  title: "1033 Sugartown Rd, Berwyn",
  description:
    "A Tudor-style manor in Berwyn on open land — a great hall, a panelled library, an arched gallery and an indoor pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-05",
      source: { system: "hdphotohub", siteId: 2770386 },
    },
  ],

  address: "1033 Sugartown Rd, Berwyn, PA",
  locality: "Berwyn, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house of this size is understood from the air first, so the set opens there, in snow, with the house and its courtyards drawn on the white. Inside, the rooms are the craftsmanship: beamed ceilings, a library in carved oak, an arched gallery along the garden side, and an indoor pool under timber trusses. Each is shot wide enough to show its scale.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house in the snow from the air"),
    image("main", "02-aerial-front.jpg", "The house and courtyard from above"),
    image("main", "03-hall.jpg", "The great hall and stair"),
    image("main", "04-living-room.jpg", "The living room under timber beams"),
    image("main", "05-gallery.jpg", "The arched gallery"),
    image("main", "06-library.jpg", "The panelled library"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-family-room.jpg", "The family room"),
    image("main", "10-indoor-pool.jpg", "The indoor pool"),
    image("main", "11-billiards.jpg", "The billiards room"),
  ],
};
