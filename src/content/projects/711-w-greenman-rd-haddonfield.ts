import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/711-w-greenman-rd-haddonfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/711-w-greenman-rd-haddonfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/711-w-greenman-rd-haddonfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "711-w-greenman-rd-haddonfield",
  title: "711 W Greenman Rd, Haddonfield",
  description:
    "711 W Greenman Rd in Haddonfield — listing photography for Caryn Black, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1133766 },
    },
  ],

  address: "711 W Greenman Rd, Haddonfield, NJ",
  locality: "Haddonfield, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "711 W Greenman Rd, Haddonfield — photo 1"),
    image("main", "02-photo-02.jpg", "711 W Greenman Rd, Haddonfield — photo 2"),
    image("main", "03-photo-03.jpg", "711 W Greenman Rd, Haddonfield — photo 3"),
    image("main", "04-photo-04.jpg", "711 W Greenman Rd, Haddonfield — photo 4"),
    image("main", "05-photo-05.jpg", "711 W Greenman Rd, Haddonfield — photo 5"),
    image("main", "06-photo-06.jpg", "711 W Greenman Rd, Haddonfield — photo 6"),
    image("main", "07-photo-07.jpg", "711 W Greenman Rd, Haddonfield — photo 7"),
    image("main", "08-photo-08.jpg", "711 W Greenman Rd, Haddonfield — photo 8"),
  ],
};
