import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2003-e-york-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2003-e-york-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2003-e-york-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2003-e-york-st-philadelphia",
  title: "2003 E York St, Philadelphia",
  description:
    "2003 E York St in Philadelphia — listing photography for Nina Furia, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-19",
      source: { system: "hdphotohub", siteId: 536635 },
    },
  ],

  address: "2003 E York St, Philadelphia, PA",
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
    "Photographed for Nina Furia's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2003 E York St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2003 E York St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2003 E York St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2003 E York St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2003 E York St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2003 E York St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2003 E York St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2003 E York St, Philadelphia — photo 8"),
  ],
};
