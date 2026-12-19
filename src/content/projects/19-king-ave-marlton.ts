import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-king-ave-marlton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-king-ave-marlton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-king-ave-marlton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-king-ave-marlton",
  title: "19 King Ave, Marlton",
  description:
    "19 King Ave in Marlton — listing photography for Juliana Martell, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-30",
      source: { system: "hdphotohub", siteId: 987371 },
    },
  ],

  address: "19 King Ave, Marlton, NJ",
  locality: "Marlton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "19 King Ave, Marlton — photo 1"),
    image("main", "02-photo-02.jpg", "19 King Ave, Marlton — photo 2"),
    image("main", "03-photo-03.jpg", "19 King Ave, Marlton — photo 3"),
    image("main", "04-photo-04.jpg", "19 King Ave, Marlton — photo 4"),
    image("main", "05-photo-05.jpg", "19 King Ave, Marlton — photo 5"),
    image("main", "06-photo-06.jpg", "19 King Ave, Marlton — photo 6"),
    image("main", "07-photo-07.jpg", "19 King Ave, Marlton — photo 7"),
    image("main", "08-photo-08.jpg", "19 King Ave, Marlton — photo 8"),
  ],
};
