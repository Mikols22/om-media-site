import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/548-560-s-bryn-mawr-ave-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/548-560-s-bryn-mawr-ave-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/548-560-s-bryn-mawr-ave-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "548-560-s-bryn-mawr-ave-bryn-mawr",
  title: "548 & 560 S Bryn Mawr Ave, Bryn Mawr",
  description:
    "Two historic stone houses on one Bryn Mawr estate — a turret, a red-tiled roof, a fountain courtyard, a stone cottage and gardens.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-02",
      source: { system: "hdphotohub", siteId: 1152316 },
    },
  ],

  address: "548 & 560 S Bryn Mawr Ave, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An unusual listing: two adjoining 19th-century properties sold together, with turrets, red tile roofs, a stone cottage and a fountain courtyard set in mature gardens. The aerials show how the buildings and grounds fit together.",
  ],

  images: [
    image("main", "01-fountain.jpg", "The fountain in the courtyard"),
    image("main", "02-turret.jpg", "The stone turret and its copper roof"),
    image("main", "03-entrance.jpg", "The entrance under its porch"),
    image("main", "04-front.jpg", "The houses across the drive"),
    image("main", "05-shingle-house.jpg", "The shingle house"),
    image("main", "06-garden-gate.jpg", "The garden gate"),
    image("main", "07-cottage.jpg", "The stone cottage"),
    image("main", "08-aerial.jpg", "The houses from the air"),
    image("main", "09-rooftops.jpg", "The tiled rooftops from above"),
    image("main", "10-cottage-detail.jpg", "The cottage gable"),
  ],
};
