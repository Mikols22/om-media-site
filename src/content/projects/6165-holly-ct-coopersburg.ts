import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6165-holly-ct-coopersburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6165-holly-ct-coopersburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6165-holly-ct-coopersburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6165-holly-ct-coopersburg",
  title: "6165 Holly Ct, Coopersburg",
  description:
    "6165 Holly Ct in Coopersburg — listing photography for Sky Kiziltug, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-06",
      source: { system: "hdphotohub", siteId: 337145 },
    },
  ],

  address: "6165 Holly Ct, Coopersburg, PA",
  locality: "Coopersburg, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sky Kiziltug's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6165 Holly Ct, Coopersburg — photo 1"),
    image("main", "02-photo-02.jpg", "6165 Holly Ct, Coopersburg — photo 2"),
    image("main", "03-photo-03.jpg", "6165 Holly Ct, Coopersburg — photo 3"),
    image("main", "04-photo-04.jpg", "6165 Holly Ct, Coopersburg — photo 4"),
    image("main", "05-photo-05.jpg", "6165 Holly Ct, Coopersburg — photo 5"),
    image("main", "06-photo-06.jpg", "6165 Holly Ct, Coopersburg — photo 6"),
    image("main", "07-photo-07.jpg", "6165 Holly Ct, Coopersburg — photo 7"),
    image("main", "08-photo-08.jpg", "6165 Holly Ct, Coopersburg — photo 8"),
  ],
};
