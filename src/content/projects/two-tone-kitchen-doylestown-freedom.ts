import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/two-tone-kitchen-doylestown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/two-tone-kitchen-doylestown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/two-tone-kitchen-doylestown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "two-tone-kitchen-doylestown-freedom",
  title: "A Two-Tone Kitchen — Doylestown",
  description:
    "Interior photography of a two-tone kitchen with wood-grain and white cabinetry, a gas fireplace family room and a blue-tiled powder room in Doylestown, PA, by Freedom General Contractors, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-06",
      source: { system: "hdphotohub", siteId: 2246992 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "OM Media photographed this Freedom General Contractors project in Doylestown in June 2025.",
    "The photos show warm wood cabinetry paired with white, iron lantern pendants, a bright family room with a fireplace, crisp hardware details and a blue-accented powder room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with wood-grain cabinets, a black sliding barn-style door and an island with stools"),
    image("main", "02-photo-02.jpg", "Family room with a grey sectional, fireplace and iron chandelier"),
    image("main", "03-photo-03.jpg", "Bright family room with a fireplace, mounted television and windows on two walls"),
    image("main", "04-photo-04.jpg", "Galley view of wood cabinets, stainless appliances and a patterned runner"),
    image("main", "05-photo-05.jpg", "White panelled wall with a seating nook beyond"),
    image("main", "06-photo-06.jpg", "Close-up of a brushed metal bar pull on wood-grain cabinetry"),
    image("main", "07-photo-07.jpg", "White island with gold-accented stools beneath lantern pendants"),
    image("main", "08-photo-08.jpg", "Powder room with a blue patterned wall and wood vanity"),
  ],
};
