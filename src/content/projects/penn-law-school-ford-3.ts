import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/penn-law-school-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/penn-law-school-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/penn-law-school-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "penn-law-school-ford-3",
  title: "Penn Carey Law — Ford 3 Architects",
  description:
    "Architectural photography of renovated spaces at Penn Carey Law in Philadelphia, PA, designed by Ford 3 Architects and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-01",
      source: { system: "hdphotohub", siteId: 1110152 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed Penn Carey Law for Ford 3 Architects in September 2023.",
    "The photos show the brick building with its Penn Carey Law signage, carved wood entry doors, bright offices with large windows and a purple accent wall, and a kitchenette with a teal backsplash.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick building exterior with Penn Carey Law signage"),
    image("main", "02-photo-02.jpg", "Carved wooden doors in the building"),
    image("main", "03-photo-03.jpg", "Wood-panelled entrance with glass doors"),
    image("main", "04-photo-04.jpg", "Penn Carey Law lettering on a stone wall"),
    image("main", "05-photo-05.jpg", "Close-up of Penn Carey Law signage and crest"),
    image("main", "06-photo-06.jpg", "Office with a purple accent wall and large window"),
    image("main", "07-photo-07.jpg", "Office with a pink chair and window"),
    image("main", "08-photo-08.jpg", "Kitchenette with a teal backsplash and stainless appliances"),
  ],
};
