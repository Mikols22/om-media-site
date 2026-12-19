import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-in-stone-new-hope-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-in-stone-new-hope-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-in-stone-new-hope-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-in-stone-new-hope-gemmi",
  title: "A Kitchen in Stone — New Hope",
  description:
    "A Gemmi Construction kitchen in New Hope built against an old fieldstone wall — white cabinetry, pine floors and a brass pot filler set into the stone.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-01-29",
      source: { system: "hdphotohub", siteId: 1924834 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "The stone wall is the reason this kitchen looks the way it does. It was kept and cleaned rather than covered, and the new kitchen was built against it — the range sits under it, the pot filler is fixed straight into it, and a plant grows out of a crevice by the breakfast nook.",
    "So the set alternates between the room and the wall: wide frames down the length of the kitchen to the garden doors, and close ones of the stone, the brass and the joinery where the new work meets the old.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "The kitchen from the range end toward the garden"),
    image("main", "02-island.jpg", "The island and the stone wall beyond"),
    image("main", "03-breakfast-nook.jpg", "Breakfast nook against the fieldstone wall"),
    image("main", "04-kitchen-wide.jpg", "White cabinetry and the brick-and-stone range wall"),
    image("main", "05-pot-filler.jpg", "A brass pot filler fixed into the stone"),
    image("main", "06-pot-filler-detail.jpg", "The pot filler arm against the stonework"),
    image("main", "07-shelf.jpg", "An open shelf with an under-light"),
    image("main", "08-stone-detail.jpg", "A plant growing from the old stone wall"),
    image("main", "09-dining.jpg", "Dining room built-ins and a long table"),
    image("main", "10-kitchen-length.jpg", "The length of the kitchen on pine floors"),
  ],
};
