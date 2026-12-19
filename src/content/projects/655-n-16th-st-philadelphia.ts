import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/655-n-16th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/655-n-16th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/655-n-16th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "655-n-16th-st-philadelphia",
  title: "655 N 16th St, Philadelphia",
  description:
    "655 N 16th St in Philadelphia — listing photography for Cary Simons, February 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-06",
      source: { system: "hdphotohub", siteId: 1301539 },
    },
  ],

  address: "655 N 16th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in February 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "655 N 16th St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "655 N 16th St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "655 N 16th St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "655 N 16th St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "655 N 16th St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "655 N 16th St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "655 N 16th St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "655 N 16th St, Philadelphia — photo 8"),
  ],
};
