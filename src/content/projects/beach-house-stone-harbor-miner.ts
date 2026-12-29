import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-stone-harbor-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-stone-harbor-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-stone-harbor-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-stone-harbor-miner",
  title: "A Beach House — Stone Harbor",
  description:
    "Interior photography of a coastal beach house in Stone Harbor, NJ, built by D.L. Miner Construction, with blue-and-white bunk rooms, a white kitchen and airy living spaces. Photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-04",
      source: { system: "hdphotohub", siteId: 563735 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this D.L. Miner Construction beach house in May 2022.",
    "Standouts include gingham-dressed bunk beds, a bright open kitchen and living room, and a wallpapered powder room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with tall windows, a round mirror and white bedding"),
    image("main", "02-photo-02.jpg", "Sitting nook with a blue armchair and patterned ottoman"),
    image("main", "03-photo-03.jpg", "Built-in bunk beds with blue gingham bedding"),
    image("main", "04-photo-04.jpg", "Bedroom with a white upholstered headboard and wicker sconces"),
    image("main", "05-photo-05.jpg", "Open kitchen and living area with white cabinetry and pendant lights"),
    image("main", "06-photo-06.jpg", "Living room with white sofas, a kitchen island and large windows"),
    image("main", "07-photo-07.jpg", "Powder room with blue wallpaper, a rattan mirror and white sink"),
    image("main", "08-photo-08.jpg", "Glass-enclosed shower with white tile"),
  ],
};
