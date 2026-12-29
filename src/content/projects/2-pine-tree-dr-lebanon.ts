import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-pine-tree-dr-lebanon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-pine-tree-dr-lebanon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-pine-tree-dr-lebanon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-pine-tree-dr-lebanon",
  title: "2 Pine Tree Dr, Lebanon",
  description:
    "Real estate photography of 2 Pine Tree Dr, a yellow colonial with a cherry-wood kitchen, a vaulted living room and a large rear deck in Lebanon, NJ, listed by Devon LeCompte. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-22",
      source: { system: "hdphotohub", siteId: 507544 },
    },
  ],

  address: "2 Pine Tree Dr, Lebanon, NJ",
  locality: "Lebanon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2 Pine Tree Dr in March 2022.",
    "The photos show a foyer with a white staircase, a kitchen with cherry cabinets and glass-front uppers, a sunny living room with a grand piano and a wide deck set up for outdoor dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Yellow colonial on a broad lawn"),
    image("main", "02-photo-02.jpg", "Foyer with a white staircase and wood floors leading to the dining room"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, glass-front uppers and stainless appliances"),
    image("main", "04-photo-04.jpg", "Living room with leather sofas, a piano and large windows"),
    image("main", "05-photo-05.jpg", "Main bedroom with wood floors and windows on two sides"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and white bedding"),
    image("main", "07-photo-07.jpg", "Bathroom with a long vanity and mirror"),
    image("main", "08-photo-08.jpg", "Rear deck with patio furniture beside the yellow siding"),
  ],
};
