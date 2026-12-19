import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/black-white-kitchen-st-davids-village-handcrafted";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/black-white-kitchen-st-davids-village-handcrafted/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/black-white-kitchen-st-davids-village-handcrafted.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "black-white-kitchen-st-davids-village-handcrafted",
  title: "A Black-and-White Kitchen — St Davids",
  description:
    "A kitchen with a black range wall and white cabinetry in St Davids by Village Handcrafted Cabinetry.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-30",
      source: { system: "hdphotohub", siteId: 1648232 },
    },
  ],

  locality: "St Davids, PA",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "A strong contrast: a black range alcove set into white cabinetry, with a built-in dresser in the breakfast room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Black-and-White Kitchen — St Davids — photo 1"),
    image("main", "02-photo-02.jpg", "A Black-and-White Kitchen — St Davids — photo 2"),
    image("main", "03-photo-03.jpg", "A Black-and-White Kitchen — St Davids — photo 3"),
    image("main", "04-photo-04.jpg", "A Black-and-White Kitchen — St Davids — photo 4"),
    image("main", "05-photo-05.jpg", "A Black-and-White Kitchen — St Davids — photo 5"),
    image("main", "06-photo-06.jpg", "A Black-and-White Kitchen — St Davids — photo 6"),
    image("main", "07-photo-07.jpg", "A Black-and-White Kitchen — St Davids — photo 7"),
    image("main", "08-photo-08.jpg", "A Black-and-White Kitchen — St Davids — photo 8"),
  ],
};
