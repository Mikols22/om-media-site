import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/baci-ristorante-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/baci-ristorante-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/baci-ristorante-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbu8hm023y3mnplmzd3n5x. */
export const project: Project = {
  slug: "baci-ristorante-doylestown",
  title: "Baci Ristorante",
  description:
    "Baci Ristorante in Doylestown — the dining rooms, the bar and the plates, shot in one visit for menus and social.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-04-28",
      source: { system: "crm", projectId: "cmnnbu8hm023y3mnplmzd3n5x" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["hospitality"],
  services: ["Restaurant photography", "Food photography", "Interior photography"],

  credits: [
    {
      name: "Baci Ristorante",
      role: "Client",
    },
  ],

  intro: [
    "A restaurant has to be photographed twice over in the same afternoon: the rooms while they are empty and clean, and the food while it is hot. The two jobs want opposite light and opposite lenses, and service does not wait.",
    "The rooms were shot first, warm and low, so the timber and the brick keep their colour rather than going grey under the ceiling lights. Then the plates, one at a time, straight off the pass.",
    "The patio with the fountain is the frame that gets used most — it is the one that says you can sit outside.",
  ],

  images: [
    image("main", "01-dining-room.jpg", "The dining room under its timber beams"),
    image("main", "02-bar.jpg", "The long bar with its bottles lit from behind"),
    image("main", "03-patio-fountain.jpg", "The patio with the stone fountain and tables set out"),
    image("main", "04-dining-laid.jpg", "The formal dining room laid up for service"),
    image("main", "05-entrance.jpg", "The entrance with the Baci sign and planting"),
    image("main", "06-clams-linguine.jpg", "Clams and linguine, straight off the pass"),
    image("main", "07-gnocchi.jpg", "Gnocchi in a rich tomato sauce"),
    image("main", "08-fish.jpg", "A fish course plated with a lemon sauce"),
    image("main", "09-dessert.jpg", "Dessert with berries and chocolate"),
    image("main", "10-salad.jpg", "A salad with tomato and fresh mozzarella"),
  ],
};
