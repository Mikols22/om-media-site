import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-birch-st-alloway";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-birch-st-alloway/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-birch-st-alloway.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-birch-st-alloway",
  title: "12 Birch St, Alloway",
  description:
    "Real estate photography of 12 Birch St, a bungalow with a wood-ceilinged living room, white kitchen and porch swing in Alloway, NJ, listed by Juliana Martell.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 260657 },
    },
  ],

  address: "12 Birch St, Alloway, NJ",
  locality: "Alloway, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 12 Birch St in Alloway in May 2021.",
    "A bungalow with a front porch, a living room under a warm wood-plank ceiling, a white kitchen with an island and a porch swing stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bungalow with a front porch and lawn"),
    image("main", "02-photo-02.jpg", "Living room with a wood-plank ceiling and ceiling fan"),
    image("main", "03-photo-03.jpg", "White kitchen with an island and stainless appliances"),
    image("main", "04-photo-04.jpg", "Kitchen with white cabinets and glass door"),
    image("main", "05-photo-05.jpg", "Bedroom with a grey upholstered bed"),
    image("main", "06-photo-06.jpg", "Nursery with a white crib and dresser"),
    image("main", "07-photo-07.jpg", "Rear of the home with a green lawn"),
    image("main", "08-photo-08.jpg", "Porch swing on the covered porch"),
  ],
};
