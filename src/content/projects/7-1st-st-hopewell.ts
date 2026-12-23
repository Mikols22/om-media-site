import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-1st-st-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-1st-st-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-1st-st-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-1st-st-hopewell",
  title: "7 1st St, Hopewell",
  description:
    "Real estate photography of 7 1st St, a home with a vaulted great room and a white kitchen in Hopewell, NJ, listed by Ally Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-12",
      source: { system: "hdphotohub", siteId: 1327201 },
    },
  ],

  address: "7 1st St, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ally Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 1st St in March 2024.",
    "The photos show a home on a tree-lined street, a vaulted great room with a fireplace, sunny rooms with wood floors, a dining room with a chandelier, a marble-topped bath, a white kitchen and a stone-walled patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a tree-lined street"),
    image("main", "02-photo-02.jpg", "Vaulted great room with a fireplace and arched window"),
    image("main", "03-photo-03.jpg", "Room with wood floors and a wood stove"),
    image("main", "04-photo-04.jpg", "Bright lower-level room"),
    image("main", "05-photo-05.jpg", "Room with a chandelier and wood floors"),
    image("main", "06-photo-06.jpg", "Bathroom with a marble vanity"),
    image("main", "07-photo-07.jpg", "White kitchen with glass-front cabinets and a tile backsplash"),
    image("main", "08-photo-08.jpg", "Rear patio with a stone retaining wall"),
  ],
};
