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
    "A waterfront hotel on Shelter Island — guest rooms, the gym and the views over the water.",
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
    "Bright, airy rooms in sea-glass tones, photographed for Cape Resorts' booking pages.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Waterfront Hotel — Shelter Island — photo 1"),
    image("main", "02-photo-02.jpg", "A Waterfront Hotel — Shelter Island — photo 2"),
    image("main", "03-photo-03.jpg", "A Waterfront Hotel — Shelter Island — photo 3"),
    image("main", "04-photo-04.jpg", "A Waterfront Hotel — Shelter Island — photo 4"),
    image("main", "05-photo-05.jpg", "A Waterfront Hotel — Shelter Island — photo 5"),
    image("main", "06-photo-06.jpg", "A Waterfront Hotel — Shelter Island — photo 6"),
    image("main", "07-photo-07.jpg", "A Waterfront Hotel — Shelter Island — photo 7"),
    image("main", "08-photo-08.jpg", "A Waterfront Hotel — Shelter Island — photo 8"),
  ],
};
