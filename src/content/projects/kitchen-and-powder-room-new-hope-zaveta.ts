import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-and-powder-room-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-and-powder-room-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-and-powder-room-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-and-powder-room-new-hope-zaveta",
  title: "Kitchen & Powder Room — New Hope",
  description:
    "A Zaveta Custom Homes renovation in New Hope — a pale grey kitchen with brass hardware, and a powder room in bold floral paper.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-05-30",
      source: { system: "hdphotohub", siteId: 2253026 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Travis Hutchison",
      role: "Builder",
      company: "Zaveta Custom Homes",
    },
  ],

  intro: [
    "Two rooms that could not be more different. The kitchen is soft grey cabinetry, white quartz and brushed brass, lit from big windows onto the fields, so it is shot bright and kept quiet, with the brass pulls and the range knobs brought in close to show the finish.",
    "The powder room is the opposite — a large-scale floral wallpaper, a green vanity and a speckled granite top — and it is shot tight, because in a room that small the pattern is the whole design.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "The kitchen island and stools under glass pendants"),
    image("main", "02-kitchen-wide.jpg", "The kitchen from the end of the island"),
    image("main", "03-kitchen-window.jpg", "The sink wall under a window onto the fields"),
    image("main", "04-sink.jpg", "A farmhouse sink and brass faucet"),
    image("main", "05-pendants.jpg", "Glass pendants over the island"),
    image("main", "06-range-knobs.jpg", "Brass knobs on the range"),
    image("main", "07-pulls.jpg", "Brushed brass pulls on grey cabinetry"),
    image("main", "08-place-setting.jpg", "A place setting on the island"),
    image("main", "09-powder-room.jpg", "The powder room in floral wallpaper with a green vanity"),
    image("main", "10-faucet.jpg", "A brass faucet against floral paper"),
  ],
};
