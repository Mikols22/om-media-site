import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/64-bear-foot-ln-barto";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/64-bear-foot-ln-barto/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/64-bear-foot-ln-barto.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "64-bear-foot-ln-barto",
  title: "64 Bear Foot Ln, Barto",
  description:
    "64 Bear Foot Ln in Barto — listing photography for Cary Simons, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-18",
      source: { system: "hdphotohub", siteId: 260836 },
    },
  ],

  address: "64 Bear Foot Ln, Barto, PA",
  locality: "Barto, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "64 Bear Foot Ln, Barto — photo 1"),
    image("main", "02-photo-02.jpg", "64 Bear Foot Ln, Barto — photo 2"),
    image("main", "03-photo-03.jpg", "64 Bear Foot Ln, Barto — photo 3"),
    image("main", "04-photo-04.jpg", "64 Bear Foot Ln, Barto — photo 4"),
    image("main", "05-photo-05.jpg", "64 Bear Foot Ln, Barto — photo 5"),
    image("main", "06-photo-06.jpg", "64 Bear Foot Ln, Barto — photo 6"),
    image("main", "07-photo-07.jpg", "64 Bear Foot Ln, Barto — photo 7"),
    image("main", "08-photo-08.jpg", "64 Bear Foot Ln, Barto — photo 8"),
  ],
};
