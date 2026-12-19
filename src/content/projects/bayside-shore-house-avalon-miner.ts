import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayside-shore-house-avalon-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayside-shore-house-avalon-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayside-shore-house-avalon-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayside-shore-house-avalon-miner",
  title: "A Bayside Shore House — Avalon",
  description:
    "A new shore house in Avalon by D.L. Miner Construction — white shingle, open baths and porches to the bay.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-06",
      source: { system: "hdphotohub", siteId: 533713 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Built by D.L. Miner and photographed for the firm's portfolio: the front at sunset, then the baths, kitchen and porches.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Bayside Shore House — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Bayside Shore House — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Bayside Shore House — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Bayside Shore House — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Bayside Shore House — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Bayside Shore House — Avalon — photo 6"),
    image("main", "07-photo-07.jpg", "A Bayside Shore House — Avalon — photo 7"),
    image("main", "08-photo-08.jpg", "A Bayside Shore House — Avalon — photo 8"),
  ],
};
