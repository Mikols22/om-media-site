import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1010-addison-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1010-addison-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1010-addison-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1010-addison-st-philadelphia",
  title: "1010 Addison St, Philadelphia",
  description:
    "A brick townhouse on Addison Street in Washington Square West — a brick fireplace, a skylit landing, a patio, and the skyline close by.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-12",
      source: { system: "hdphotohub", siteId: 340522 },
    },
  ],

  address: "1010 Addison St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A trinity-style brick house on one of the city's prettiest small streets: a living room with an exposed-brick fireplace, a kitchen with an island, a skylit stair, a private patio, and the Center City skyline just blocks away.",
  ],

  images: [
    image("main", "01-street.jpg", "The house on its tree-lined lane"),
    image("main", "02-front.jpg", "The front door"),
    image("main", "03-living-room.jpg", "The living room and brick fireplace"),
    image("main", "04-skylights.jpg", "The skylit landing"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-bath.jpg", "The bath"),
    image("main", "08-patio.jpg", "The patio"),
    image("main", "09-skyline.jpg", "The skyline from above"),
  ],
};
