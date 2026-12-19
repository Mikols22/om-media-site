import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2202-weccacoe-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2202-weccacoe-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2202-weccacoe-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2202-weccacoe-ave-philadelphia",
  title: "2202 Weccacoe Ave, Philadelphia",
  description:
    "2202 Weccacoe Ave in Philadelphia — listing photography for Caryn Black, October 2020.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2020",
      date: "2020-10-09",
      source: { system: "hdphotohub", siteId: 162187 },
    },
  ],

  address: "2202 Weccacoe Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in October 2020: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2202 Weccacoe Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2202 Weccacoe Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2202 Weccacoe Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2202 Weccacoe Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2202 Weccacoe Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2202 Weccacoe Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2202 Weccacoe Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2202 Weccacoe Ave, Philadelphia — photo 8"),
  ],
};
