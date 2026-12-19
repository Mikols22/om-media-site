import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/69-w-ferry-street-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/69-w-ferry-street-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/69-w-ferry-street-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "69-w-ferry-street-new-hope",
  title: "69 W Ferry Street, New Hope",
  description:
    "69 W Ferry Street in New Hope — listing photography for Jeff Lavine, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-15",
      source: { system: "hdphotohub", siteId: 198768 },
    },
  ],

  address: "69 W Ferry Street, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jeff Lavine's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "69 W Ferry Street, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "69 W Ferry Street, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "69 W Ferry Street, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "69 W Ferry Street, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "69 W Ferry Street, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "69 W Ferry Street, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "69 W Ferry Street, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "69 W Ferry Street, New Hope — photo 8"),
  ],
};
