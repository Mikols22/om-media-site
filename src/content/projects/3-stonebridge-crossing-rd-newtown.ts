import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-stonebridge-crossing-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-stonebridge-crossing-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-stonebridge-crossing-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-stonebridge-crossing-rd-newtown",
  title: "3 Stonebridge Crossing Rd, Newtown",
  description:
    "3 Stonebridge Crossing Rd in Newtown — listing photography for Jay Spaziano, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-16",
      source: { system: "hdphotohub", siteId: 245333 },
    },
  ],

  address: "3 Stonebridge Crossing Rd, Newtown, PA",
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
    "Photographed for Jay Spaziano's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "3 Stonebridge Crossing Rd, Newtown — photo 8"),
  ],
};
