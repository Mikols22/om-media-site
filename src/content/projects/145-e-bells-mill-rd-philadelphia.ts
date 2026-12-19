import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/145-e-bells-mill-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/145-e-bells-mill-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/145-e-bells-mill-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "145-e-bells-mill-rd-philadelphia",
  title: "145 E Bells Mill Rd, Philadelphia",
  description:
    "A contemporary in Chestnut Hill with a spiral stair, rooms full of art and light, and a walled garden with a long stone pergola.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-01-10",
      source: { system: "hdphotohub", siteId: 449109 },
    },
  ],

  address: "145 E Bells Mill Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A white, art-filled house built around a sweeping spiral stair. Rooms open to the garden through French doors, and the grounds hold a walled courtyard and a long stone-columned pergola.",
  ],

  images: [
    image("main", "01-entrance.jpg", "The curved entrance"),
    image("main", "02-foyer.jpg", "The foyer and spiral stair"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-sunroom.jpg", "The sunroom"),
    image("main", "08-family-room.jpg", "The family room and fireplace"),
    image("main", "09-pergola.jpg", "The pergola garden"),
    image("main", "10-garden.jpg", "The walled garden"),
  ],
};
