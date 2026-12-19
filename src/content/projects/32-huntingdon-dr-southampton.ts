import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/32-huntingdon-dr-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/32-huntingdon-dr-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/32-huntingdon-dr-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "32-huntingdon-dr-southampton",
  title: "32 Huntingdon Dr, Southampton",
  description:
    "32 Huntingdon Dr in Southampton — listing photography for Cary Simons, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-29",
      source: { system: "hdphotohub", siteId: 638249 },
    },
  ],

  address: "32 Huntingdon Dr, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "32 Huntingdon Dr, Southampton — photo 1"),
    image("main", "02-photo-02.jpg", "32 Huntingdon Dr, Southampton — photo 2"),
    image("main", "03-photo-03.jpg", "32 Huntingdon Dr, Southampton — photo 3"),
    image("main", "04-photo-04.jpg", "32 Huntingdon Dr, Southampton — photo 4"),
    image("main", "05-photo-05.jpg", "32 Huntingdon Dr, Southampton — photo 5"),
    image("main", "06-photo-06.jpg", "32 Huntingdon Dr, Southampton — photo 6"),
    image("main", "07-photo-07.jpg", "32 Huntingdon Dr, Southampton — photo 7"),
    image("main", "08-photo-08.jpg", "32 Huntingdon Dr, Southampton — photo 8"),
  ],
};
