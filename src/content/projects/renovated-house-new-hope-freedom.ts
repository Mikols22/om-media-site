import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/renovated-house-new-hope-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/renovated-house-new-hope-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/renovated-house-new-hope-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "renovated-house-new-hope-freedom",
  title: "A Renovated House — New Hope",
  description:
    "A whole-house renovation in New Hope by Freedom General Contractors — a new great room with a wall of glass, and a kitchen in cream and quartzite.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-02",
      source: { system: "hdphotohub", siteId: 2240815 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography", "Detail photography", "Aerial photography"],

  credits: [
    {
      name: "Steve Turbyfill",
      role: "General Contractor",
      company: "Freedom General Contractors",
    },
  ],

  intro: [
    "The big change in this house is the great room: a vaulted addition with windows on three sides looking straight into the trees. It is shot square to its fireplace wall at the hour when the outside and inside exposures are close, so the view reads without the room going dark.",
    "The kitchen is all cream cabinetry and a wild, rust-veined quartzite, and the set spends time on it — the hood and open shelves, the slab up close, the brass pulls against the stone. The aerial at the start shows how the addition sits on the back of the original house.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and new addition from the air"),
    image("main", "02-house.jpg", "The house across the lawn"),
    image("main", "03-great-room.jpg", "The great room with windows on three sides"),
    image("main", "04-fireplace-wall.jpg", "The fireplace wall between two big windows"),
    image("main", "05-kitchen.jpg", "The kitchen in cream cabinetry with an island"),
    image("main", "06-range.jpg", "The range under a plaster hood and open shelves"),
    image("main", "07-quartzite.jpg", "The quartzite slab up close"),
    image("main", "08-pulls.jpg", "Brass pulls against the quartzite"),
    image("main", "09-dining.jpg", "The dining room and a long timber table"),
    image("main", "10-bedroom.jpg", "A bedroom opening to the garden"),
    image("main", "11-copper-sink.jpg", "A copper vessel sink and brass faucet"),
  ],
};
