import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/465-cafferty-road-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/465-cafferty-road-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/465-cafferty-road-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "465-cafferty-road-pipersville",
  title: "465 Cafferty Road, Pipersville",
  description:
    "A Tuscan-style villa in Pipersville — reclaimed beams, herringbone brick floors, arched passages and stone terraces around a cobbled court.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-04-26",
      source: { system: "hdphotohub", siteId: 253094 },
    },
  ],

  address: "465 Cafferty Road, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nancy Bousum",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house built to feel centuries old: plaster walls, reclaimed timber ceilings, herringbone brick floors and arched doorways, a kitchen built around a brick hearth, and broad stone terraces with a pavilion, all around a cobbled motor court.",
  ],

  images: [
    image("main", "01-front.jpg", "The villa and its cobbled court"),
    image("main", "02-entrance.jpg", "The arched entrance"),
    image("main", "03-living-room.jpg", "The beamed living room"),
    image("main", "04-kitchen.jpg", "The kitchen and its brick hearth"),
    image("main", "05-kitchen-island.jpg", "The kitchen island"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-library.jpg", "The library"),
    image("main", "08-hall.jpg", "The brick-floored hall"),
    image("main", "09-pavilion.jpg", "The terrace pavilion"),
    image("main", "10-primary-bedroom.jpg", "The primary bedroom"),
  ],
};
