import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-northfield-ct-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-northfield-ct-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-northfield-ct-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-northfield-ct-lambertville",
  title: "2 Northfield Ct, Lambertville",
  description:
    "Real estate photography of 2 Northfield Ct, a contemporary home with a pool, pergola and landscaped patio in Lambertville, NJ, listed by Revi Haviv and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-21",
      source: { system: "hdphotohub", siteId: 936354 },
    },
  ],

  address: "2 Northfield Ct, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2 Northfield Ct in April 2023.",
    "The listing shows an aerial view of the in-ground pool and gardens, an outdoor lounge, a living space with a bar and pool table, a wood pergola and a family room with a wood stove.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home, in-ground pool and gardens in Lambertville"),
    image("main", "02-photo-02.jpg", "Rear of the house with a deck and stone terraces"),
    image("main", "03-photo-03.jpg", "Outdoor lounge with sectional seating and a patio umbrella"),
    image("main", "04-photo-04.jpg", "Recreation room with a pool table and bar"),
    image("main", "05-photo-05.jpg", "Dining area with glass sliders and exposed beams"),
    image("main", "06-photo-06.jpg", "Wood pergola with a hammock over the patio"),
    image("main", "07-photo-07.jpg", "Nursery with a green accent wall and white crib"),
    image("main", "08-photo-08.jpg", "Family room with a wood stove, leather sofa and TV"),
  ],
};
