import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-palmyra-october-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-palmyra-october-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-palmyra-october-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-palmyra-october-2023",
  title: "A Charming Porch-Front Foursquare — Palmyra",
  description:
    "Photography of a classic porch-front home with warm wood floors and a vaulted attic room in Palmyra, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-25",
      source: { system: "hdphotohub", siteId: 1185067 },
    },
  ],

  locality: "Palmyra, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Palmyra home in October 2023.",
    "The photos show a wraparound front porch, a living room with a fireplace and patterned rug, a wood kitchen with a checkerboard floor, a vaulted wood-panelled attic room and a screened backyard porch.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a classic foursquare home with a wide covered front porch and shrubs"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace, wood floors and a colourful patterned rug"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, a breakfast bar and a checkerboard floor"),
    image("main", "04-photo-04.jpg", "Bathroom with a white shower curtain and soft green walls"),
    image("main", "05-photo-05.jpg", "Bedroom with a wooden bed frame, dresser and patterned rug"),
    image("main", "06-photo-06.jpg", "Attic room under a vaulted wood-panelled ceiling"),
    image("main", "07-photo-07.jpg", "Backyard patio under a wooden pergola"),
    image("main", "08-photo-08.jpg", "Screened porch in the backyard surrounded by trees"),
  ],
};
