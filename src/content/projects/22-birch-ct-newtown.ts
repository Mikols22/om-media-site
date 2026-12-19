import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/22-birch-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/22-birch-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/22-birch-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "22-birch-ct-newtown",
  title: "22 Birch Ct, Newtown",
  description:
    "22 Birch Ct in Newtown — listing photography for Madeline Jones, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-10",
      source: { system: "hdphotohub", siteId: 202901 },
    },
  ],

  address: "22 Birch Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Madeline Jones's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "22 Birch Ct, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "22 Birch Ct, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "22 Birch Ct, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "22 Birch Ct, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "22 Birch Ct, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "22 Birch Ct, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "22 Birch Ct, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "22 Birch Ct, Newtown — photo 8"),
  ],
};
