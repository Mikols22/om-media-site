import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9601-atlantic-ave-wildwood";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9601-atlantic-ave-wildwood/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9601-atlantic-ave-wildwood.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9601-atlantic-ave-wildwood",
  title: "9601 Atlantic Ave, Wildwood",
  description:
    "An oceanfront condominium in Wildwood Crest — balconies over the beach, a pool deck with an infinity edge, a rooftop spa and a grand lobby.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-10",
      source: { system: "hdphotohub", siteId: 280216 },
    },
  ],

  address: "9601 Atlantic Ave, Wildwood, NJ",
  locality: "Wildwood, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A residence in one of the Wildwoods' newest beachfront towers, shot from the drone and the balcony: ocean views from the living room and bedrooms, and a building with an infinity-edge pool, a rooftop spa, a fitness centre and a chandeliered lobby.",
  ],

  images: [
    image("main", "01-building.jpg", "The tower and its pool"),
    image("main", "02-aerial.jpg", "The building on the beach from the air"),
    image("main", "03-dusk.jpg", "The building at dusk"),
    image("main", "04-lobby.jpg", "The lobby"),
    image("main", "05-living-room.jpg", "The living room and ocean view"),
    image("main", "06-balcony.jpg", "The balcony over the beach"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-rooftop-spa.jpg", "The rooftop spa"),
    image("main", "10-pool.jpg", "The pool and the ocean"),
  ],
};
