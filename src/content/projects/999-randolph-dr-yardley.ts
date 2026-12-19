import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/999-randolph-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/999-randolph-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/999-randolph-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "999-randolph-dr-yardley",
  title: "999 Randolph Dr, Yardley",
  description:
    "A colonial in Yardley with a stone fireplace in the family room, a screened sunroom, and a paver patio with seating walls shot at twilight.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-16",
      source: { system: "hdphotohub", siteId: 345666 },
    },
  ],

  address: "999 Randolph Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A well-kept family house shot from sunrise to dusk: a cherry kitchen opening to the family room and its stone fireplace, a screened porch on the garden, and a patio with curved seating walls lit up at twilight.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The colonial at dusk"),
    image("main", "02-aerial.jpg", "The house and neighbourhood from the air"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The family room and stone fireplace"),
    image("main", "07-sunroom.jpg", "The screened sunroom"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-patio-dusk.jpg", "The patio at twilight"),
    image("main", "10-garden.jpg", "The garden walls"),
  ],
};
