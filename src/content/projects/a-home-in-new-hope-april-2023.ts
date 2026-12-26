import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-april-2023",
  title: "A Historic Farmhouse with a Red Barn — New Hope",
  description:
    "Real estate photography of a white farmhouse with red shutters and a red barn in New Hope, PA, with wide-plank floors and exposed beams, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-13",
      source: { system: "hdphotohub", siteId: 916000 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope farmhouse in April 2023.",
    "The photos show a white facade with red shutters, a classic red barn, sunlit rooms with wood floors and deep-green trim, and a beamed room with original woodwork.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse with red shutters in New Hope"),
    image("main", "02-photo-02.jpg", "Red barn with a sliding door"),
    image("main", "03-photo-03.jpg", "Entry with a lantern sconce and green door"),
    image("main", "04-photo-04.jpg", "Empty living room with hardwood floors and green trim"),
    image("main", "05-photo-05.jpg", "Room with a fireplace and wood mantel"),
    image("main", "06-photo-06.jpg", "Beamed room with wood panelling and doors"),
    image("main", "07-photo-07.jpg", "Bright room with hardwood floors and green-trimmed windows"),
    image("main", "08-photo-08.jpg", "Wood staircase and doorway with original trim"),
  ],
};
