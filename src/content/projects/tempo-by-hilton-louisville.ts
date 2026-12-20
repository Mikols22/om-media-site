import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/tempo-by-hilton-louisville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/tempo-by-hilton-louisville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/tempo-by-hilton-louisville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "tempo-by-hilton-louisville",
  title: "Tempo by Hilton — Louisville",
  description:
    "Hotel photography for Tempo by Hilton in Louisville, Kentucky — a terrazzo lobby bar, a rooftop bar and terrace at sunset, and a dining room hung with Derby art.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-01",
      source: { system: "manual" },
    },
  ],

  locality: "Louisville, KY",

  industries: ["hospitality", "food-and-bev"],
  services: ["Hotel photography", "Interior photography", "Twilight photography"],

  credits: [
    {
      name: "Tempo by Hilton",
      role: "Hotel",
    },
  ],

  intro: [
    "OM Media photographed the Tempo by Hilton in Louisville in July 2024, from the lobby bar at midday to the rooftop at sunset.",
    "Terrazzo floors, brass-and-glass lighting, a marble-topped rooftop bar and a skyline terrace give the hotel a polished, social energy.",
  ],

  images: [
    image("main", "01-rooftop-sunset.jpg", "Rooftop terrace at Tempo by Hilton Louisville at sunset, with globe pendants and skyline views"),
    image("main", "02-lobby-bar.jpg", "Lobby bar with terrazzo floor, brass ring pendants and a cognac banquette at Tempo by Hilton Louisville"),
    image("main", "03-rooftop-bar.jpg", "Marble-topped rooftop bar with brass glass racks and blue leather stools at Tempo by Hilton Louisville"),
    image("main", "04-rooftop-terrace.jpg", "Covered rooftop terrace with woven chairs and a wood-clad wall overlooking Louisville"),
    image("main", "05-dining-room.jpg", "Dining room with round tables, globe chandeliers and a horse-racing triptych at Tempo by Hilton Louisville"),
  ],
};
