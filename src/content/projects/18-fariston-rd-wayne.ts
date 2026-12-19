import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/18-fariston-rd-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/18-fariston-rd-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/18-fariston-rd-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "18-fariston-rd-wayne",
  title: "18 Fariston Rd, Wayne",
  description:
    "18 Fariston Rd in Wayne — listing photography for Ali Ogelsby, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-02",
      source: { system: "hdphotohub", siteId: 235726 },
    },
  ],

  address: "18 Fariston Rd, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Ogelsby's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "18 Fariston Rd, Wayne — photo 1"),
    image("main", "02-photo-02.jpg", "18 Fariston Rd, Wayne — photo 2"),
    image("main", "03-photo-03.jpg", "18 Fariston Rd, Wayne — photo 3"),
    image("main", "04-photo-04.jpg", "18 Fariston Rd, Wayne — photo 4"),
    image("main", "05-photo-05.jpg", "18 Fariston Rd, Wayne — photo 5"),
    image("main", "06-photo-06.jpg", "18 Fariston Rd, Wayne — photo 6"),
    image("main", "07-photo-07.jpg", "18 Fariston Rd, Wayne — photo 7"),
    image("main", "08-photo-08.jpg", "18 Fariston Rd, Wayne — photo 8"),
  ],
};
