import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1229-eagle-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1229-eagle-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1229-eagle-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1229-eagle-rd-newtown",
  title: "1229 Eagle Rd, Newtown",
  description:
    "1229 Eagle Rd in Newtown — listing photography for Gina Spaziano, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-05",
      source: { system: "hdphotohub", siteId: 334844 },
    },
  ],

  address: "1229 Eagle Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Gina Spaziano's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1229 Eagle Rd, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "1229 Eagle Rd, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "1229 Eagle Rd, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "1229 Eagle Rd, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "1229 Eagle Rd, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "1229 Eagle Rd, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "1229 Eagle Rd, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "1229 Eagle Rd, Newtown — photo 8"),
  ],
};
