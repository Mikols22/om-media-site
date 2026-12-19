import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/89-n-savanna-dr-pottstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/89-n-savanna-dr-pottstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/89-n-savanna-dr-pottstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "89-n-savanna-dr-pottstown",
  title: "89 N Savanna Dr, Pottstown",
  description:
    "89 N Savanna Dr in Pottstown — listing photography for Ali Jankowski, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-01",
      source: { system: "hdphotohub", siteId: 235273 },
    },
  ],

  address: "89 N Savanna Dr, Pottstown, PA",
  locality: "Pottstown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "89 N Savanna Dr, Pottstown — photo 1"),
    image("main", "02-photo-02.jpg", "89 N Savanna Dr, Pottstown — photo 2"),
    image("main", "03-photo-03.jpg", "89 N Savanna Dr, Pottstown — photo 3"),
    image("main", "04-photo-04.jpg", "89 N Savanna Dr, Pottstown — photo 4"),
    image("main", "05-photo-05.jpg", "89 N Savanna Dr, Pottstown — photo 5"),
    image("main", "06-photo-06.jpg", "89 N Savanna Dr, Pottstown — photo 6"),
    image("main", "07-photo-07.jpg", "89 N Savanna Dr, Pottstown — photo 7"),
    image("main", "08-photo-08.jpg", "89 N Savanna Dr, Pottstown — photo 8"),
  ],
};
