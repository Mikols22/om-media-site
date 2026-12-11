import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/billiards-room-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/billiards-room-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/billiards-room-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtwcf01kn3mnp28l8rt7v. */
export const project: Project = {
  slug: "billiards-room-doylestown",
  title: "Billiards Room & Mudroom — Doylestown",
  description:
    "A walnut-panelled billiards room in teal, and a sage mudroom — photographed for the designer, down to the rack of balls on the slate.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-01-06",
      source: { system: "crm", projectId: "cmnnbtwcf01kn3mnp28l8rt7v" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "Teal above walnut panelling, a full-size table, a bar set into the wall and a dartboard in the corner. A room built to be dark, photographed dark.",
    "The mudroom at the other end of the house is the opposite — sage green, white light, brass hooks. Both are shot the same way: wide enough to read the room, then close enough to read the work.",
  ],

  images: [
    image("main", "01-lounge-panelled.jpg", "Panelled lounge with a navy sectional and a low ottoman"),
    image("main", "02-billiards-table.jpg", "Billiards room with a walnut table under pendants against teal walls"),
    image("main", "03-bar-wine-storage.jpg", "A bar with wine storage set into the panelled wall"),
    image("main", "04-dartboard-nook.jpg", "Dartboard set into the panelling with leather stools below"),
    image("main", "05-rack-of-balls.jpg", "The rack of balls and cue on the slate, raking light across them"),
    image("main", "06-mudroom-sage.jpg", "Mudroom with sage lockers, a bench and a patterned runner"),
    image("main", "07-coat-hooks-bag.jpg", "Coat hooks on beadboard with a bag and coat hanging"),
    image("main", "08-brass-hooks.jpg", "Detail of brass double hooks on sage panelling"),
    image("main", "09-marble-edge.jpg", "Detail of the marble countertop edge over timber"),
    image("main", "10-window-seat.jpg", "A window seat set into the panelled bay"),
  ],
};
