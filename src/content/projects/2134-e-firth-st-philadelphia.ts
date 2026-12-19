import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2134-e-firth-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2134-e-firth-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2134-e-firth-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2134-e-firth-st-philadelphia",
  title: "2134 E Firth St, Philadelphia",
  description:
    "A converted brick building in Kensington — a double-height living room, a steel stair, reclaimed-wood kitchen, a library level and a roof garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-09",
      source: { system: "hdphotohub", siteId: 285015 },
    },
  ],

  address: "2134 E Firth St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Doug Pearson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A one-off home made from an old brick building: a double-height living room with a gallery wall, a steel-and-timber stair, a kitchen in reclaimed wood and concrete, a lower-level library lined with books, and a planted roof garden.",
  ],

  images: [
    image("main", "01-street.jpg", "The house on Firth Street"),
    image("main", "02-door.jpg", "The front door"),
    image("main", "03-living-room.jpg", "The double-height living room"),
    image("main", "04-stair.jpg", "The steel stair"),
    image("main", "05-kitchen.jpg", "The kitchen and reclaimed wood"),
    image("main", "06-kitchen-island.jpg", "The kitchen island"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-roof-deck.jpg", "The roof garden"),
    image("main", "10-library.jpg", "The library"),
  ],
};
