import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hotel-shelter-island";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hotel-shelter-island/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hotel-shelter-island.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hotel-shelter-island",
  title: "A Waterfront Hotel — Shelter Island",
  description:
    "Hospitality photography of a waterfront hotel on Shelter Island, NY, for Cape Resorts, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-28",
      source: { system: "hdphotohub", siteId: 471699 },
    },
  ],

  locality: "Shelter Island, NY",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Cape Resorts",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed this Shelter Island hotel for Cape Resorts in June 2022.",
    "The photos show airy guest rooms with painted floors, a white-tiled shower, poolside loungers, a cosy lounge with a fireplace, morning yoga by the water and a deck with rocking chairs at sunset.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Guest room with a green painted floor and white bedding"),
    image("main", "02-photo-02.jpg", "Bathroom with a white-tiled glass shower"),
    image("main", "03-photo-03.jpg", "Headboard detail in a bright guest room"),
    image("main", "04-photo-04.jpg", "Poolside loungers under white umbrellas"),
    image("main", "05-photo-05.jpg", "Guest stretching on the lawn beside the water"),
    image("main", "06-photo-06.jpg", "Lounge with a fireplace, wingback chairs and bookshelves"),
    image("main", "07-photo-07.jpg", "Aerial view of the pool among trees"),
    image("main", "08-photo-08.jpg", "Deck with rocking chairs overlooking the water at sunset"),
  ],
};
