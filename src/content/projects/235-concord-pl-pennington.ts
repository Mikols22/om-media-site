import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/235-concord-pl-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/235-concord-pl-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/235-concord-pl-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "235-concord-pl-pennington",
  title: "235 Concord Pl, Pennington",
  description:
    "235 Concord Pl in Pennington — listing photography for Tara DiBianca-Coldwell Banker Hearthside, September 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-30",
      source: { system: "hdphotohub", siteId: 1753957 },
    },
  ],

  address: "235 Concord Pl, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca-Coldwell Banker Hearthside",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Tara DiBianca-Coldwell Banker Hearthside's listing in September 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "235 Concord Pl, Pennington — photo 1"),
    image("main", "02-photo-02.jpg", "235 Concord Pl, Pennington — photo 2"),
    image("main", "03-photo-03.jpg", "235 Concord Pl, Pennington — photo 3"),
    image("main", "04-photo-04.jpg", "235 Concord Pl, Pennington — photo 4"),
    image("main", "05-photo-05.jpg", "235 Concord Pl, Pennington — photo 5"),
    image("main", "06-photo-06.jpg", "235 Concord Pl, Pennington — photo 6"),
    image("main", "07-photo-07.jpg", "235 Concord Pl, Pennington — photo 7"),
    image("main", "08-photo-08.jpg", "235 Concord Pl, Pennington — photo 8"),
  ],
};
