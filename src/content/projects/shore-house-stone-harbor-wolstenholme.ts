import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-stone-harbor-wolstenholme";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-stone-harbor-wolstenholme/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-stone-harbor-wolstenholme.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-stone-harbor-wolstenholme",
  title: "A Modern Shore House — Stone Harbor",
  description:
    "A new house in Stone Harbor — designed by Wolstenholme Associates, built by McLaughlin Construction, cabinetry by Village Handcrafted.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-07-14",
      source: { system: "hdphotohub", siteId: 2429036 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Twilight photography", "Interior photography"],

  credits: [
    {
      name: "John Wolstenholme",
      role: "Architect",
      company: "Wolstenholme Associates",
    },
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "The front of this house is three gables in a row, one of them clad dark, with tall glass under each — a facade that only really works lit from inside, so it is shot at twilight from the street and again from the back over the pool.",
    "The interior is white oak, white paint and black steel windows, broken up by one dark move in each room: charcoal built-ins in the living room, a red-lacquered bar, a green-grey cabinet wall in a bedroom. Those are the cabinetmaker's frames, and the set gives each of them room.",
  ],

  images: [
    image("main", "01-twilight-front.jpg", "The three-gabled front at twilight"),
    image("main", "02-twilight-pool.jpg", "The back of the house over the lit pool"),
    image("main", "03-front.jpg", "The front by day"),
    image("main", "04-great-room.jpg", "The great room under a vaulted ceiling and gable window"),
    image("main", "05-living-room.jpg", "Living room with charcoal built-ins and black steel windows"),
    image("main", "06-kitchen.jpg", "Kitchen with a sage island and white cabinetry"),
    image("main", "07-range.jpg", "The range in polished steel"),
    image("main", "08-bar.jpg", "A bar lined in red behind dark cabinetry"),
    image("main", "09-bedroom.jpg", "A bedroom with a wall of green-grey cabinets"),
    image("main", "10-shower.jpg", "A shower in deep blue tile"),
    image("main", "11-porch.jpg", "Hanging chairs on the porch over the pool"),
    image("main", "12-bunk-room.jpg", "A built-in bunk room"),
  ],
};
