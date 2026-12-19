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
      label: "May 2021",
      date: "2021-05-23",
      source: { system: "hdphotohub", siteId: 276170 },
    },
    {
      id: "s262480",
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
    image("main", "01-photo-01.jpg", "1414 S. Penn Sq, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1414 S. Penn Sq, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1414 S. Penn Sq, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1414 S. Penn Sq, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1414 S. Penn Sq, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1414 S. Penn Sq, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1414 S. Penn Sq, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1414 S. Penn Sq, Philadelphia — photo 8"),
    image("s262480", "01-view.jpg", "The view at dusk"),
    image("s262480", "02-living-room.jpg", "The living room and its windows"),
    image("s262480", "03-kitchen.jpg", "The kitchen"),
    image("s262480", "04-dining.jpg", "The living room at dusk"),
    image("s262480", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("s262480", "06-bedroom.jpg", "A bedroom and City Hall"),
    image("s262480", "07-primary-bath.jpg", "The primary bath"),
    image("s262480", "08-terrace.jpg", "The terrace and City Hall"),
    image("s262480", "09-fitness.jpg", "The fitness centre"),
    image("s262480", "10-lounge.jpg", "The residents' lounge"),
  ],
};
