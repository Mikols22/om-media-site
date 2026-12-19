import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-holcombe-island-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-holcombe-island-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-holcombe-island-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-holcombe-island-lambertville",
  title: "1 Holcombe Island, Lambertville",
  description:
    "1 Holcombe Island in Lambertville — listing photography for Caryn Black, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-20",
      source: { system: "hdphotohub", siteId: 393382 },
    },
  ],

  address: "1 Holcombe Island, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1 Holcombe Island, Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "1 Holcombe Island, Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "1 Holcombe Island, Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "1 Holcombe Island, Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "1 Holcombe Island, Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "1 Holcombe Island, Lambertville — photo 6"),
    image("main", "07-photo-07.jpg", "1 Holcombe Island, Lambertville — photo 7"),
    image("main", "08-photo-08.jpg", "1 Holcombe Island, Lambertville — photo 8"),
  ],
};
