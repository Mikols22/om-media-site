import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-october-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-october-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-october-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-october-2023",
  title: "A Historic Stone Farmhouse — Stockton",
  description:
    "Photography of a historic stone farmhouse with a barn, stone cottage and rolling countryside views in Stockton, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-02",
      source: { system: "hdphotohub", siteId: 903803 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton property in October 2023.",
    "The photos show a fieldstone farmhouse and barn, a small stone cottage, a living room with a fireplace, a bright bathroom, a study and aerial views over the surrounding hills.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Barn with a stone base and wooden doors"),
    image("main", "02-photo-02.jpg", "Fieldstone farmhouse with stone steps and a patio"),
    image("main", "03-photo-03.jpg", "Small stone cottage among trees"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and blue sofa"),
    image("main", "05-photo-05.jpg", "Bathroom with a tub and skylight"),
    image("main", "06-photo-06.jpg", "Study with a desk and wood floors"),
    image("main", "07-photo-07.jpg", "Aerial view of the property and surrounding woods"),
    image("main", "08-photo-08.jpg", "Aerial view of rolling countryside and farmland"),
  ],
};
