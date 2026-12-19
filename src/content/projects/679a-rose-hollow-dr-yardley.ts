import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/679a-rose-hollow-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/679a-rose-hollow-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/679a-rose-hollow-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "679a-rose-hollow-dr-yardley",
  title: "679A Rose Hollow Dr, Yardley",
  description:
    "679A Rose Hollow Dr in Yardley — listing photography for Mary Mazza, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-15",
      source: { system: "hdphotohub", siteId: 1400612 },
    },
  ],

  address: "679A Rose Hollow Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mary Mazza's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "679A Rose Hollow Dr, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "679A Rose Hollow Dr, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "679A Rose Hollow Dr, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "679A Rose Hollow Dr, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "679A Rose Hollow Dr, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "679A Rose Hollow Dr, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "679A Rose Hollow Dr, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "679A Rose Hollow Dr, Yardley — photo 8"),
  ],
};
