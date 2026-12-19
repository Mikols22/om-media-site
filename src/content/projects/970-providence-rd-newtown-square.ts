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
    "970 Providence Rd in Newtown Square — listing photography for Team Whetzel, March 2023.",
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
    "Photographed for Team Whetzel's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "970 Providence Rd, Newtown Square — photo 1"),
    image("main", "02-photo-02.jpg", "970 Providence Rd, Newtown Square — photo 2"),
    image("main", "03-photo-03.jpg", "970 Providence Rd, Newtown Square — photo 3"),
    image("main", "04-photo-04.jpg", "970 Providence Rd, Newtown Square — photo 4"),
    image("main", "05-photo-05.jpg", "970 Providence Rd, Newtown Square — photo 5"),
    image("main", "06-photo-06.jpg", "970 Providence Rd, Newtown Square — photo 6"),
    image("main", "07-photo-07.jpg", "970 Providence Rd, Newtown Square — photo 7"),
    image("main", "08-photo-08.jpg", "970 Providence Rd, Newtown Square — photo 8"),
  ],
};
