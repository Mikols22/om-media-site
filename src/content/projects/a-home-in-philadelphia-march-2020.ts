import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-march-2020";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-march-2020/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-march-2020.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-march-2020",
  title: "A Moody Designer High-Rise Condo — Philadelphia",
  description:
    "Photography of a high-rise condo with dramatic black walls, crystal chandeliers and city views in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2020",
      date: "2020-03-06",
      source: { system: "hdphotohub", siteId: 221830 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia condo in March 2020.",
    "The photos show a living room with black walls, crystal chandeliers and bold artwork, tall windows with city views and a bright bedroom with coral prints.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with black walls, crystal chandelier and bold art"),
    image("main", "02-photo-02.jpg", "Living and dining area with city views"),
    image("main", "03-photo-03.jpg", "Seating area with crystal chandelier"),
    image("main", "04-photo-04.jpg", "White sofa beneath a large abstract painting"),
    image("main", "05-photo-05.jpg", "Tall window looking toward city buildings"),
    image("main", "06-photo-06.jpg", "Bedroom with coral prints and a window view"),
    image("main", "07-photo-07.jpg", "Built-in desk nook with a blue chair"),
    image("main", "08-photo-08.jpg", "Entry with a round mirror and black walls"),
  ],
};
