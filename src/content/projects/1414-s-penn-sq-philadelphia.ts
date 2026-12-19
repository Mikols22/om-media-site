import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1414-s-penn-sq-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1414-s-penn-sq-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1414-s-penn-sq-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1414-s-penn-sq-philadelphia",
  title: "1414 S. Penn Sq, Philadelphia",
  description:
    "A condominium at Penn Square facing City Hall — floor-to-ceiling glass, a dark-wood kitchen, marble baths and a residents' terrace beside City Hall's tower.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-05-08",
      source: { system: "hdphotohub", siteId: 262480 },
    },
  ],

  address: "1414 S. Penn Sq, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katerina Dimitriadis",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A high-floor residence right on City Hall, shot through dusk: glass walls over Center City, a dark-wood and granite kitchen, a marble bath, and the building's terrace, lounge and gym looking straight at the tower.",
  ],

  images: [
    image("main", "01-view.jpg", "The view at dusk"),
    image("main", "02-living-room.jpg", "The living room and its windows"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-dining.jpg", "The living room at dusk"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-bedroom.jpg", "A bedroom and City Hall"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-terrace.jpg", "The terrace and City Hall"),
    image("main", "09-fitness.jpg", "The fitness centre"),
    image("main", "10-lounge.jpg", "The residents' lounge"),
  ],
};
