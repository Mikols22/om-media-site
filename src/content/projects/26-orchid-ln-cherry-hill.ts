import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-orchid-ln-cherry-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-orchid-ln-cherry-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-orchid-ln-cherry-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-orchid-ln-cherry-hill",
  title: "26 Orchid Ln, Cherry Hill",
  description:
    "Real estate photography of 26 Orchid Ln, a brick split-level with a rear deck in Cherry Hill, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-26",
      source: { system: "hdphotohub", siteId: 1562494 },
    },
  ],

  address: "26 Orchid Ln, Cherry Hill, NJ",
  locality: "Cherry Hill, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 26 Orchid Ln in June 2024.",
    "The photos show a brick split-level home, a living room with hardwood floors and modern seating, a kitchen with wood cabinets, cozy bedrooms and a large deck overlooking the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick split-level home under a blue sky"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and modern curved chairs"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a tile floor"),
    image("main", "04-photo-04.jpg", "Bedroom with a gray sofa and patterned rug"),
    image("main", "05-photo-05.jpg", "Bathroom with a white toilet and sink"),
    image("main", "06-photo-06.jpg", "Den with a TV and pink sofa"),
    image("main", "07-photo-07.jpg", "Large rear deck with white railings"),
    image("main", "08-photo-08.jpg", "Rear of the home and yard"),
  ],
};
