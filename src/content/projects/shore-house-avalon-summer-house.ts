import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-avalon-summer-house";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-avalon-summer-house/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-avalon-summer-house.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-avalon-summer-house",
  title: "A Shore House — Avalon",
  description:
    "A new shore house in Avalon shot for the four firms who made it — the architect, the interior designers, the metalworker and the furnishings showroom.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-14",
      source: { system: "hdphotohub", siteId: 2512711 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design", "architecture", "commercial"],
  services: ["Architectural photography", "Interior photography", "Twilight photography", "Aerial photography"],

  credits: [
    {
      name: "Summer House Design Group",
      role: "Interior Designer",
    },
    {
      name: "Paul Kiss",
      role: "Architect",
      company: "OSK Architecture",
    },
    {
      name: "Sonoma Welding",
      role: "Metalwork",
    },
    {
      name: "Island Home Showroom",
      role: "Furnishings",
    },
  ],

  intro: [
    "Four clients, one house, and each wanted something different from the same day: the architect the massing at dusk and the plan from above, the designers the rooms and the people behind them, the metalworker the stair rail that curls up three storeys, the showroom the furniture in place. The set is built so every firm gets its frames without any of them looking like a different house.",
    "The stair is the centrepiece, so it is shot three ways — across the living room, straight up the well past the glass chandeliers, and straight down. The exteriors are taken at twilight with every window lit and the pool on, which is the one time of day a three-storey house on a narrow lot can be seen whole.",
  ],

  images: [
    image("main", "01-twilight-front.jpg", "The house at twilight from the street, every window lit"),
    image("main", "02-twilight-pool.jpg", "The back of the house and the pool from the air at dusk"),
    image("main", "03-pool.jpg", "The pool and pool house at dusk"),
    image("main", "04-living-and-stair.jpg", "The living room under a curving staircase and oak-panelled wall"),
    image("main", "05-kitchen.jpg", "Kitchen with a navy island and woven stools"),
    image("main", "06-dining.jpg", "Round dining table under a brass chandelier"),
    image("main", "07-chandeliers.jpg", "Glass chandeliers hanging in the stairwell, from above"),
    image("main", "08-stair-well.jpg", "Looking up the curved stair"),
    image("main", "09-porch.jpg", "Screened porch with sofas and a dining table"),
    image("main", "10-primary-bedroom.jpg", "Primary bedroom under a timber beam, balcony doors open"),
    image("main", "11-powder-room.jpg", "A blue sink and glass sconce in the powder room"),
    image("main", "12-designers.jpg", "The two designers on the stair"),
  ],
};
