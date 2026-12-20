import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-souderton-october-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-souderton-october-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-souderton-october-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-souderton-october-2025",
  title: "An Updated Family Home — Souderton",
  description:
    "Real estate photography of an updated family home in Souderton, PA, photographed by OM Media in October 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-28",
      source: { system: "hdphotohub", siteId: 2613202 },
    },
  ],

  locality: "Souderton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Souderton home in October 2025.",
    "A modern grey kitchen with an island, a styled staircase, cosy bedrooms and a covered back patio make it bright and move-in ready.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the home on a quiet street"),
    image("main", "02-photo-02.jpg", "Staircase with a gallery wall"),
    image("main", "03-photo-03.jpg", "Kitchen with an island and pendants"),
    image("main", "04-photo-04.jpg", "Grey kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Living room with a sectional"),
    image("main", "06-photo-06.jpg", "Bedroom with a blue headboard"),
    image("main", "07-photo-07.jpg", "Covered back patio with seating"),
    image("main", "08-photo-08.jpg", "Backyard lawn"),
  ],
};
