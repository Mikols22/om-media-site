import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-farmhouse-stone-harbor-outside-interiors";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-farmhouse-stone-harbor-outside-interiors/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-farmhouse-stone-harbor-outside-interiors.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-farmhouse-stone-harbor-outside-interiors",
  title: "A Modern Farmhouse — Stone Harbor",
  description:
    "Interiors by Outside Interiors in a new Stone Harbor house — a white great room under a vaulted ceiling, a glass stair, a long pool and a pool house.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-05-13",
      source: { system: "hdphotohub", siteId: 530341 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Architectural photography", "Detail photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "Inside, the house is one big white room under a vaulted ceiling with a wall of glass at the gable end, and the designers furnished it in grey and soft blue to keep it calm. The glass and oak stair, the wave-print wallpaper at the bar and the patterned headboard in the primary bedroom are the details that carry the scheme.",
    "Outside there is a long lap pool, a pool house with a glass wall, and a covered outdoor dining room, all in pale stone — shot under a clear sky to keep the whites clean.",
  ],

  images: [
    image("main", "01-front.jpg", "The house from the street"),
    image("main", "02-great-room.jpg", "The great room under its vaulted ceiling"),
    image("main", "03-dining.jpg", "Dining and living under the gable window"),
    image("main", "04-kitchen.jpg", "The white kitchen and island"),
    image("main", "05-stair.jpg", "The oak and glass stair"),
    image("main", "06-bar.jpg", "A bar against wave-print wallpaper"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom and its patterned headboard"),
    image("main", "08-pool.jpg", "The long pool and pool house"),
    image("main", "09-outdoor-dining.jpg", "Covered outdoor dining by the pool"),
    image("main", "10-roof-deck.jpg", "The roof deck"),
  ],
};
