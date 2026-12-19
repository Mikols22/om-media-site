import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-sutphin-pines-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-sutphin-pines-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-sutphin-pines-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-sutphin-pines-yardley",
  title: "7 Sutphin Pines, Yardley",
  description:
    "7 Sutphin Pines in Yardley — listing photography for Martin Millner, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-28",
      source: { system: "hdphotohub", siteId: 1335731 },
    },
  ],

  address: "7 Sutphin Pines, Yardley, PA",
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
    "Photographed for Martin Millner's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7 Sutphin Pines, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "7 Sutphin Pines, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "7 Sutphin Pines, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "7 Sutphin Pines, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "7 Sutphin Pines, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "7 Sutphin Pines, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "7 Sutphin Pines, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "7 Sutphin Pines, Yardley — photo 8"),
  ],
};
