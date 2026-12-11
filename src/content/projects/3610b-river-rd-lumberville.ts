import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3610b-river-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3610b-river-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3610b-river-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpr8bths0001l804xibgde4c. */
export const project: Project = {
  slug: "3610b-river-rd-lumberville",
  title: "3610B River Rd, Lumberville",
  description:
    "A shingled house above the Delaware at Lumberville — a two-storey stone fireplace, a chippendale porch and a pool cut into the terrace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-16",
      source: { system: "crm", projectId: "cmpr8bths0001l804xibgde4c" },
    },
  ],

  address: "3610B River Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "Above the river at Lumberville, close enough that the footbridge is in the aerials. Photographed empty.",
    "The room that carries the house is the one with the stone chimney breast running the full two storeys, white boarding on every other surface.",
    "Outside, a porch with a chippendale rail and a pool set into the stone terrace below it.",
  ],

  images: [
    image("main", "01-aerial-footbridge.jpg", "Aerial over the Delaware with the Lumberville footbridge"),
    image("main", "02-aerial-house.jpg", "The house above the river from the air"),
    image("main", "03-house-and-pool.jpg", "The house and pool seen from the garden"),
    image("main", "04-stone-fireplace.jpg", "The stone chimney breast running two storeys"),
    image("main", "05-white-kitchen.jpg", "White kitchen with a window wall to the trees"),
    image("main", "06-chippendale-porch.jpg", "The porch with its chippendale rail above the roof line"),
    image("main", "07-pool-terrace.jpg", "The pool cut into the stone terrace"),
    image("main", "08-attic-bedroom.jpg", "An attic bedroom under the roof slope"),
    image("main", "09-covered-porch.jpg", "The covered porch looking out over the river"),
    image("main", "10-river.jpg", "The Delaware from the bank below the house"),
  ],
};
