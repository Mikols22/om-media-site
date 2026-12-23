import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/townhouse-holland-cre";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/townhouse-holland-cre/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/townhouse-holland-cre.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "townhouse-holland-cre",
  title: "A Bright, Refreshed Townhouse — Holland",
  description:
    "Photography of a renovated townhouse in Holland, PA, by CRE Development, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-21",
      source: { system: "hdphotohub", siteId: 1367248 },
    },
  ],

  locality: "Holland, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "CRE Development",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this CRE Development townhouse in March 2024.",
    "The photos show a front porch, an open living and dining area with wood floors, a white staircase, a cozy bedroom, bright closets and baths and a fenced rear patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhouse with a covered front porch"),
    image("main", "02-photo-02.jpg", "Living and dining area with wood floors"),
    image("main", "03-photo-03.jpg", "Living room with a gray sectional and dining table"),
    image("main", "04-photo-04.jpg", "White staircase beside the living room"),
    image("main", "05-photo-05.jpg", "Bedroom with a plaid comforter"),
    image("main", "06-photo-06.jpg", "Room with white closet doors and a bright window"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity"),
    image("main", "08-photo-08.jpg", "Rear of the townhouse with a fenced patio"),
  ],
};
