import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/525-lincoln-ave-willow-grove";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/525-lincoln-ave-willow-grove/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/525-lincoln-ave-willow-grove.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "525-lincoln-ave-willow-grove",
  title: "525 Lincoln Ave, Willow Grove",
  description:
    "Real estate photography of 525 Lincoln Ave, a stone-and-stucco bungalow with original wood trim and a big tree-shaded lawn in Willow Grove, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-27",
      source: { system: "hdphotohub", siteId: 1150703 },
    },
  ],

  address: "525 Lincoln Ave, Willow Grove, PA",
  locality: "Willow Grove, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 525 Lincoln Ave in September 2023.",
    "The photos show a bungalow with a stone front porch, a sweeping lawn under mature trees, rooms with warm original wood trim and hardwood floors, a white kitchen and a bathroom with a tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bungalow with a stone front porch and green lawn"),
    image("main", "02-photo-02.jpg", "Side view of the home among tall trees"),
    image("main", "03-photo-03.jpg", "Large backyard lawn shaded by mature trees"),
    image("main", "04-photo-04.jpg", "Room with original wood trim, hardwood floors and sliding doors"),
    image("main", "05-photo-05.jpg", "White kitchen with stainless appliances and wood-trimmed doorway"),
    image("main", "06-photo-06.jpg", "Attic room with angled ceilings and a round window"),
    image("main", "07-photo-07.jpg", "Bathroom with a tub, curtain and white vanity"),
    image("main", "08-photo-08.jpg", "Bedroom with a radiator and wood-trimmed window"),
  ],
};
