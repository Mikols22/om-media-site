import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-march-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-march-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-march-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-march-2023",
  title: "A Navy-Accented Townhome — Doylestown",
  description:
    "Real estate photography of a townhome in Doylestown, PA, with crisp white rooms and navy accent walls, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-15",
      source: { system: "hdphotohub", siteId: 887264 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in March 2023.",
    "The photos show a front-stoop facade on a tree-lined street, a bright attic bedroom, a living room and bedroom with navy accent walls and a spacious lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with front steps in Doylestown"),
    image("main", "02-photo-02.jpg", "Tree-lined street in front of the home"),
    image("main", "03-photo-03.jpg", "Attic bedroom with a sloped ceiling"),
    image("main", "04-photo-04.jpg", "Rear of the home with a balcony"),
    image("main", "05-photo-05.jpg", "Living room with a navy accent wall"),
    image("main", "06-photo-06.jpg", "Bedroom with a navy accent wall and white bedding"),
    image("main", "07-photo-07.jpg", "Bathroom with a wood vanity"),
    image("main", "08-photo-08.jpg", "Lower level storage area with open joists"),
  ],
};
