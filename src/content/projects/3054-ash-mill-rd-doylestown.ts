import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3054-ash-mill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3054-ash-mill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3054-ash-mill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3054-ash-mill-rd-doylestown",
  title: "3054 Ash Mill Rd, Doylestown",
  description:
    "A historic stone house on a Doylestown estate — ponds, old trees, a barn, a pool garden and terraces, shot entirely outdoors.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-26",
      source: { system: "hdphotohub", siteId: 357985 },
    },
  ],

  address: "3054 Ash Mill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A property sold on its grounds: an old stone house and barns in a landscape of ponds, great trees, walled gardens and a stone-edged pool, photographed from the gate to the terraces and from the air.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its drive"),
    image("main", "02-aerial.jpg", "The property from the air"),
    image("main", "03-pond.jpg", "The pond"),
    image("main", "04-lane.jpg", "The lane under the old trees"),
    image("main", "05-pool.jpg", "The pool"),
    image("main", "06-porch.jpg", "The covered porch"),
    image("main", "07-gate.jpg", "The garden gate"),
    image("main", "08-house.jpg", "The house from the garden"),
    image("main", "09-terrace.jpg", "The terrace"),
    image("main", "10-pool-garden.jpg", "The pool garden"),
  ],
};
