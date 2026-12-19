import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/226-w-rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/226-w-rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/226-w-rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "226-w-rittenhouse-square-philadelphia",
  title: "226 W Rittenhouse Square, Philadelphia",
  description:
    "226 W Rittenhouse Square in Philadelphia — listing photography for Caryn Black, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-14",
      source: { system: "hdphotohub", siteId: 659848 },
    },
  ],

  address: "226 W Rittenhouse Square, Philadelphia, PA",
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
    "Photographed for Caryn Black's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "226 W Rittenhouse Square, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "226 W Rittenhouse Square, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "226 W Rittenhouse Square, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "226 W Rittenhouse Square, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "226 W Rittenhouse Square, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "226 W Rittenhouse Square, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "226 W Rittenhouse Square, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "226 W Rittenhouse Square, Philadelphia — photo 8"),
  ],
};
