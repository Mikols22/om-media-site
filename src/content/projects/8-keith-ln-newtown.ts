import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-keith-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-keith-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-keith-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-keith-ln-newtown",
  title: "8 Keith Ln, Newtown",
  description:
    "A Newtown house with a resort back yard — a covered outdoor room with a fireplace and kitchen, and a freeform pool with a grotto and spa.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-06",
      source: { system: "hdphotohub", siteId: 2448534 },
    },
  ],

  address: "8 Keith Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Mesina Rutstein",
      role: "Listing Agent",
    },
  ],

  intro: [
    "This listing was all about the outdoor space, and the shoot was too: a timber-ceilinged outdoor room with a stone fireplace and full kitchen, then a freeform pool with a rock grotto, a raised spa and lush planting all round, shot from the ground and the air.",
  ],

  images: [
    image("main", "01-rear.jpg", "The back of the house and covered patio"),
    image("main", "02-outdoor-room.jpg", "The covered outdoor room and fireplace"),
    image("main", "03-outdoor-kitchen.jpg", "The outdoor kitchen"),
    image("main", "04-pool.jpg", "The pool and grotto"),
    image("main", "05-pool-wide.jpg", "The pool, spa and gardens"),
    image("main", "06-aerial.jpg", "The pool and gardens from the air"),
    image("main", "07-overhead.jpg", "The pool from directly above"),
    image("main", "08-front.jpg", "The house from the front"),
  ],
};
