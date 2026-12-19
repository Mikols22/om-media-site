import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/100-haws-ln-flourtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/100-haws-ln-flourtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/100-haws-ln-flourtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "100-haws-ln-flourtown",
  title: "100 Haws Ln, Flourtown",
  description:
    "100 Haws Ln in Flourtown — listing photography for Rebecca Morley, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-01",
      source: { system: "hdphotohub", siteId: 1097421 },
    },
  ],

  address: "100 Haws Ln, Flourtown, PA",
  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rebecca Morley",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Rebecca Morley's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "100 Haws Ln, Flourtown — photo 1"),
    image("main", "02-photo-02.jpg", "100 Haws Ln, Flourtown — photo 2"),
    image("main", "03-photo-03.jpg", "100 Haws Ln, Flourtown — photo 3"),
    image("main", "04-photo-04.jpg", "100 Haws Ln, Flourtown — photo 4"),
    image("main", "05-photo-05.jpg", "100 Haws Ln, Flourtown — photo 5"),
    image("main", "06-photo-06.jpg", "100 Haws Ln, Flourtown — photo 6"),
    image("main", "07-photo-07.jpg", "100 Haws Ln, Flourtown — photo 7"),
    image("main", "08-photo-08.jpg", "100 Haws Ln, Flourtown — photo 8"),
  ],
};
