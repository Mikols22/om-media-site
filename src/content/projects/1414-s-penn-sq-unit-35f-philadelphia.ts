import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1414-s-penn-sq-unit-35f-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1414-s-penn-sq-unit-35f-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1414-s-penn-sq-unit-35f-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1414-s-penn-sq-unit-35f-philadelphia",
  title: "1414 S. Penn Sq., Unit 35F, Philadelphia",
  description:
    "A high-floor condominium at Penn Square — a mahogany kitchen, walls of glass and City Hall's tower right outside the window.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-01-05",
      source: { system: "hdphotohub", siteId: 192134 },
    },
  ],

  address: "1414 S. Penn Sq., Unit 35F, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Curt Bosson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An apartment thirty-odd floors up across from City Hall: an open kitchen in dark wood and stainless steel, a living room wrapped in glass, a marble primary bath, and a view straight onto the tower.",
  ],

  images: [
    image("main", "01-primary-bedroom.jpg", "The primary bedroom and view"),
    image("main", "02-living-room.jpg", "The living room and its windows"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-kitchen-island.jpg", "The island"),
    image("main", "05-dining.jpg", "The dining area"),
    image("main", "06-tower.jpg", "City Hall's tower from the window"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-city-hall.jpg", "City Hall across the square"),
  ],
};
