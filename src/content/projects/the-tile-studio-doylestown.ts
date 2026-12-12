import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/the-tile-studio-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/the-tile-studio-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/the-tile-studio-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo04ij0z0004ky04l5ba9h3k. */
export const project: Project = {
  slug: "the-tile-studio-doylestown",
  title: "The Tile Studio",
  description:
    "A brand shoot for The Tile Studio in Doylestown — the showroom, the samples, the staff, and selections actually being made.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-06-12",
      source: { system: "crm", projectId: "cmo04ij0z0004ky04l5ba9h3k" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Brand photography", "Interior photography", "Headshots"],

  credits: [
    {
      name: "Dave Mastrangelo",
      role: "Client",
      company: "The Tile Studio",
    },
  ],

  intro: [
    "A showroom is a hard thing to photograph well, because what it sells is choice and choice looks like clutter. Shot badly it is a wall of small rectangles.",
    "So the set works at three distances. The room, so you understand the scale of what is stocked. Runs and racks, so the range reads as range rather than noise. Then single drawers and boxes, where one colour can actually be judged.",
    "The people frames are selections being made, not staff standing still. Someone pulling a sample off a wall and holding it against another is what the business does, and it is far more useful than a posed group.",
    "Headshots came out of the same day, against the showroom rather than a backdrop — which means the whole team's portraits place them where they work.",
  ],

  images: [
    image("main", "01-the-branded-wall.jpg", "The showroom's name on the wall"),
    image("main", "02-showroom-wide.jpg", "The showroom, wide"),
    image("main", "03-a-drawer-of-colours.jpg", "A drawer of colours"),
    image("main", "04-patterned-tiles.jpg", "Patterned tile on the wall"),
    image("main", "05-sample-box.jpg", "A sample box, open"),
    image("main", "06-a-display-run.jpg", "A display run"),
    image("main", "07-with-samples.jpg", "A designer with samples"),
    image("main", "08-at-the-table.jpg", "At the selection table"),
    image("main", "09-a-consultation.jpg", "A consultation in progress"),
    image("main", "10-reaching-for-a-sample.jpg", "Reaching for a sample"),
    image("main", "11-staff-portrait-one.jpg", "Staff portrait, shot in the showroom"),
    image("main", "12-staff-portrait-two.jpg", "Staff portrait, shot in the showroom"),
    image("main", "13-showroom-and-stools.jpg", "The showroom from the far end"),
    image("main", "14-a-rack-of-samples.jpg", "A rack of samples"),
  ],
};
