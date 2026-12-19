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
    "138 E 3rd Ave in Conshohocken — listing photography for Ryan Cortez, May 2021.",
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
    "Photographed for Ryan Cortez's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "138 E 3rd Ave, Conshohocken — photo 1"),
    image("main", "02-photo-02.jpg", "138 E 3rd Ave, Conshohocken — photo 2"),
    image("main", "03-photo-03.jpg", "138 E 3rd Ave, Conshohocken — photo 3"),
    image("main", "04-photo-04.jpg", "138 E 3rd Ave, Conshohocken — photo 4"),
    image("main", "05-photo-05.jpg", "138 E 3rd Ave, Conshohocken — photo 5"),
    image("main", "06-photo-06.jpg", "138 E 3rd Ave, Conshohocken — photo 6"),
    image("main", "07-photo-07.jpg", "138 E 3rd Ave, Conshohocken — photo 7"),
    image("main", "08-photo-08.jpg", "138 E 3rd Ave, Conshohocken — photo 8"),
  ],
};
