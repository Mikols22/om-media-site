import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/44-bancroft-mills-wilmington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/44-bancroft-mills-wilmington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/44-bancroft-mills-wilmington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbv1ty03f33mnpvz3g7cg2. */
export const project: Project = {
  slug: "44-bancroft-mills-wilmington",
  title: "44 Bancroft Mills Rd, Wilmington",
  description:
    "A converted mill on the Brandywine — a white industrial building standing in the water, with a modern loft inside it.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-04-08",
      source: { system: "crm", projectId: "cmnnbv1ty03f33mnpvz3g7cg2" },
    },
  ],

  address: "44 Bancroft Mills Rd, Wilmington, DE",
  locality: "Wilmington, DE",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joey Fragomele",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The building is the listing. A nineteenth-century mill, rebuilt in white, sitting directly over the Brandywine with the water running under it. We shot it from the far bank so the river is in the frame rather than implied.",
    "Inside it has been taken modern without losing the volume: black steel windows, a marble fireplace wall, dark cabinetry against pale oak, and a reclaimed-timber bar. The best rooms are the ones where the river shows up through the glass.",
  ],

  images: [
    image("main", "01-mill-over-river.jpg", "The white mill building standing over the Brandywine with the water running beneath"),
    image("main", "02-mill-from-water.jpg", "The building from the far bank, the river in the foreground"),
    image("main", "03-living-steel-windows.jpg", "Living room with black steel windows and a timber dining table"),
    image("main", "04-open-plan.jpg", "Open living and kitchen with oak floors and a wall of windows"),
    image("main", "05-kitchen-waterfall.jpg", "Kitchen with a waterfall island in dark stone and timber cabinetry"),
    image("main", "06-kitchen-stools.jpg", "The kitchen island with stools and the range wall behind"),
    image("main", "07-marble-fireplace.jpg", "Marble fireplace wall with a television above and art either side"),
    image("main", "08-freestanding-tub.jpg", "Freestanding tub under a chandelier against a textured wall"),
    image("main", "09-shower-tile.jpg", "Detail of the mottled blue tile and chrome fittings in the shower"),
    image("main", "10-brandywine.jpg", "The Brandywine running through the trees below the property"),
  ],
};
