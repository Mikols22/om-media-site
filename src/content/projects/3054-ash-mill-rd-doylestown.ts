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
      label: "August 2023",
      date: "2023-08-27",
      source: { system: "hdphotohub", siteId: 1105908 },
    },
    {
      id: "s357985",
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
    image("main", "01-photo-01.jpg", "3054 Ash Mill Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "3054 Ash Mill Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "3054 Ash Mill Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "3054 Ash Mill Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "3054 Ash Mill Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "3054 Ash Mill Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "3054 Ash Mill Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "3054 Ash Mill Rd, Doylestown — photo 8"),
    image("s357985", "01-front.jpg", "The stone house and its drive"),
    image("s357985", "02-aerial.jpg", "The property from the air"),
    image("s357985", "03-pond.jpg", "The pond"),
    image("s357985", "04-lane.jpg", "The lane under the old trees"),
    image("s357985", "05-pool.jpg", "The pool"),
    image("s357985", "06-porch.jpg", "The covered porch"),
    image("s357985", "07-gate.jpg", "The garden gate"),
    image("s357985", "08-house.jpg", "The house from the garden"),
    image("s357985", "09-terrace.jpg", "The terrace"),
    image("s357985", "10-pool-garden.jpg", "The pool garden"),
  ],
};
