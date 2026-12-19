import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/137-lafayette-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/137-lafayette-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/137-lafayette-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "137-lafayette-st-doylestown",
  title: "137 Lafayette St, Doylestown",
  description:
    "137 Lafayette St in Doylestown — listing photography for Amy Emery, August 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-26",
      source: { system: "hdphotohub", siteId: 744695 },
    },
  ],

  address: "137 Lafayette St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Amy Emery's listing in August 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "137 Lafayette St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "137 Lafayette St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "137 Lafayette St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "137 Lafayette St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "137 Lafayette St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "137 Lafayette St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "137 Lafayette St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "137 Lafayette St, Doylestown — photo 8"),
  ],
};
