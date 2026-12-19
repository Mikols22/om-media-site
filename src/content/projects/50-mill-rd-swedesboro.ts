import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-mill-rd-swedesboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-mill-rd-swedesboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-mill-rd-swedesboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-mill-rd-swedesboro",
  title: "50 Mill Rd, Swedesboro",
  description:
    "A stone and timber estate in Swedesboro on a vast lot — a trussed great room on a checkerboard floor, a coffered kitchen, a bar, and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-03",
      source: { system: "hdphotohub", siteId: 2487823 },
    },
  ],

  address: "50 Mill Rd, Swedesboro, NJ",
  locality: "Swedesboro, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house built big in every direction: a great room under heavy timber trusses on a marble checkerboard floor, a kitchen under coffered beams, a turquoise pantry, a bar, and a pool and gardens laid out on open land. The aerials give the scale; the interiors give the detail.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The estate and its grounds from the air"),
    image("main", "02-overhead.jpg", "The house and pool from directly above"),
    image("main", "03-front.jpg", "The stone house"),
    image("main", "04-great-room.jpg", "The great room under its timber trusses"),
    image("main", "05-dining.jpg", "The dining area by the window wall"),
    image("main", "06-kitchen.jpg", "The kitchen under coffered beams"),
    image("main", "07-turquoise-room.jpg", "A pantry in turquoise and damask"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-bar.jpg", "The bar"),
    image("main", "11-pool.jpg", "The pool"),
  ],
};
