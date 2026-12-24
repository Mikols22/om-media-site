import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-canal-run-w-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-canal-run-w-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-canal-run-w-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-canal-run-w-washington-crossing",
  title: "12 Canal Run W, Washington Crossing",
  description:
    "Real estate photography of 12 Canal Run W, a two-storey colonial with a formal dining room and a white kitchen in Washington Crossing, PA, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-24",
      source: { system: "hdphotohub", siteId: 1162755 },
    },
  ],

  address: "12 Canal Run W, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 12 Canal Run W in October 2023.",
    "The photos show a colonial on a broad lawn, a dining room with a chandelier and china cabinet, a white kitchen with stainless appliances, a family room with built-in shelves and a backyard deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a colonial home across a wide lawn"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table, chandelier and china cabinet"),
    image("main", "03-photo-03.jpg", "White kitchen with a stainless refrigerator and double wall ovens"),
    image("main", "04-photo-04.jpg", "Family room with built-in shelving, a rocking chair and leather seating"),
    image("main", "05-photo-05.jpg", "Bathroom with a white tub and window"),
    image("main", "06-photo-06.jpg", "Bathroom vanity with blue walls and a framed print"),
    image("main", "07-photo-07.jpg", "Two-car garage with workbenches and storage"),
    image("main", "08-photo-08.jpg", "Back of the home with a deck overlooking the lawn"),
  ],
};
