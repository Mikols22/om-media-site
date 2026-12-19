import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/525-lincoln-ave-willow-grove";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/525-lincoln-ave-willow-grove/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/525-lincoln-ave-willow-grove.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "525-lincoln-ave-willow-grove",
  title: "525 Lincoln Ave, Willow Grove",
  description:
    "525 Lincoln Ave in Willow Grove — listing photography for Cary Simons, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-27",
      source: { system: "hdphotohub", siteId: 1150703 },
    },
  ],

  address: "525 Lincoln Ave, Willow Grove, PA",
  locality: "Willow Grove, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "525 Lincoln Ave, Willow Grove — photo 1"),
    image("main", "02-photo-02.jpg", "525 Lincoln Ave, Willow Grove — photo 2"),
    image("main", "03-photo-03.jpg", "525 Lincoln Ave, Willow Grove — photo 3"),
    image("main", "04-photo-04.jpg", "525 Lincoln Ave, Willow Grove — photo 4"),
    image("main", "05-photo-05.jpg", "525 Lincoln Ave, Willow Grove — photo 5"),
    image("main", "06-photo-06.jpg", "525 Lincoln Ave, Willow Grove — photo 6"),
    image("main", "07-photo-07.jpg", "525 Lincoln Ave, Willow Grove — photo 7"),
    image("main", "08-photo-08.jpg", "525 Lincoln Ave, Willow Grove — photo 8"),
  ],
};
