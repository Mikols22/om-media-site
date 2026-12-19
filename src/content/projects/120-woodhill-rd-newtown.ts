import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/120-woodhill-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/120-woodhill-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/120-woodhill-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "120-woodhill-rd-newtown",
  title: "120 Woodhill Rd, Newtown",
  description:
    "120 Woodhill Rd in Newtown — listing photography for Jay Spaziano, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-21",
      source: { system: "hdphotohub", siteId: 378098 },
    },
  ],

  address: "120 Woodhill Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jay Spaziano's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "120 Woodhill Rd, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "120 Woodhill Rd, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "120 Woodhill Rd, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "120 Woodhill Rd, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "120 Woodhill Rd, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "120 Woodhill Rd, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "120 Woodhill Rd, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "120 Woodhill Rd, Newtown — photo 8"),
  ],
};
