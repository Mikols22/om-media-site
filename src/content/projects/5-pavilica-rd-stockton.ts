import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-pavilica-rd-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-pavilica-rd-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-pavilica-rd-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-pavilica-rd-stockton",
  title: "5 Pavilica Rd, Stockton",
  description:
    "A mid-century modern house on a hilltop in Stockton — glass walls, warm wood, a long pool and a pergola over the view.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-03",
      source: { system: "hdphotohub", siteId: 1133408 },
    },
  ],

  address: "5 Pavilica Rd, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic mid-century house set on a hill with views over the Hunterdon countryside. Inside, wood ceilings, glass on every side and a wood stove; outside, a long pool and a pergola with an outdoor kitchen. Shot at dusk and by day.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The mid-century house and pool at dusk"),
    image("main", "02-pool-dusk.jpg", "The pool and the house at dusk"),
    image("main", "03-countryside.jpg", "The countryside around the house"),
    image("main", "04-pool-overhead.jpg", "The pool from directly above"),
    image("main", "05-pergola.jpg", "The pergola and outdoor kitchen"),
    image("main", "06-dining.jpg", "The outdoor dining table"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-living-room.jpg", "The living room"),
    image("main", "09-wood-stove.jpg", "The wood stove and window wall"),
    image("main", "10-bedroom.jpg", "A bedroom over the fields"),
  ],
};
