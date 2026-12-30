import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-morristown-october-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-morristown-october-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-morristown-october-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-morristown-october-2021",
  title: "A Welcoming Cape with a Garden — Morristown",
  description:
    "Photography of a cape-style home with an open living room and a private backyard garden in Morristown, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-05",
      source: { system: "hdphotohub", siteId: 383541 },
    },
  ],

  locality: "Morristown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Morristown home in October 2021. The photos show a white cape on a leafy street, a sunny living room with hardwood floors, a kitchen with a breakfast nook and a fenced backyard with a patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape-style home with front steps and an evergreen"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a sectional"),
    image("main", "03-photo-03.jpg", "Living room with a mounted TV and staircase"),
    image("main", "04-photo-04.jpg", "Breakfast nook with a wood table and green walls"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "06-photo-06.jpg", "Bedroom with striped bedding and wood closet doors"),
    image("main", "07-photo-07.jpg", "Lower level with a staircase and an American flag"),
    image("main", "08-photo-08.jpg", "Backyard lawn with a patio and trees"),
  ],
};
