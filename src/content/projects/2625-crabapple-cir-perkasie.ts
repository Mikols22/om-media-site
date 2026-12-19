import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2625-crabapple-cir-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2625-crabapple-cir-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2625-crabapple-cir-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2625-crabapple-cir-perkasie",
  title: "2625 Crabapple Cir, Perkasie",
  description:
    "2625 Crabapple Cir in Perkasie — listing photography for Ali Jankowski, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-22",
      source: { system: "hdphotohub", siteId: 1351028 },
    },
  ],

  address: "2625 Crabapple Cir, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2625 Crabapple Cir, Perkasie — photo 1"),
    image("main", "02-photo-02.jpg", "2625 Crabapple Cir, Perkasie — photo 2"),
    image("main", "03-photo-03.jpg", "2625 Crabapple Cir, Perkasie — photo 3"),
    image("main", "04-photo-04.jpg", "2625 Crabapple Cir, Perkasie — photo 4"),
    image("main", "05-photo-05.jpg", "2625 Crabapple Cir, Perkasie — photo 5"),
    image("main", "06-photo-06.jpg", "2625 Crabapple Cir, Perkasie — photo 6"),
    image("main", "07-photo-07.jpg", "2625 Crabapple Cir, Perkasie — photo 7"),
    image("main", "08-photo-08.jpg", "2625 Crabapple Cir, Perkasie — photo 8"),
  ],
};
