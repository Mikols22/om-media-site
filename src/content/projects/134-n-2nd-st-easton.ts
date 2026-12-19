import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/134-n-2nd-st-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/134-n-2nd-st-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/134-n-2nd-st-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "134-n-2nd-st-easton",
  title: "134 N 2nd St, Easton",
  description:
    "134 N 2nd St in Easton — listing photography for Devon LeCompte, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-20",
      source: { system: "hdphotohub", siteId: 499612 },
    },
  ],

  address: "134 N 2nd St, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Devon LeCompte's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "134 N 2nd St, Easton — photo 1"),
    image("main", "02-photo-02.jpg", "134 N 2nd St, Easton — photo 2"),
    image("main", "03-photo-03.jpg", "134 N 2nd St, Easton — photo 3"),
    image("main", "04-photo-04.jpg", "134 N 2nd St, Easton — photo 4"),
    image("main", "05-photo-05.jpg", "134 N 2nd St, Easton — photo 5"),
    image("main", "06-photo-06.jpg", "134 N 2nd St, Easton — photo 6"),
    image("main", "07-photo-07.jpg", "134 N 2nd St, Easton — photo 7"),
    image("main", "08-photo-08.jpg", "134 N 2nd St, Easton — photo 8"),
  ],
};
