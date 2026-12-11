import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/brand-shoot-newtown-frost-ln";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/brand-shoot-newtown-frost-ln/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/brand-shoot-newtown-frost-ln.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtw9u01ki3mnpawy17n66. */
export const project: Project = {
  slug: "brand-shoot-newtown-frost-ln",
  title: "Brand Shoot — Newtown",
  description:
    "A lifestyle shoot in a Newtown house — someone actually living in the rooms, which is the whole point of the category.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-08-09",
      source: { system: "crm", projectId: "cmnnbtw9u01ki3mnpawy17n66" },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Lifestyle photography", "Interior photography"],


  intro: [
    "Interiors photographed with people in them are a different discipline. The room still has to be right, but now there is someone moving through it and the frame has to be made in the half-second where both work.",
    "Shot through a morning: styling a bedside table, the family on the mudroom bench, the dog in the window. The empty-room frames are here too, because a brand shoot needs both.",
  ],

  images: [
    image("main", "01-styling-bedside.jpg", "Someone arranging flowers on a bedside table in morning light"),
    image("main", "02-family-mudroom.jpg", "A family seated together on the mudroom bench"),
    image("main", "03-primary-bedroom.jpg", "Primary bedroom under exposed beams with a bench at the foot of the bed"),
    image("main", "04-bedroom-bench.jpg", "Bedroom with a timber bench and linen bedding"),
    image("main", "05-mudroom-lockers.jpg", "Sage green mudroom lockers below a skylight"),
    image("main", "06-stone-vanity.jpg", "Vanity against a stone wall with a black framed mirror"),
    image("main", "07-child-bedroom.jpg", "A child's room in pale blue with a toy giraffe beside the bed"),
    image("main", "08-dog-window.jpg", "A dog curled on a bean bag in the window"),
    image("main", "09-arched-shelving.jpg", "Arched black shelving beside an oak chest of drawers"),
    image("main", "10-curtain-detail.jpg", "Detail of a patterned curtain on its rod"),
  ],
};
