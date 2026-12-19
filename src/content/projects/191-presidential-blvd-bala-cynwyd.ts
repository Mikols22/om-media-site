import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/191-presidential-blvd-bala-cynwyd";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/191-presidential-blvd-bala-cynwyd/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/191-presidential-blvd-bala-cynwyd.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "191-presidential-blvd-bala-cynwyd",
  title: "191 Presidential Blvd, Bala Cynwyd",
  description:
    "A condominium on City Avenue in Bala Cynwyd — a long living room with a bar, a galley kitchen, a balcony in the treetops, and a building with a pool and tennis.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-07-02",
      source: { system: "hdphotohub", siteId: 307135 },
    },
  ],

  address: "191 Presidential Blvd, Bala Cynwyd, PA",
  locality: "Bala Cynwyd, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large apartment in a full-service building: an open living and dining room with a built-in bar, an orange-lit galley kitchen, a wide balcony looking into the trees, and the building's pool, courts, lobby and gym.",
  ],

  images: [
    image("main", "01-building.jpg", "The building and its tennis court"),
    image("main", "02-pool.jpg", "The pool"),
    image("main", "03-lobby.jpg", "The lobby"),
    image("main", "04-living-room.jpg", "The living room and bar"),
    image("main", "05-living-dining.jpg", "The living and dining room"),
    image("main", "06-bar.jpg", "The bar"),
    image("main", "07-kitchen.jpg", "The galley kitchen"),
    image("main", "08-balcony.jpg", "The balcony over the trees"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-fitness.jpg", "The fitness centre"),
  ],
};
