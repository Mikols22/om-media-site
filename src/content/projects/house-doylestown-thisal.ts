import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-doylestown-thisal";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-doylestown-thisal/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-doylestown-thisal.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbumqf02p83mnpuot9t6je. */
export const project: Project = {
  slug: "house-doylestown-thisal",
  title: "A House in Doylestown",
  description:
    "A whole-house interior photographed for the designer — a vaulted living room in black steel and white, and the bathrooms shot one at a time.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-05-13",
      source: { system: "crm", projectId: "cmnnbumqf02p83mnpuot9t6je" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "The main room is the argument: a vaulted ceiling, black steel windows on two sides, a stone fireplace and a lot of art. Photographed to keep the pictures readable rather than flattening them with fill.",
    "The rest is a careful run through the bathrooms and the kitchen, plus the fittings that set the tone — star pendants in the stair hall, a green zellige shower, picture lights over the art.",
  ],

  images: [
    image("main", "01-living-vaulted.jpg", "Living room under a vaulted ceiling with black steel windows on two walls"),
    image("main", "02-living-stone-fireplace.jpg", "Stone fireplace with a timber mantel and seating facing"),
    image("main", "03-kitchen-dark-island.jpg", "Kitchen with a dark island, leather stools and white cabinetry"),
    image("main", "04-range-copper.jpg", "Range with a copper pan against a full marble splashback"),
    image("main", "05-powder-mural.jpg", "Powder room with a blue-green mural wallpaper and a dark vanity"),
    image("main", "06-shower-green-zellige.jpg", "Shower in green zellige tile with brass fittings"),
    image("main", "07-primary-bath.jpg", "Primary bath with a freestanding tub and twin oak vanities"),
    image("main", "08-kitchen-dining-wide.jpg", "Kitchen and dining in one view with art along the wall"),
    image("main", "09-star-pendants.jpg", "Star-shaped pendants hanging in the stair hall"),
    image("main", "10-oak-vanity-mirror.jpg", "Oak vanity with a gilt mirror and a brass sconce"),
  ],
};
