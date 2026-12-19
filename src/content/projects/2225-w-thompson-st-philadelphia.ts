import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2225-w-thompson-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2225-w-thompson-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2225-w-thompson-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2225-w-thompson-st-philadelphia",
  title: "2225 W Thompson St, Philadelphia",
  description:
    "A renovated rowhouse in North Philadelphia — two units, each with a new kitchen, subway-tiled baths and dark wood floors.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-17",
      source: { system: "hdphotohub", siteId: 743532 },
    },
  ],

  address: "2225 W Thompson St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A rowhouse brought back as two apartments: new white kitchens with sea-glass tile, dark-stained floors throughout, tiled baths and a private yard behind.",
  ],

  images: [
    image("main", "01-front.jpg", "The rowhouse on Thompson Street"),
    image("main", "02-entrance.jpg", "The front steps"),
    image("main", "03-living.jpg", "The open main floor"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-sink.jpg", "The sink and tile"),
    image("main", "06-second-kitchen.jpg", "The upstairs kitchen"),
    image("main", "07-living-2.jpg", "The upper unit's living room"),
    image("main", "08-bath.jpg", "A bath with subway tile"),
    image("main", "09-bedroom.jpg", "A bedroom"),
    image("main", "10-yard.jpg", "The yard"),
  ],
};
