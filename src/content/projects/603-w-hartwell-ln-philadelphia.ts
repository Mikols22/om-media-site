import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/603-w-hartwell-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/603-w-hartwell-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/603-w-hartwell-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "603-w-hartwell-ln-philadelphia",
  title: "603 W Hartwell Ln, Philadelphia",
  description:
    "Real estate photography of 603 W Hartwell Ln, a stone estate with a library living room and wooded grounds in Philadelphia, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-19",
      source: { system: "hdphotohub", siteId: 1087264 },
    },
  ],

  address: "603 W Hartwell Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 603 W Hartwell Ln in August 2023.",
    "The photos show aerial views of the stone estate among mature trees, a mudroom with a black-and-white floor, a living room with built-in bookshelves, a checkerboard-floored stair hall, a walk-in closet, a navy bedroom and a stone garden cottage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the stone estate among mature trees"),
    image("main", "02-photo-02.jpg", "Mudroom with built-in cabinets and a black-and-white floor"),
    image("main", "03-photo-03.jpg", "Living room with built-in bookshelves and blue armchairs"),
    image("main", "04-photo-04.jpg", "Stair hall with a checkerboard floor and colourful art"),
    image("main", "05-photo-05.jpg", "Walk-in closet with hanging clothes"),
    image("main", "06-photo-06.jpg", "Bedroom with navy walls and a patterned rug"),
    image("main", "07-photo-07.jpg", "Stone garden cottage among greenery"),
    image("main", "08-photo-08.jpg", "Aerial view of the estate at dusk"),
  ],
};
