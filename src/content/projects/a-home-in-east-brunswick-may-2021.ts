import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-east-brunswick-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-east-brunswick-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-east-brunswick-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-east-brunswick-may-2021",
  title: "A Red Ranch Home on a Leafy Lot — East Brunswick",
  description:
    "Photography of a red-sided ranch home with wood-panelled rooms, a built-in office and landscaped yard in East Brunswick, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-29",
      source: { system: "hdphotohub", siteId: 282604 },
    },
  ],

  locality: "East Brunswick, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this East Brunswick home in May 2021.",
    "Red clapboard siding, a wood-panelled family room with a ceiling fan, a built-in office wall and a leafy yard stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red ranch home behind a green lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Living room with a large window and carpet"),
    image("main", "03-photo-03.jpg", "Office with built-in wood cabinets and desk"),
    image("main", "04-photo-04.jpg", "Wood-panelled family room with a ceiling fan and large windows"),
    image("main", "05-photo-05.jpg", "Basement workshop with shelving and tools"),
    image("main", "06-photo-06.jpg", "Bathroom with blue tile and a wood-framed mirror"),
    image("main", "07-photo-07.jpg", "Side yard with red siding and trees"),
    image("main", "08-photo-08.jpg", "Red-sided home with shrubs and flowering plants"),
  ],
};
