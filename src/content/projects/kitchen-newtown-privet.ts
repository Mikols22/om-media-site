import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-newtown-privet";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-newtown-privet/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-newtown-privet.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbv91903rd3mnp67quq8ma. */
export const project: Project = {
  slug: "kitchen-newtown-privet",
  title: "A Kitchen in Newtown",
  description:
    "One kitchen, photographed properly — oak and navy cabinetry, a plaster hood, unlacquered brass and a professional range.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-01-17",
      source: { system: "crm", projectId: "cmnnbv91903rd3mnp67quq8ma" },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "A single-room shoot. No other part of the house was photographed, which concentrates the job: every frame has to add something about this one room.",
    "Oak on the island and the tall units, navy on the base runs, a plaster hood over the range, brass throughout.",
    "The panelled refrigerator standing open is in here because a client who is choosing between a panelled and a stainless fridge wants to see what panelled actually looks like.",
  ],

  images: [
    image("main", "01-kitchen-wide.jpg", "The kitchen with its long island and pendant lights"),
    image("main", "02-kitchen-from-end.jpg", "The kitchen from the far end with the hood beyond"),
    image("main", "03-range-plaster-hood.jpg", "The range below a plaster hood between oak cabinets"),
    image("main", "04-navy-pantry.jpg", "Navy pantry cabinetry with brass hardware"),
    image("main", "05-navy-galley.jpg", "The navy galley run below the window"),
    image("main", "06-range-top.jpg", "The range top with pans and a stone surround"),
    image("main", "07-panelled-fridge.jpg", "The panelled refrigerator standing open"),
    image("main", "08-range-wall.jpg", "The range wall with the hood and tall units"),
    image("main", "09-range-detail.jpg", "Range knobs against the oak cabinet front"),
    image("main", "10-brass-hardware.jpg", "Brass hardware on the navy drawer fronts"),
  ],
};
