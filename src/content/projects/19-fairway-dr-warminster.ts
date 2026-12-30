import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/19-fairway-dr-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/19-fairway-dr-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/19-fairway-dr-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "19-fairway-dr-warminster",
  title: "19 Fairway Dr, Warminster",
  description:
    "Real estate photography of 19 Fairway Dr, a stone-accented carriage home with vaulted ceilings and a fireplace in Warminster, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-04",
      source: { system: "hdphotohub", siteId: 387688 },
    },
  ],

  address: "19 Fairway Dr, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 19 Fairway Dr for Martin Millner in September 2021. The listing shows a carriage home with a stone gable and two-car garage, a vaulted living room with a fireplace, a white kitchen and a loft office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Carriage home with a stone gable and two-car garage"),
    image("main", "02-photo-02.jpg", "Dining area with pendant lights and a red front door"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and cream leather sofa"),
    image("main", "04-photo-04.jpg", "Bedroom with grey bedding and white closet doors"),
    image("main", "05-photo-05.jpg", "Walk-in closet with wire shelving"),
    image("main", "06-photo-06.jpg", "White kitchen with hardwood floors"),
    image("main", "07-photo-07.jpg", "Loft office with a desk and sofa"),
    image("main", "08-photo-08.jpg", "Storage room with shelving"),
  ],
};
