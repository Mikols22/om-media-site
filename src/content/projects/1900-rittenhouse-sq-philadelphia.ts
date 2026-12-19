import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1900-rittenhouse-sq-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1900-rittenhouse-sq-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1900-rittenhouse-sq-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1900-rittenhouse-sq-philadelphia",
  title: "1900 Rittenhouse Sq, Philadelphia",
  description:
    "A pre-war apartment on Rittenhouse Square — beamed ceilings, a library, a grand dining room, and the square below every window.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-07-27",
      source: { system: "hdphotohub", siteId: 1047527 },
    },
  ],

  address: "1900 Rittenhouse Sq, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Patricia Royston",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic pre-war apartment in one of the city's best buildings, with Rittenhouse Square across the street. Inside: tall beamed ceilings, a living room full of light, a library and a dining room big enough for a dinner party.",
  ],

  images: [
    image("main", "01-building.jpg", "The building on Rittenhouse Square"),
    image("main", "02-square.jpg", "Rittenhouse Square across the street"),
    image("main", "03-lobby.jpg", "The lobby"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-library.jpg", "The library"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-bedroom.jpg", "The primary bedroom"),
    image("main", "09-view.jpg", "The view over the square"),
  ],
};
