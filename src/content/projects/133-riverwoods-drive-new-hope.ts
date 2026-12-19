import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/133-riverwoods-drive-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/133-riverwoods-drive-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/133-riverwoods-drive-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "133-riverwoods-drive-new-hope",
  title: "133 Riverwoods Drive, New Hope",
  description:
    "133 Riverwoods Drive in New Hope — listing photography for Beth Danese, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-26",
      source: { system: "hdphotohub", siteId: 215492 },
    },
  ],

  address: "133 Riverwoods Drive, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "133 Riverwoods Drive, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "133 Riverwoods Drive, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "133 Riverwoods Drive, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "133 Riverwoods Drive, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "133 Riverwoods Drive, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "133 Riverwoods Drive, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "133 Riverwoods Drive, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "133 Riverwoods Drive, New Hope — photo 8"),
  ],
};
