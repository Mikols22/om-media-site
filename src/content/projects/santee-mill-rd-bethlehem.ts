import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/santee-mill-rd-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/santee-mill-rd-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/santee-mill-rd-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "santee-mill-rd-bethlehem",
  title: "Santee Mill Rd, Bethlehem",
  description:
    "Real estate photography of a home with an in-ground pool and diving board on wooded acreage along Santee Mill Rd in Bethlehem, PA, listed by Petrina Unger and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-01",
      source: { system: "hdphotohub", siteId: 304415 },
    },
  ],

  address: "Santee Mill Rd, Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Bethlehem listing in July 2021. Aerial views show the house tucked into dense woods, with a large pool, patio and lawn surrounding it.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home surrounded by dense woods"),
    image("main", "02-photo-02.jpg", "Aerial view of the property and wooded hills"),
    image("main", "03-photo-03.jpg", "Aerial view across the treetops to the horizon"),
    image("main", "04-photo-04.jpg", "Home with a large in-ground pool and patio"),
    image("main", "05-photo-05.jpg", "Aerial view of the home and pool in the trees"),
    image("main", "06-photo-06.jpg", "Aerial view of the pool and rear of the house"),
    image("main", "07-photo-07.jpg", "Lawn and mature trees on the grounds"),
    image("main", "08-photo-08.jpg", "Pool with diving board and the rear of the home"),
  ],
};
