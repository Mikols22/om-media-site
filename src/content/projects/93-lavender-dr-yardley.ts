import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/93-lavender-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/93-lavender-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/93-lavender-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "93-lavender-dr-yardley",
  title: "93 Lavender Dr, Yardley",
  description:
    "93 Lavender Dr in Yardley — listing photography for Martin Millner, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-05",
      source: { system: "hdphotohub", siteId: 642048 },
    },
  ],

  address: "93 Lavender Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "93 Lavender Dr, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "93 Lavender Dr, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "93 Lavender Dr, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "93 Lavender Dr, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "93 Lavender Dr, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "93 Lavender Dr, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "93 Lavender Dr, Yardley — photo 7"),
  ],
};
