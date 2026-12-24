import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-warwick-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-warwick-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-warwick-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-warwick-september-2023",
  title: "A Light-Filled Craftsman Home — Warwick",
  description:
    "Photography of a light-filled Craftsman-style home with a stone fireplace, built-in library shelves and a white kitchen in Warwick, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-06",
      source: { system: "hdphotohub", siteId: 1119782 },
    },
  ],

  locality: "Warwick, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Warwick home in September 2023.",
    "The photos show a Craftsman-style home with a two-car garage, a study with floor-to-ceiling white bookshelves, a stone fireplace, a white kitchen with a stainless hood, bright bedrooms and a back patio garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Craftsman-style home with stone accents and a two-car garage"),
    image("main", "02-photo-02.jpg", "Study with floor-to-ceiling white bookshelves"),
    image("main", "03-photo-03.jpg", "Living room with a stone fireplace and seasonal decor"),
    image("main", "04-photo-04.jpg", "White kitchen with a stainless hood and dark island"),
    image("main", "05-photo-05.jpg", "Bedroom with a sitting area and soft carpet"),
    image("main", "06-photo-06.jpg", "Bedroom with a wide window and white bedding"),
    image("main", "07-photo-07.jpg", "Back of the home with steps down to a patio garden"),
    image("main", "08-photo-08.jpg", "Room with French doors and a desk lamp"),
  ],
};
