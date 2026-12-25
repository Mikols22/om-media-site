import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-carversville-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-carversville-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-carversville-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-carversville-july-2023",
  title: "A Mid-Century Retreat with an Indoor Garden — Carversville",
  description:
    "Photography of a mid-century style home with beamed ceilings, a stone fireplace and an indoor garden atrium on a wooded lot in Carversville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-06",
      source: { system: "hdphotohub", siteId: 1041709 },
    },
  ],

  locality: "Carversville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Carversville home in July 2023.",
    "The photos show warm wood-beamed rooms with walls of glass, a stone fireplace, an indoor garden atrium, a tiled spa tub and aerial views of the house tucked into the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with wood cabinetry and beamed ceiling"),
    image("main", "02-photo-02.jpg", "Stone fireplace with windows to the garden"),
    image("main", "03-photo-03.jpg", "Kitchen with wood beams and windows to the trees"),
    image("main", "04-photo-04.jpg", "Indoor garden atrium with lush plants"),
    image("main", "05-photo-05.jpg", "Bathroom with tiled spa tub and green tile"),
    image("main", "06-photo-06.jpg", "Bedroom with beamed ceiling and stone wall"),
    image("main", "07-photo-07.jpg", "Home among tall trees seen from above"),
    image("main", "08-photo-08.jpg", "Aerial view of the house in the woods"),
  ],
};
