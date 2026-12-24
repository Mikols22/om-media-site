import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-july-2023",
  title: "A Bright Corner Townhome — Philadelphia",
  description:
    "Photography of a brick corner townhome with bright, airy interiors and a farmhouse dining table in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-28",
      source: { system: "hdphotohub", siteId: 1067397 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in July 2023.",
    "The photos show the brick townhome on a leafy corner at sunset, a bright living room, a white kitchen with a breakfast bar, a dining room with a farmhouse table, airy bedrooms and a hexagon-tile detail.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick corner townhome at sunset"),
    image("main", "02-photo-02.jpg", "Brick townhome on a leafy street corner"),
    image("main", "03-photo-03.jpg", "Bright living room with large windows"),
    image("main", "04-photo-04.jpg", "White kitchen with a breakfast bar and stools"),
    image("main", "05-photo-05.jpg", "Dining room with a farmhouse table"),
    image("main", "06-photo-06.jpg", "Bedroom with grey bedding and patterned rug"),
    image("main", "07-photo-07.jpg", "Bedroom with a white bed and large windows"),
    image("main", "08-photo-08.jpg", "Hexagon tile floor detail"),
  ],
};
