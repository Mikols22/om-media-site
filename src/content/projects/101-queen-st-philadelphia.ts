import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/101-queen-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/101-queen-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/101-queen-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "101-queen-st-philadelphia",
  title: "101 Queen St, Philadelphia",
  description:
    "Real estate photography of 101 Queen St, a brick townhome with a brick fireplace and maple kitchen in Philadelphia, PA, listed by Melanie Stecura.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-27",
      source: { system: "hdphotohub", siteId: 255378 },
    },
  ],

  address: "101 Queen St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 101 Queen St in Philadelphia in April 2021.",
    "A brick facade with a tall front door, a maple kitchen with a red backsplash, a brick fireplace and a private parking courtyard stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome entrance with steps"),
    image("main", "02-photo-02.jpg", "Kitchen with maple cabinets and a red backsplash"),
    image("main", "03-photo-03.jpg", "Brick fireplace with a lit fire"),
    image("main", "04-photo-04.jpg", "Kitchen with maple cabinets and white appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and closet"),
    image("main", "06-photo-06.jpg", "Bedroom with a dark wood bed and dresser"),
    image("main", "07-photo-07.jpg", "Private parking courtyard beside the building"),
    image("main", "08-photo-08.jpg", "Brick townhome on a tree-lined corner"),
  ],
};
