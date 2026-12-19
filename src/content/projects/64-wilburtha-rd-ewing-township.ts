import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/64-wilburtha-rd-ewing-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/64-wilburtha-rd-ewing-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/64-wilburtha-rd-ewing-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "64-wilburtha-rd-ewing-township",
  title: "64 Wilburtha Rd, Ewing Township",
  description:
    "64 Wilburtha Rd in Ewing Township — listing photography for Stefan Dahlmark, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-03",
      source: { system: "hdphotohub", siteId: 330439 },
    },
  ],

  address: "64 Wilburtha Rd, Ewing Township, NJ",
  locality: "Ewing Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "64 Wilburtha Rd, Ewing Township — photo 1"),
    image("main", "02-photo-02.jpg", "64 Wilburtha Rd, Ewing Township — photo 2"),
    image("main", "03-photo-03.jpg", "64 Wilburtha Rd, Ewing Township — photo 3"),
    image("main", "04-photo-04.jpg", "64 Wilburtha Rd, Ewing Township — photo 4"),
    image("main", "05-photo-05.jpg", "64 Wilburtha Rd, Ewing Township — photo 5"),
    image("main", "06-photo-06.jpg", "64 Wilburtha Rd, Ewing Township — photo 6"),
    image("main", "07-photo-07.jpg", "64 Wilburtha Rd, Ewing Township — photo 7"),
    image("main", "08-photo-08.jpg", "64 Wilburtha Rd, Ewing Township — photo 8"),
  ],
};
