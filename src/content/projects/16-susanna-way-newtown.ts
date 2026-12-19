import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-susanna-way-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-susanna-way-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-susanna-way-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-susanna-way-newtown",
  title: "16 Susanna Way, Newtown",
  description:
    "16 Susanna Way in Newtown — listing photography for Cary Simons, September 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-06",
      source: { system: "hdphotohub", siteId: 1708821 },
    },
  ],

  address: "16 Susanna Way, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in September 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "16 Susanna Way, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "16 Susanna Way, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "16 Susanna Way, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "16 Susanna Way, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "16 Susanna Way, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "16 Susanna Way, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "16 Susanna Way, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "16 Susanna Way, Newtown — photo 8"),
  ],
};
