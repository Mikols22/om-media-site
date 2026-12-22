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
    "Interior photography of a black-and-white kitchen in St Davids, PA, by Village Handcrafted Cabinetry, with a black range wall, white cabinetry and brass hardware, photographed by OM Media.",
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
    "OM Media photographed this St Davids kitchen for Village Handcrafted Cabinetry in August 2024.",
    "The photos highlight a dramatic black range wall against crisp white cabinetry, brass pulls, a black glass-front hutch, a breakfast nook and serene white bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with wood floors and a view toward a black range wall"),
    image("main", "02-photo-02.jpg", "White cabinetry and countertop beside a bright window"),
    image("main", "03-photo-03.jpg", "Black range wall with a stainless range and white counters"),
    image("main", "04-photo-04.jpg", "Close-up of a brass cabinet pull on black cabinetry"),
    image("main", "05-photo-05.jpg", "Breakfast nook with a round table and black cabinetry"),
    image("main", "06-photo-06.jpg", "Black glass-front hutch with arched trim"),
    image("main", "07-photo-07.jpg", "White bedroom with soft bedding and a nightstand"),
    image("main", "08-photo-08.jpg", "White bed with crisp linens and a paneled wall"),
  ],
};
