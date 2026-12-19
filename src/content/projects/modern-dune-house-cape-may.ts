import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-dune-house-cape-may";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-dune-house-cape-may/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-dune-house-cape-may.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-dune-house-cape-may",
  title: "A Modern Dune House — Cape May",
  description:
    "Interiors by Outside Interiors in a modern house on the dunes at Cape May — wood ceilings, sage cabinetry, a hanging fireplace and the ocean through every window.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-04-27",
      source: { system: "hdphotohub", siteId: 876105 },
    },
  ],

  locality: "Cape May, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Aerial photography", "Brand photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "The house is modern and warm — timber ceilings, a floating steel stair, a hanging fireplace — and the designers softened it with sage-green cabinetry, cream upholstery and a powder room in bold yellow paper. The interiors are shot toward the windows to keep the dunes in the background.",
    "The aerials show why it was built here, on the edge of the dune with the bay and the ocean both in sight. The team portraits at the end were taken in the breakfast nook for the studio's own brand.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house on the dunes from the air"),
    image("main", "02-dunes.jpg", "The dunes and the water beyond"),
    image("main", "03-great-room.jpg", "The great room with a hanging fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen in sage and white oak"),
    image("main", "05-counter-detail.jpg", "Quartzite and brass on sage cabinetry"),
    image("main", "06-bedroom.jpg", "A bedroom with a four-poster bed"),
    image("main", "07-powder-room.jpg", "A powder room in yellow floral paper"),
    image("main", "08-stair.jpg", "The floating stair in steel and oak"),
    image("main", "09-porch.jpg", "The covered porch over the dunes"),
    image("main", "10-team.jpg", "The design team in the breakfast nook"),
  ],
};
