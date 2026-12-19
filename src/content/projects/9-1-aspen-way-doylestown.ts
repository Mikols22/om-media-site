import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-1-aspen-way-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-1-aspen-way-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-1-aspen-way-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-1-aspen-way-doylestown",
  title: "9-1 Aspen Way, Doylestown",
  description:
    "A renovated townhouse in Doylestown with a new kitchen and baths, a fireplace, and a private patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-10-31",
      source: { system: "hdphotohub", siteId: 1807981 },
    },
  ],

  address: "9-1 Aspen Way, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A townhouse freshly renovated top to bottom — new kitchen, new baths in marble-look tile, new floors — and a patio among the trees, shown empty so the new work is clear.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse"),
    image("main", "02-entrance.jpg", "The front door"),
    image("main", "03-dining.jpg", "The dining area"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-bath.jpg", "A renovated bath"),
    image("main", "07-patio.jpg", "The patio"),
    image("main", "08-community.jpg", "The community entrance"),
  ],
};
