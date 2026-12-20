import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-sellersville-august-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-sellersville-august-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-sellersville-august-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-sellersville-august-2025",
  title: "A Classic Brick Home with a Porch — Sellersville",
  description:
    "Real estate photography of a red-brick home with a front porch in Sellersville, PA, photographed by OM Media in August 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2025",
      date: "2025-08-14",
      source: { system: "hdphotohub", siteId: 2465950 },
    },
  ],

  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Sellersville home in August 2025.",
    "A classic red-brick house with a columned porch, a cosy living room, two kitchens and a deep backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick home with a white columned porch"),
    image("main", "02-photo-02.jpg", "Porch and front facade"),
    image("main", "03-photo-03.jpg", "Living room with a blue sofa"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Wood kitchen with white counters"),
    image("main", "06-photo-06.jpg", "Bath with a wood vanity"),
    image("main", "07-photo-07.jpg", "Bedroom with a rug"),
    image("main", "08-photo-08.jpg", "Backyard lawn"),
  ],
};
