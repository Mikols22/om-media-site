import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/434-deerwood-ln-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/434-deerwood-ln-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/434-deerwood-ln-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "434-deerwood-ln-quakertown",
  title: "434 Deerwood Ln, Quakertown",
  description:
    "434 Deerwood Ln in Quakertown — listing photography for Cary Simons, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-24",
      source: { system: "hdphotohub", siteId: 971155 },
    },
  ],

  address: "434 Deerwood Ln, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "434 Deerwood Ln, Quakertown — photo 1"),
    image("main", "02-photo-02.jpg", "434 Deerwood Ln, Quakertown — photo 2"),
    image("main", "03-photo-03.jpg", "434 Deerwood Ln, Quakertown — photo 3"),
    image("main", "04-photo-04.jpg", "434 Deerwood Ln, Quakertown — photo 4"),
    image("main", "05-photo-05.jpg", "434 Deerwood Ln, Quakertown — photo 5"),
    image("main", "06-photo-06.jpg", "434 Deerwood Ln, Quakertown — photo 6"),
    image("main", "07-photo-07.jpg", "434 Deerwood Ln, Quakertown — photo 7"),
    image("main", "08-photo-08.jpg", "434 Deerwood Ln, Quakertown — photo 8"),
  ],
};
