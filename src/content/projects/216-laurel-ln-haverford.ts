import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/216-laurel-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/216-laurel-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/216-laurel-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "216-laurel-ln-haverford",
  title: "216 Laurel Ln, Haverford",
  description:
    "A stone colonial under mature trees in Haverford — formal rooms, a primary suite with a fireplace, and a long pool across the lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-19",
      source: { system: "hdphotohub", siteId: 2532276 },
    },
  ],

  address: "216 Laurel Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic Main Line stone house, shot at dusk and by day. The lawn and the old trees are the frame for everything, and the long rectangular pool at the back is shown from the porch and from across the grass. Inside, the rooms are traditional and immaculate.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The stone house at dusk"),
    image("main", "02-pool-dusk.jpg", "The pool at dusk"),
    image("main", "03-front.jpg", "The stone front under its old trees"),
    image("main", "04-foyer.jpg", "The foyer and stair"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "09-pool.jpg", "The pool and lawn"),
    image("main", "10-porch.jpg", "The covered porch"),
  ],
};
