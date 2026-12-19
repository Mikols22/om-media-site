import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pool-pavilion-chalfont-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pool-pavilion-chalfont-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pool-pavilion-chalfont-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pool-pavilion-chalfont-woodsmith",
  title: "A Pool Pavilion — Chalfont",
  description:
    "A timber pool pavilion with an outdoor kitchen in Chalfont by Woodsmith Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-11",
      source: { system: "hdphotohub", siteId: 594740 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "A cedar pavilion beside the pool with a fireplace, kitchen and lounge, photographed from the air and inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Pool Pavilion — Chalfont — photo 1"),
    image("main", "02-photo-02.jpg", "A Pool Pavilion — Chalfont — photo 2"),
    image("main", "03-photo-03.jpg", "A Pool Pavilion — Chalfont — photo 3"),
    image("main", "04-photo-04.jpg", "A Pool Pavilion — Chalfont — photo 4"),
    image("main", "05-photo-05.jpg", "A Pool Pavilion — Chalfont — photo 5"),
    image("main", "06-photo-06.jpg", "A Pool Pavilion — Chalfont — photo 6"),
    image("main", "07-photo-07.jpg", "A Pool Pavilion — Chalfont — photo 7"),
    image("main", "08-photo-08.jpg", "A Pool Pavilion — Chalfont — photo 8"),
  ],
};
