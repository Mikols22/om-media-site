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
    "Architectural photography of a new white-shingle shore house on the bay in Avalon, NJ, built by D.L. Miner Construction, with a sculptural stair, wine wall and navy kitchen bar. Photographed by OM Media.",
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
    "OM Media photographed this D.L. Miner Construction shore house in April 2022.",
    "The photos show a crisp white exterior with stacked porches, a double-vanity bath, a glass-front wine wall, a square spiral stair seen from below and a kitchen island with navy cabinetry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with a double vanity and white shiplap walls"),
    image("main", "02-photo-02.jpg", "White staircase with railings"),
    image("main", "03-photo-03.jpg", "White-shingle shore house with stacked porches and a garage"),
    image("main", "04-photo-04.jpg", "Street view of the three-story white shore house"),
    image("main", "05-photo-05.jpg", "Glass-front wine wall with display shelving"),
    image("main", "06-photo-06.jpg", "Looking up a square spiral staircase"),
    image("main", "07-photo-07.jpg", "Kitchen island with stools and navy cabinetry"),
    image("main", "08-photo-08.jpg", "Rear of the shore house with porches above bayside grasses"),
  ],
};
