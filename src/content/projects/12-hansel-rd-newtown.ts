import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-hansel-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-hansel-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-hansel-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-hansel-rd-newtown",
  title: "12 Hansel Rd, Newtown",
  description:
    "12 Hansel Rd in Newtown — listing photography for Gina Spaziano, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-27",
      source: { system: "hdphotohub", siteId: 279134 },
    },
  ],

  address: "12 Hansel Rd, Newtown, PA",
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
    "Photographed for Gina Spaziano's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "12 Hansel Rd, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "12 Hansel Rd, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "12 Hansel Rd, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "12 Hansel Rd, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "12 Hansel Rd, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "12 Hansel Rd, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "12 Hansel Rd, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "12 Hansel Rd, Newtown — photo 8"),
  ],
};
