import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/117-banbury-ave-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/117-banbury-ave-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/117-banbury-ave-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "117-banbury-ave-north-wales",
  title: "117 Banbury Ave, North Wales",
  description:
    "117 Banbury Ave in North Wales — listing photography for Marissa Holmes, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-28",
      source: { system: "hdphotohub", siteId: 889888 },
    },
  ],

  address: "117 Banbury Ave, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Marissa Holmes's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "117 Banbury Ave, North Wales — photo 1"),
    image("main", "02-photo-02.jpg", "117 Banbury Ave, North Wales — photo 2"),
    image("main", "03-photo-03.jpg", "117 Banbury Ave, North Wales — photo 3"),
    image("main", "04-photo-04.jpg", "117 Banbury Ave, North Wales — photo 4"),
    image("main", "05-photo-05.jpg", "117 Banbury Ave, North Wales — photo 5"),
    image("main", "06-photo-06.jpg", "117 Banbury Ave, North Wales — photo 6"),
    image("main", "07-photo-07.jpg", "117 Banbury Ave, North Wales — photo 7"),
    image("main", "08-photo-08.jpg", "117 Banbury Ave, North Wales — photo 8"),
  ],
};
