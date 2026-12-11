import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/501-glen-arbor-dr-penn-wynne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/501-glen-arbor-dr-penn-wynne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/501-glen-arbor-dr-penn-wynne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmot2g3mc0003jl04tzxoxq6o. */
export const project: Project = {
  slug: "501-glen-arbor-dr-penn-wynne",
  title: "501 Glen Arbor Dr, Penn Wynne",
  description:
    "A brick house in Penn Wynne with the azaleas out, staged mid-century and photographed in a morning.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-14",
      source: { system: "crm", projectId: "cmot2g3mc0003jl04tzxoxq6o" },
    },
  ],

  address: "501 Glen Arbor Dr, Penn Wynne, PA",
  locality: "Penn Wynne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Brick, bay windows and a mature garden, photographed the week the azaleas came out — which on a house this size is the difference between a listing and a good listing.",
    "Inside it has been staged with some restraint: mid-century seating, a spiral stair, and nothing fighting the light from the garden.",
  ],

  images: [
    image("main", "01-front-azaleas.jpg", "The brick front with azaleas in flower"),
    image("main", "02-aerial.jpg", "Overhead aerial of the house and garden"),
    image("main", "03-living-spiral-stair.jpg", "Living room with the spiral stair rising beside it"),
    image("main", "04-living-midcentury.jpg", "Living room with mid-century seating on a pale rug"),
    image("main", "05-kitchen.jpg", "Kitchen with white cabinetry and stainless appliances"),
    image("main", "06-dining.jpg", "Dining area beneath a glass pendant"),
    image("main", "07-family-bay.jpg", "Family room with a sectional in the bay window"),
    image("main", "08-bedroom.jpg", "Bedroom with a ceiling fan and windows on two walls"),
    image("main", "09-bath.jpg", "Bath with a pedestal basin and a patterned curtain"),
    image("main", "10-rear-garden.jpg", "The back garden under mature planting"),
  ],
};
