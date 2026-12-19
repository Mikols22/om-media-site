import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1516-pine-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1516-pine-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1516-pine-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1516-pine-st-philadelphia",
  title: "1516 Pine St, Philadelphia",
  description:
    "1516 Pine St in Philadelphia — listing photography for Kristen Foote, February 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-21",
      source: { system: "hdphotohub", siteId: 482507 },
    },
    {
      id: "s480385",
      label: "February 2022",
      date: "2022-02-15",
      source: { system: "hdphotohub", siteId: 480385 },
    },
  ],

  address: "1516 Pine St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kristen Foote's listing in February 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1516 Pine St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1516 Pine St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1516 Pine St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1516 Pine St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1516 Pine St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1516 Pine St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1516 Pine St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1516 Pine St, Philadelphia — photo 8"),
    image("s480385", "01-photo-01.jpg", "1516 Pine St, Philadelphia — photo 1"),
    image("s480385", "02-photo-02.jpg", "1516 Pine St, Philadelphia — photo 2"),
    image("s480385", "03-photo-03.jpg", "1516 Pine St, Philadelphia — photo 3"),
    image("s480385", "04-photo-04.jpg", "1516 Pine St, Philadelphia — photo 4"),
    image("s480385", "05-photo-05.jpg", "1516 Pine St, Philadelphia — photo 5"),
    image("s480385", "06-photo-06.jpg", "1516 Pine St, Philadelphia — photo 6"),
    image("s480385", "07-photo-07.jpg", "1516 Pine St, Philadelphia — photo 7"),
    image("s480385", "08-photo-08.jpg", "1516 Pine St, Philadelphia — photo 8"),
  ],
};
