import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/155-buckshire-dr-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/155-buckshire-dr-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/155-buckshire-dr-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "155-buckshire-dr-holland",
  title: "155 Buckshire Dr, Holland",
  description:
    "155 Buckshire Dr in Holland — listing photography for Kurt Marhefka, September 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-09",
      source: { system: "hdphotohub", siteId: 1690894 },
    },
  ],

  address: "155 Buckshire Dr, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kurt Marhefka's listing in September 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "155 Buckshire Dr, Holland — photo 1"),
    image("main", "02-photo-02.jpg", "155 Buckshire Dr, Holland — photo 2"),
    image("main", "03-photo-03.jpg", "155 Buckshire Dr, Holland — photo 3"),
    image("main", "04-photo-04.jpg", "155 Buckshire Dr, Holland — photo 4"),
    image("main", "05-photo-05.jpg", "155 Buckshire Dr, Holland — photo 5"),
    image("main", "06-photo-06.jpg", "155 Buckshire Dr, Holland — photo 6"),
    image("main", "07-photo-07.jpg", "155 Buckshire Dr, Holland — photo 7"),
    image("main", "08-photo-08.jpg", "155 Buckshire Dr, Holland — photo 8"),
  ],
};
