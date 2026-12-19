import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/osborne-ave-margate";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/osborne-ave-margate/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/osborne-ave-margate.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "osborne-ave-margate",
  title: "Osborne Ave, Margate",
  description:
    "A shingle house with a wraparound porch a block from the beach in Margate, with a pool in the yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-14",
      source: { system: "hdphotohub", siteId: 2908226 },
    },
  ],

  address: "Osborne Ave, Margate, NJ",
  locality: "Margate, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kati Neustadter",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house is classic Margate — cedar shingle, a deep wraparound porch and a pool tucked behind a fence — and the aerials show how close it sits to the beach. Inside it is light and comfortable, a living room around the fireplace, an open kitchen, and bedrooms in soft blue and white.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its wraparound porch"),
    image("main", "02-pool-overhead.jpg", "The pool and yard from above"),
    image("main", "03-beach.jpg", "The beach a short walk away"),
    image("main", "04-pool.jpg", "The pool and the back of the house"),
    image("main", "05-porch.jpg", "The porch and its rockers"),
    image("main", "06-living-room.jpg", "The living room and fireplace"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-kitchen.jpg", "The kitchen and island"),
    image("main", "09-powder-room.jpg", "A powder room in blue paper"),
    image("main", "10-bedroom.jpg", "A bedroom in blue"),
    image("main", "11-primary-bath.jpg", "The primary bath"),
  ],
};
