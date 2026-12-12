import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-stone-harbor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-stone-harbor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-stone-harbor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmubgjrrq0005gm0arvec7jq6. */
export const project: Project = {
  slug: "shore-house-stone-harbor",
  title: "A Shore House — Stone Harbor",
  description:
    "A bayfront house in Stone Harbor photographed for the architect, the designer and the cabinetmaker — walnut joinery, a plaster-hooded range, and the water at sunset.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-09-17",
      source: { system: "crm", projectId: "cmubgjrrq0005gm0arvec7jq6" },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography", "Detail photography"],

  credits: [
    {
      name: "Paul Kiss",
      role: "Architect",
      company: "OSK Architecture",
    },
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
    {
      name: "Hargest Cabinetry",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "One shoot, three clients, three different things to prove. The architect needs the building against the sky and the water. The designer needs the rooms as compositions. The cabinetmaker needs the joinery at arm's length, where the grain and the hardware read.",
    "So the set is shot at three distances on purpose rather than as one walk-through, and every frame here belongs to one of the three.",
    "The house carries walnut right through — panelled doors, an arched bar, glazed cabinets — against white plaster and a navy dining room. The plaster hood over the range is the piece everything else is arranged around.",
    "The exteriors wait for the sun to drop behind the bay, which is the half hour when a shingled house stops being grey and the lit windows start doing the work.",
  ],

  images: [
    image("main", "01-house-sunset.jpg", "The house at sunset with its windows lit"),
    image("main", "02-house-from-water.jpg", "The house seen from the water at dusk"),
    image("main", "03-pool-bay.jpg", "The pool at sunset above the bay"),
    image("main", "04-plaster-hood.jpg", "The arched plaster hood above the range"),
    image("main", "05-walnut-kitchen.jpg", "The walnut kitchen"),
    image("main", "06-navy-dining.jpg", "The navy dining room with its gold chairs"),
    image("main", "07-arched-cabinet.jpg", "An arched glazed cabinet of china"),
    image("main", "08-walnut-panel.jpg", "Walnut panelling, close"),
    image("main", "09-powder-room.jpg", "The powder room in blue and white"),
    image("main", "10-bunk-room.jpg", "The bunk room in blue stripes"),
    image("main", "11-primary-bedroom.jpg", "The principal bedroom"),
    image("main", "12-moroccan-tile.jpg", "The bar behind its Moroccan tile"),
    image("main", "13-roof-deck.jpg", "The roof deck and the flag above the bay"),
    image("main", "14-brass-sconce.jpg", "A brass sconce against walnut"),
  ],
};
