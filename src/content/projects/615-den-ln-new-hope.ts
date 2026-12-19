import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/615-den-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/615-den-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/615-den-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "615-den-ln-new-hope",
  title: "615 Den Ln, New Hope",
  description:
    "615 Den Ln in New Hope — listing photography for Sarah Peters, October 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-26",
      source: { system: "hdphotohub", siteId: 776483 },
    },
  ],

  address: "615 Den Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sarah Peters's listing in October 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "615 Den Ln, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "615 Den Ln, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "615 Den Ln, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "615 Den Ln, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "615 Den Ln, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "615 Den Ln, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "615 Den Ln, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "615 Den Ln, New Hope — photo 8"),
  ],
};
