import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-august-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-august-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-august-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-august-2023",
  title: "A Classic Porch-Front Rowhome — Philadelphia",
  description:
    "Photography of a classic porch-front rowhome with bright rooms and a garden patio in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-22",
      source: { system: "hdphotohub", siteId: 1105374 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in August 2023.",
    "The photos show a brick rowhome with a covered front porch, bright rooms with fresh white walls and tile floors, a kitchen with wood cabinets, a finished lower level and a backyard garden patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome with a covered front porch"),
    image("main", "02-photo-02.jpg", "Front porch with green railings looking onto the street"),
    image("main", "03-photo-03.jpg", "Room with a staircase and tile floors"),
    image("main", "04-photo-04.jpg", "Bright hallway with white walls"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and a white range"),
    image("main", "06-photo-06.jpg", "Bedroom with white closet doors"),
    image("main", "07-photo-07.jpg", "Lower level with tile floors and a staircase"),
    image("main", "08-photo-08.jpg", "Backyard garden patio with a table"),
  ],
};
