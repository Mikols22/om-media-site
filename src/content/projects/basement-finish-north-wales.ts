import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/basement-finish-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/basement-finish-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/basement-finish-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "basement-finish-north-wales",
  title: "A Finished Lower Level — North Wales",
  description:
    "A Total Pro Contracting basement finish in North Wales, shot from bare drywall to the lit stair.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-11-24",
      source: { system: "hdphotohub", siteId: 2666259 },
    },
  ],

  locality: "North Wales, PA",

  industries: ["commercial"],
  services: ["Construction progress photography", "Interior photography"],

  credits: [
    {
      name: "Luke Kleiger",
      role: "General Contractor",
      company: "Total Pro Contracting",
    },
  ],

  intro: [
    "A basement finish is a hard thing to sell in pictures: the finished room is a carpeted box, and everything that makes it good — the waterproof board behind the shower, the stair rebuilt with new treads, the trim cut in by hand — is covered up by the end.",
    "So this set follows the job. The early frames show the shower board and the work in progress with the crew in them; the later ones show the stair finished with lit treads and the rooms in use, which is the point a homeowner is paying for.",
  ],

  images: [
    image("main", "01-shower-board.jpg", "Waterproof board on the shower walls"),
    image("main", "02-in-progress.jpg", "The basement mid-finish, tools on the floor"),
    image("main", "03-cutting.jpg", "The saw set up in the finished room"),
    image("main", "04-stair-treads.jpg", "Fitting new treads on the stair"),
    image("main", "05-trim.jpg", "Nailing trim at a doorway"),
    image("main", "06-new-stair.jpg", "The rebuilt stair before the rail went on"),
    image("main", "07-stair-from-side.jpg", "The new stair from the side"),
    image("main", "08-lit-stair.jpg", "The finished stair with lit treads"),
    image("main", "09-family-room.jpg", "The finished family room"),
    image("main", "10-spare-room.jpg", "A finished room under two wall lights"),
  ],
};
