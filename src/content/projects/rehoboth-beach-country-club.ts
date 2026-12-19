import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/rehoboth-beach-country-club";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/rehoboth-beach-country-club/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/rehoboth-beach-country-club.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "rehoboth-beach-country-club",
  title: "Rehoboth Beach Country Club",
  description:
    "A full membership campaign for Rehoboth Beach Country Club — the course from the air, the clubhouse on the bay, the pool, the courts, the shop and the dining room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-06-06",
      source: { system: "hdphotohub", siteId: 916909 },
    },
  ],

  locality: "Rehoboth Beach, DE",

  industries: ["golf-courses", "hospitality"],
  services: ["Golf course photography", "Aerial photography", "Lifestyle photography", "Food photography"],

  credits: [
    {
      name: "Rehoboth Beach Country Club",
      role: "Client",
    },
  ],

  intro: [
    "A country club sells a way of spending a summer, so this shoot covers the whole of it in a few days: the course flown at morning and evening when the shadows give the bunkers their shape, the clubhouse on its point over Rehoboth Bay, and then the rest of club life — tennis and pickleball, the pool, the pro shop, the fitness room, dinner.",
    "The aerials carry the golf. The course runs between ponds and pines down to the water, and the most useful frames are the ones that show a hole's whole strategy at once. The lifestyle frames are members and staff doing what they actually do there, with the food plated by the club's own kitchen.",
  ],

  images: [
    image("main", "01-clubhouse-dusk.jpg", "The clubhouse on its point over the bay at dusk"),
    image("main", "02-island-green.jpg", "A green between two ponds from the air"),
    image("main", "03-pond-hole.jpg", "A hole running along a pond"),
    image("main", "04-approach.jpg", "The approach to the clubhouse over the course"),
    image("main", "05-bunkers.jpg", "Bunkers around a green from directly above"),
    image("main", "06-putting.jpg", "A member putting with the clubhouse behind"),
    image("main", "07-clubhouse.jpg", "The clubhouse from the course"),
    image("main", "08-pool.jpg", "The pool on the bay"),
    image("main", "09-tennis.jpg", "Doubles on the tennis courts"),
    image("main", "10-dining-room.jpg", "The bar and dining room"),
    image("main", "11-pro-shop.jpg", "Headcovers and gear in the pro shop"),
    image("main", "12-plated.jpg", "A plated dish from the club kitchen"),
  ],
};
