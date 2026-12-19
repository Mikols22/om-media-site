import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/garden-girl-company-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/garden-girl-company-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/garden-girl-company-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "garden-girl-company-new-hope",
  title: "The Garden Girl Company — New Hope",
  description:
    "A brand shoot for a New Hope garden company — the estate gardens they keep, from the air and up close, and the crew at work in them.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-11",
      source: { system: "hdphotohub", siteId: 2296736 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Brand photography", "Garden photography", "Aerial photography"],

  credits: [
    {
      name: "The Garden Girl Company",
      role: "Client",
    },
  ],

  intro: [
    "A garden company's work changes every week, so the shoot was timed for early summer when the beds were full: roses along the fence, planters spilling over at the door, the pool garden in flower. The aerials show the scale of the property they look after; the close frames show the planting itself.",
    "The brand half follows the team — watering, unloading mulch from the truck, working the beds — because a client choosing a garden company is choosing the people who will be on their property every week.",
  ],

  images: [
    image("main", "01-estate-aerial.jpg", "The property and its gardens from the air"),
    image("main", "02-terrace-aerial.jpg", "The terrace and planting from directly above"),
    image("main", "03-house.jpg", "The house and its planted front"),
    image("main", "04-roses.jpg", "Roses along the fence beside a stone path"),
    image("main", "05-pool-garden.jpg", "The pool garden and pavilion"),
    image("main", "06-planter.jpg", "A large planter by the pool"),
    image("main", "07-flowers.jpg", "Flowers in a mixed bed, up close"),
    image("main", "08-planter-detail.jpg", "A planter spilling over on the brick terrace"),
    image("main", "09-watering.jpg", "Watering the beds along the house"),
    image("main", "10-truck.jpg", "Unloading mulch from the company truck"),
  ],
};
