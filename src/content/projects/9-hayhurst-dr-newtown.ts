import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-hayhurst-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-hayhurst-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-hayhurst-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-hayhurst-dr-newtown",
  title: "9 Hayhurst Dr, Newtown",
  description:
    "9 Hayhurst Dr in Newtown — listing photography for Lorraine Eastman, October 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-22",
      source: { system: "hdphotohub", siteId: 1695015 },
    },
  ],

  address: "9 Hayhurst Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lorraine Eastman's listing in October 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "9 Hayhurst Dr, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "9 Hayhurst Dr, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "9 Hayhurst Dr, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "9 Hayhurst Dr, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "9 Hayhurst Dr, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "9 Hayhurst Dr, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "9 Hayhurst Dr, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "9 Hayhurst Dr, Newtown — photo 8"),
  ],
};
