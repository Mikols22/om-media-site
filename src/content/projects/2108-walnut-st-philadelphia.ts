import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2108-walnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2108-walnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2108-walnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2108-walnut-st-philadelphia",
  title: "2108 Walnut St, Philadelphia",
  description:
    "2108 Walnut St in Philadelphia — listing photography for Valerie Patterson, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-05",
      source: { system: "hdphotohub", siteId: 919724 },
    },
    {
      id: "s766933",
      label: "November 2022",
      date: "2022-11-02",
      source: { system: "hdphotohub", siteId: 766933 },
    },
  ],

  address: "2108 Walnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Valerie Patterson's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2108 Walnut St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2108 Walnut St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2108 Walnut St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2108 Walnut St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2108 Walnut St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2108 Walnut St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2108 Walnut St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2108 Walnut St, Philadelphia — photo 8"),
    image("s766933", "01-photo-01.jpg", "2108 Walnut St, Philadelphia — photo 1"),
    image("s766933", "02-photo-02.jpg", "2108 Walnut St, Philadelphia — photo 2"),
    image("s766933", "03-photo-03.jpg", "2108 Walnut St, Philadelphia — photo 3"),
    image("s766933", "04-photo-04.jpg", "2108 Walnut St, Philadelphia — photo 4"),
    image("s766933", "05-photo-05.jpg", "2108 Walnut St, Philadelphia — photo 5"),
    image("s766933", "06-photo-06.jpg", "2108 Walnut St, Philadelphia — photo 6"),
    image("s766933", "07-photo-07.jpg", "2108 Walnut St, Philadelphia — photo 7"),
    image("s766933", "08-photo-08.jpg", "2108 Walnut St, Philadelphia — photo 8"),
  ],
};
