import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/970-providence-rd-newtown-square";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/970-providence-rd-newtown-square/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/970-providence-rd-newtown-square.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "970-providence-rd-newtown-square",
  title: "970 Providence Rd, Newtown Square",
  description:
    "Real estate photography of 970 Providence Rd, a home on open grounds with mature trees in Newtown Square, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-29",
      source: { system: "hdphotohub", siteId: 903805 },
    },
  ],

  address: "970 Providence Rd, Newtown Square, PA",
  locality: "Newtown Square, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 970 Providence Rd in March 2023.",
    "The listing shows a home set on a broad lawn with mature trees, a living room with a fireplace, a white kitchen and bright rooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a broad lawn with mature trees in Newtown Square"),
    image("main", "02-photo-02.jpg", "Driveway leading to the home and garage"),
    image("main", "03-photo-03.jpg", "Home seen across the open grounds"),
    image("main", "04-photo-04.jpg", "Living room with hardwood floors and a fireplace"),
    image("main", "05-photo-05.jpg", "White kitchen with stainless-steel appliances"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and window"),
    image("main", "07-photo-07.jpg", "Room with hardwood floors and a storage closet"),
    image("main", "08-photo-08.jpg", "Bright empty room with hardwood floors"),
  ],
};
