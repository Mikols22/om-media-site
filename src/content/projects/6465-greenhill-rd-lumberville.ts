import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6465-greenhill-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6465-greenhill-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6465-greenhill-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6465-greenhill-rd-lumberville",
  title: "6465 Greenhill Rd, Lumberville",
  description:
    "6465 Greenhill Rd in Lumberville — listing photography for Ali Jankowski, January 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-12",
      source: { system: "hdphotohub", siteId: 829402 },
    },
  ],

  address: "6465 Greenhill Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in January 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6465 Greenhill Rd, Lumberville — photo 1"),
    image("main", "02-photo-02.jpg", "6465 Greenhill Rd, Lumberville — photo 2"),
    image("main", "03-photo-03.jpg", "6465 Greenhill Rd, Lumberville — photo 3"),
    image("main", "04-photo-04.jpg", "6465 Greenhill Rd, Lumberville — photo 4"),
    image("main", "05-photo-05.jpg", "6465 Greenhill Rd, Lumberville — photo 5"),
    image("main", "06-photo-06.jpg", "6465 Greenhill Rd, Lumberville — photo 6"),
    image("main", "07-photo-07.jpg", "6465 Greenhill Rd, Lumberville — photo 7"),
    image("main", "08-photo-08.jpg", "6465 Greenhill Rd, Lumberville — photo 8"),
  ],
};
