import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/232-atlee-rd-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/232-atlee-rd-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/232-atlee-rd-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "232-atlee-rd-wayne",
  title: "232 Atlee Rd, Wayne",
  description:
    "232 Atlee Rd in Wayne — listing photography for Lavinia Smerconish, January 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-17",
      source: { system: "hdphotohub", siteId: 1922108 },
    },
  ],

  address: "232 Atlee Rd, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lavinia Smerconish's listing in January 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "232 Atlee Rd, Wayne — photo 1"),
    image("main", "02-photo-02.jpg", "232 Atlee Rd, Wayne — photo 2"),
    image("main", "03-photo-03.jpg", "232 Atlee Rd, Wayne — photo 3"),
    image("main", "04-photo-04.jpg", "232 Atlee Rd, Wayne — photo 4"),
    image("main", "05-photo-05.jpg", "232 Atlee Rd, Wayne — photo 5"),
    image("main", "06-photo-06.jpg", "232 Atlee Rd, Wayne — photo 6"),
    image("main", "07-photo-07.jpg", "232 Atlee Rd, Wayne — photo 7"),
    image("main", "08-photo-08.jpg", "232 Atlee Rd, Wayne — photo 8"),
  ],
};
