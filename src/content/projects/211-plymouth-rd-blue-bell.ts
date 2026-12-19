import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/211-plymouth-rd-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/211-plymouth-rd-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/211-plymouth-rd-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "211-plymouth-rd-blue-bell",
  title: "211 Plymouth Rd, Blue Bell",
  description:
    "211 Plymouth Rd in Blue Bell — listing photography for Ryan Cortez, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-22",
      source: { system: "hdphotohub", siteId: 1324008 },
    },
  ],

  address: "211 Plymouth Rd, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ryan Cortez's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "211 Plymouth Rd, Blue Bell — photo 1"),
    image("main", "02-photo-02.jpg", "211 Plymouth Rd, Blue Bell — photo 2"),
    image("main", "03-photo-03.jpg", "211 Plymouth Rd, Blue Bell — photo 3"),
    image("main", "04-photo-04.jpg", "211 Plymouth Rd, Blue Bell — photo 4"),
    image("main", "05-photo-05.jpg", "211 Plymouth Rd, Blue Bell — photo 5"),
    image("main", "06-photo-06.jpg", "211 Plymouth Rd, Blue Bell — photo 6"),
    image("main", "07-photo-07.jpg", "211 Plymouth Rd, Blue Bell — photo 7"),
    image("main", "08-photo-08.jpg", "211 Plymouth Rd, Blue Bell — photo 8"),
  ],
};
