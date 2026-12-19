import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/56-umbrell-dr-norristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/56-umbrell-dr-norristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/56-umbrell-dr-norristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "56-umbrell-dr-norristown",
  title: "56 Umbrell Dr, Norristown",
  description:
    "56 Umbrell Dr in Norristown — listing photography for Cary Simons, May 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-21",
      source: { system: "hdphotohub", siteId: 1486835 },
    },
  ],

  address: "56 Umbrell Dr, Norristown, PA",
  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in May 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "56 Umbrell Dr, Norristown — photo 1"),
    image("main", "02-photo-02.jpg", "56 Umbrell Dr, Norristown — photo 2"),
    image("main", "03-photo-03.jpg", "56 Umbrell Dr, Norristown — photo 3"),
    image("main", "04-photo-04.jpg", "56 Umbrell Dr, Norristown — photo 4"),
    image("main", "05-photo-05.jpg", "56 Umbrell Dr, Norristown — photo 5"),
    image("main", "06-photo-06.jpg", "56 Umbrell Dr, Norristown — photo 6"),
    image("main", "07-photo-07.jpg", "56 Umbrell Dr, Norristown — photo 7"),
    image("main", "08-photo-08.jpg", "56 Umbrell Dr, Norristown — photo 8"),
  ],
};
