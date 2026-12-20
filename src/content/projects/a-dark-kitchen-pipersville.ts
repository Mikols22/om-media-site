import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-dark-kitchen-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-dark-kitchen-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-dark-kitchen-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmocyey0x0001le04mmgw5j0y. */
export const project: Project = {
  slug: "a-dark-kitchen-pipersville",
  title: "A Moody Designer Kitchen — Pipersville",
  description:
    "Interior photography of a moody designer kitchen in Pipersville, PA — charcoal cabinetry, marble and warm oak floors by JR Maxwell Builders and Color and Crown.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-29",
      source: { system: "crm", projectId: "cmocyey0x0001le04mmgw5j0y" },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["interior-design", "commercial"],
  services: ["Interior photography"],

  credits: [
    {
      name: "JR Maxwell Builders",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this kitchen in May 2026 for the builder and the designer.",
    "Charcoal cabinetry, a marble backsplash and a black marble fireplace give the home a rich, enveloping mood brightened by tall windows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Moody kitchen seen through an arched doorway"),
    image("main", "02-photo-02.jpg", "Charcoal cabinetry with a marble counter"),
    image("main", "03-photo-03.jpg", "Living room with a black marble fireplace"),
    image("main", "04-photo-04.jpg", "Blue powder room with a wood vanity"),
    image("main", "05-photo-05.jpg", "Range wall with marble backsplash and open shelves"),
    image("main", "06-photo-06.jpg", "Black fireplace with veined marble surround"),
    image("main", "07-photo-07.jpg", "Organised kitchen drawer with storage inserts"),
    image("main", "08-photo-08.jpg", "Warm oak floor detail by the cabinets"),
    image("main", "09-photo-09.jpg", "Black kitchen cabinets beneath a bright window"),
    image("main", "10-photo-10.jpg", "Arched view into the kitchen and breakfast area"),
  ],
};
