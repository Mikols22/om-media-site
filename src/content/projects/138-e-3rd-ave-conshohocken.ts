import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/138-e-3rd-ave-conshohocken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/138-e-3rd-ave-conshohocken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/138-e-3rd-ave-conshohocken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "138-e-3rd-ave-conshohocken",
  title: "138 E 3rd Ave, Conshohocken",
  description:
    "Real estate photography of 138 E 3rd Ave, a hillside rowhome with an exposed brick kitchen and covered patio in Conshohocken, PA, listed by Ryan Cortez.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-03",
      source: { system: "hdphotohub", siteId: 256862 },
    },
  ],

  address: "138 E 3rd Ave, Conshohocken, PA",
  locality: "Conshohocken, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 138 E 3rd Ave in Conshohocken in May 2021.",
    "A covered patio with a coral door and wood bistro set, an exposed brick kitchen with open shelving and stone steps climbing the hillside stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rowhome on a hillside street"),
    image("main", "02-photo-02.jpg", "Patio with a wood bistro table and chairs"),
    image("main", "03-photo-03.jpg", "Covered patio with a coral-red door and mural"),
    image("main", "04-photo-04.jpg", "Rear of the rowhomes above a green hillside"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark bed and window"),
    image("main", "06-photo-06.jpg", "Kitchen and dining area with exposed brick"),
    image("main", "07-photo-07.jpg", "Kitchen with a skylight and stainless range"),
    image("main", "08-photo-08.jpg", "Stone steps climbing beside a stone wall"),
  ],
};
