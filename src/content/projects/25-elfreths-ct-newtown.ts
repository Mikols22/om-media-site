import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/25-elfreths-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/25-elfreths-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/25-elfreths-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "25-elfreths-ct-newtown",
  title: "25 Elfreths Ct, Newtown",
  description:
    "A brick townhouse in Newtown with a two-storey family room, a kitchen with a big island, a dressing room and a patio on open lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-24",
      source: { system: "hdphotohub", siteId: 297737 },
    },
  ],

  address: "25 Elfreths Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A carriage-style brick townhouse with formal rooms in deep plum, an open kitchen with a long island, a two-storey family room full of light, and a patio looking over the common lawn.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick townhouse"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-great-room.jpg", "The two-storey family room"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-closet.jpg", "The dressing room"),
    image("main", "08-patio.jpg", "The patio"),
  ],
};
